import { createHash, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { getStore, type Store } from "./store";
import type { Member, PersonInput, PublicMember, RoomAction, RoomMeta, RoomView } from "./types";

export const MIN_MEMBERS = 3;
export const MAX_MEMBERS = 60;

export class RoomError extends Error {
  constructor(
    message: string,
    public status = 400,
  ) {
    super(message);
  }
}

const ID_ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789";

function newRoomId() {
  let id = "";
  for (let i = 0; i < 8; i++) id += ID_ALPHABET[randomInt(ID_ALPHABET.length)];
  return id;
}

const newId = () => randomBytes(9).toString("base64url");
const newToken = () => randomBytes(24).toString("base64url");
const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

function tokenMatches(member: Member, token: string) {
  const given = Buffer.from(hashToken(token), "hex");
  return [member.tokenHash, ...(member.extraTokenHashes ?? [])].some((hash) => {
    const known = Buffer.from(hash, "hex");
    return known.length === given.length && timingSafeEqual(known, given);
  });
}

const MAX_EXTRA_BROWSERS = 5;

/** Phone numbers match on their last ten digits, so a country code typed once and left off later still fits. */
function phoneKey(phone: string) {
  return phone.replace(/\D/g, "").slice(-10);
}

/** Lets someone who already joined into the room from another browser. */
async function admit(store: Store, roomId: string, member: Member) {
  const token = newToken();
  member.extraTokenHashes = [...(member.extraTokenHashes ?? []), hashToken(token)].slice(-MAX_EXTRA_BROWSERS);
  await store.addMember(roomId, member);
  await store.indexPhone(phoneKey(member.phone), roomId);
  return { roomId, memberId: member.id, token };
}

function cleanPerson(input: Partial<PersonInput>): PersonInput {
  const name = String(input.name ?? "").trim().replace(/\s+/g, " ");
  const address = String(input.address ?? "").trim();
  const phone = String(input.phone ?? "").trim();
  if (name.length < 1 || name.length > 40) throw new RoomError("Enter your name (up to 40 characters).");
  if (address.length < 8 || address.length > 240)
    throw new RoomError("Enter the full address your gift should be sent to.");
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15 || !/^[+\d][\d\s()-]*$/.test(phone))
    throw new RoomError("Enter a phone number with 7 to 15 digits.");
  return { name, address, phone };
}

function newMember(person: PersonInput): { member: Member; token: string } {
  const token = newToken();
  return {
    token,
    member: { id: newId(), ...person, tokenHash: hashToken(token), joinedAt: Date.now() },
  };
}

export async function createRoom(input: Partial<PersonInput> & { budget?: string; revealAt?: string }) {
  const person = cleanPerson(input);
  const budget = String(input.budget ?? "").trim();
  if (budget.length < 1 || budget.length > 24) throw new RoomError("Set a gift budget, like 500 or $20.");
  const revealAt = new Date(String(input.revealAt ?? ""));
  if (Number.isNaN(revealAt.getTime())) throw new RoomError("Pick the day gifts get opened.");

  const { member, token } = newMember(person);
  const store = getStore();
  for (let attempt = 0; attempt < 5; attempt++) {
    const meta: RoomMeta = {
      id: newRoomId(),
      hostId: member.id,
      budget,
      revealAt: revealAt.toISOString(),
      status: "lobby",
      assignments: null,
      order: [],
      index: 0,
      opened: false,
      createdAt: Date.now(),
    };
    if (await store.createRoom(meta, member)) {
      await store.indexPhone(phoneKey(member.phone), meta.id);
      return { roomId: meta.id, memberId: member.id, token };
    }
  }
  throw new RoomError("Could not create a room. Try again.", 500);
}

async function loadRoom(id: string) {
  const store = getStore();
  const meta = await store.getMeta(id);
  if (!meta) throw new RoomError("This room does not exist. Check the link.", 404);
  const members = await store.getMembers(id);
  return { store, meta, members };
}

export async function joinRoom(id: string, input: Partial<PersonInput>) {
  const person = cleanPerson(input);
  const { store, meta, members } = await loadRoom(id);
  // Same phone number as someone in the room: that is them coming back, not a new person.
  const returning = members.find((m) => phoneKey(m.phone) === phoneKey(person.phone));
  if (returning) return admit(store, id, returning);
  if (meta.status !== "lobby") throw new RoomError("Names have already been drawn, so this room is closed.", 409);
  if (members.length >= MAX_MEMBERS) throw new RoomError("This room is full.", 409);
  const { member, token } = newMember(person);
  await store.addMember(id, member);
  await store.indexPhone(phoneKey(member.phone), id);
  return { roomId: id, memberId: member.id, token };
}

export async function signIn(id: string, phone: unknown) {
  const digits = String(phone ?? "").replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) throw new RoomError("Enter the phone number you joined with.");
  const { store, members } = await loadRoom(id);
  const member = members.find((m) => phoneKey(m.phone) === phoneKey(digits));
  if (!member) throw new RoomError("Nobody in this room joined with that number.", 404);
  return admit(store, id, member);
}

