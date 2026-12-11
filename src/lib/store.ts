import { Redis } from "@upstash/redis";
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import type { Member, RoomMeta } from "./types";

export interface Store {
  createRoom(meta: RoomMeta, host: Member): Promise<boolean>;
  getMeta(id: string): Promise<RoomMeta | null>;
  setMeta(meta: RoomMeta): Promise<void>;
  getMembers(id: string): Promise<Member[]>;
  addMember(id: string, member: Member): Promise<void>;
  /** Remembers that this phone number is in this room, so its owner can find all their rooms later. */
  indexPhone(phone: string, id: string): Promise<void>;
  roomsByPhone(phone: string): Promise<string[]>;
}

// Rooms hold home addresses, so they are not kept forever.
const ROOM_TTL_SECONDS = 60 * 60 * 24 * 120;

const metaKey = (id: string) => `room:${id}`;
const membersKey = (id: string) => `room:${id}:members`;
const phoneKey = (phone: string) => `phone:${phone}`;

function redisStore(redis: Redis): Store {
  return {
    async createRoom(meta, host) {
      const created = await redis.set(metaKey(meta.id), meta, { nx: true, ex: ROOM_TTL_SECONDS });
      if (created !== "OK") return false;
      await redis.hset(membersKey(meta.id), { [host.id]: host });
      await redis.expire(membersKey(meta.id), ROOM_TTL_SECONDS);
      return true;
    },
    async getMeta(id) {
      return (await redis.get<RoomMeta>(metaKey(id))) ?? null;
    },
    async setMeta(meta) {
      await redis.set(metaKey(meta.id), meta, { keepTtl: true });
    },
    async getMembers(id) {
      const all = await redis.hgetall<Record<string, Member>>(membersKey(id));
      return Object.values(all ?? {}).sort((a, b) => a.joinedAt - b.joinedAt);
    },
    async addMember(id, member) {
      await redis.hset(membersKey(id), { [member.id]: member });
    },
    async indexPhone(phone, id) {
      await redis.sadd(phoneKey(phone), id);
      await redis.expire(phoneKey(phone), ROOM_TTL_SECONDS);
    },
    async roomsByPhone(phone) {
      return redis.smembers(phoneKey(phone));
    },
  };
}

// Local development only: one JSON file, so the app runs before a database is connected.
// It lives outside the project so that saving a room does not make the dev server rebuild.
type FileData = Record<string, { meta: RoomMeta; members: Record<string, Member> }>;
const DATA_FILE = path.join(os.tmpdir(), "secret-santa-dev", "rooms.json");
let fileQueue: Promise<unknown> = Promise.resolve();

async function readFile(): Promise<FileData> {
  try {
    return JSON.parse(await fs.readFile(DATA_FILE, "utf8")) as FileData;
  } catch {
    return {};
  }
}

function withFile<T>(fn: (data: FileData) => T | Promise<T>, write: boolean): Promise<T> {
  const run = fileQueue.then(async () => {
    const data = await readFile();
    const result = await fn(data);
    if (write) {
      await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
      await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
    }
    return result;
  });
  fileQueue = run.catch(() => undefined);
  return run;
}

const fileStore: Store = {
  createRoom: (meta, host) =>
    withFile((data) => {
      if (data[meta.id]) return false;
      data[meta.id] = { meta, members: { [host.id]: host } };
      return true;
    }, true),
  getMeta: (id) => withFile((data) => data[id]?.meta ?? null, false),
  setMeta: (meta) =>
    withFile((data) => {
      if (data[meta.id]) data[meta.id].meta = meta;
    }, true),
  getMembers: (id) =>
    withFile(
      (data) => Object.values(data[id]?.members ?? {}).sort((a, b) => a.joinedAt - b.joinedAt),
      false,
    ),
  addMember: (id, member) =>
    withFile((data) => {
      if (data[id]) data[id].members[member.id] = member;
    }, true),
  // The local file is small enough to search, so it keeps no index.
  indexPhone: async () => undefined,
  roomsByPhone: (phone) =>
    withFile(
      (data) =>
        Object.values(data)
          .filter((room) => Object.values(room.members).some((m) => m.phone.replace(/\D/g, "").slice(-10) === phone))
          .map((room) => room.meta.id),
      false,
    ),
};

export class StoreNotConfiguredError extends Error {}

let cached: Store | null = null;

export function getStore(): Store {
  if (cached) return cached;
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    cached = redisStore(new Redis({ url, token }));
  } else if (process.env.VERCEL) {
    throw new StoreNotConfiguredError("No database is connected to this deployment.");
  } else {
    cached = fileStore;
  }
  return cached;
}