/** Every room this phone number is in, each with a way in for the browser that asked. */
export async function roomsForPhone(phone: unknown) {
  const digits = String(phone ?? "").replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) throw new RoomError("Enter the phone number you joined with.");
  const store = getStore();
  const ids = await store.roomsByPhone(phoneKey(digits));
  const found = await Promise.all(
    ids.map(async (id) => {
      const meta = await store.getMeta(id);
      if (!meta) return null;
      const members = await store.getMembers(id);
      const member = members.find((m) => phoneKey(m.phone) === phoneKey(digits));
      if (!member) return null;
      const host = members.find((m) => m.id === meta.hostId);
      return {
        ...(await admit(store, id, member)),
        host: host?.name ?? "A friend",
        isHost: member.id === meta.hostId,
        people: members.length,
        revealAt: meta.revealAt,
        status: meta.status,
        createdAt: meta.createdAt,
      };
    }),
  );
  return found.filter((room) => room !== null).sort((a, b) => b.createdAt - a.createdAt);
}

function shuffle<T>(items: T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** A uniformly random assignment where nobody draws themselves. */
export function drawNames(ids: string[]): Record<string, string> {
  for (;;) {
    const recipients = shuffle(ids);
    if (recipients.every((recipient, i) => recipient !== ids[i])) {
      return Object.fromEntries(ids.map((giver, i) => [giver, recipients[i]]));
    }
  }
}

function findMe(members: Member[], memberId?: string | null, token?: string | null) {
  if (!memberId || !token) return null;
  const member = members.find((m) => m.id === memberId);
  return member && tokenMatches(member, token) ? member : null;
}

function giverOf(meta: RoomMeta, recipientId: string) {
  const entry = Object.entries(meta.assignments ?? {}).find(([, r]) => r === recipientId);
  return entry ? entry[0] : null;
}

export async function viewRoom(id: string, memberId?: string | null, token?: string | null): Promise<RoomView> {
  const { meta, members } = await loadRoom(id);
  const me = findMe(members, memberId, token);
  const toPublic = (m: Member): PublicMember => ({ id: m.id, name: m.name, isHost: m.id === meta.hostId });

  let giftTo: RoomView["giftTo"] = null;
  if (me && meta.assignments) {
    const recipient = members.find((m) => m.id === meta.assignments![me.id]);
    if (recipient) giftTo = { name: recipient.name, address: recipient.address, phone: recipient.phone };
  }

  let reveal: RoomView["reveal"] = null;
  if (meta.status === "revealing" || meta.status === "done") {
    const doneCount = meta.status === "done" ? meta.order.length : meta.index;
    const currentId = meta.status === "revealing" ? meta.order[meta.index] : null;
    reveal = {
      total: meta.order.length,
      index: meta.index,
      current: currentId
        ? { recipientId: currentId, opened: meta.opened, giverId: meta.opened ? giverOf(meta, currentId) : null }
        : null,
      done: meta.order.slice(0, doneCount).map((recipientId) => ({
        recipientId,
        giverId: giverOf(meta, recipientId) ?? "",
      })),
    };
  }

  return {
    id: meta.id,
    status: meta.status,
    budget: meta.budget,
    revealAt: meta.revealAt,
    now: Date.now(),
    members: members.map(toPublic),
    me: me ? toPublic(me) : null,
    giftTo,
    reveal,
  };
}

export async function actOnRoom(id: string, action: RoomAction, memberId?: string | null, token?: string | null) {
  const { store, meta, members } = await loadRoom(id);
  const me = findMe(members, memberId, token);
  if (!me) throw new RoomError("Join this room first.", 401);
  const isHost = me.id === meta.hostId;
  const hostOnly = () => {
    if (!isHost) throw new RoomError("Only the host can do that.", 403);
  };

  switch (action) {
    case "draw": {
      hostOnly();
      if (meta.status !== "lobby") throw new RoomError("Names have already been drawn.", 409);
      if (members.length < MIN_MEMBERS)
        throw new RoomError(`You need at least ${MIN_MEMBERS} people to draw names.`, 409);
      meta.assignments = drawNames(members.map((m) => m.id));
      meta.status = "drawn";
      break;
    }
    case "start": {
      hostOnly();
      if (meta.status !== "drawn") throw new RoomError("The reveal cannot start right now.", 409);
      if (Date.now() < new Date(meta.revealAt).getTime())
        throw new RoomError("The reveal is locked until the day you picked.", 409);
      // Only people who were in the draw take a turn.
      meta.order = shuffle(Object.values(meta.assignments ?? {}));
      meta.index = 0;
      meta.opened = false;
      meta.status = "revealing";
      break;
    }
    case "open": {
      if (meta.status !== "revealing") throw new RoomError("The reveal has not started.", 409);
      if (!isHost && meta.order[meta.index] !== me.id)
        throw new RoomError("It is not your turn to open a gift yet.", 403);
      meta.opened = true;
      break;
    }
    case "next": {
      if (meta.status !== "revealing") throw new RoomError("The reveal has not started.", 409);
      if (!isHost && meta.order[meta.index] !== me.id)
        throw new RoomError("Only the host or the person who just opened can move on.", 403);
      if (!meta.opened) throw new RoomError("Open this gift first.", 409);
      meta.index += 1;
      meta.opened = false;
      if (meta.index >= meta.order.length) meta.status = "done";
      break;
    }
    default:
      throw new RoomError("Unknown action.");
  }
  await store.setMeta(meta);
}
