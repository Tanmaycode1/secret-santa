"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { RoomAction, RoomView } from "./types";

interface Identity {
  memberId: string;
  token: string;
}

const key = (roomId: string) => `secret-santa:${roomId}`;
const LAST_ROOM = "secret-santa:last-room";

/** The room this browser was last in, so opening the site again goes straight back to it. */
export function lastRoom() {
  try {
    return localStorage.getItem(LAST_ROOM);
  } catch {
    return null;
  }
}

// Set once a room has been on screen since the page loaded. After that, going home means home.
let roomSeen = false;
export const hasSeenRoom = () => roomSeen;

const LABELS = "secret-santa:room-names";

function readLabels(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(LABELS) ?? "{}") as Record<string, string>;
  } catch {
    return {};
  }
}

/** Every room this browser is signed in to, newest visit first, as a JSON list of `{ id, label }`. */
export function myRooms() {
  try {
    const labels = readLabels();
    const last = localStorage.getItem(LAST_ROOM);
    const ids = Object.keys(localStorage)
      .map((k) => /^secret-santa:([a-z0-9]{8})$/.exec(k)?.[1])
      .filter((id): id is string => Boolean(id))
      .sort((a, b) => Number(b === last) - Number(a === last) || a.localeCompare(b));
    return JSON.stringify(ids.map((id) => ({ id, label: labels[id] ?? "Your room" })));
  } catch {
    return "[]";
  }
}

function nameRoom(room: RoomView) {
  if (!room.me) return;
  const host = room.members.find((m) => m.isHost);
  const label = host?.id === room.me.id ? "Your room" : `${host?.name ?? "A friend"}'s room`;
  try {
    if (localStorage.getItem(LAST_ROOM) !== room.id) localStorage.setItem(LAST_ROOM, room.id);
    const labels = readLabels();
    if (labels[room.id] !== label) localStorage.setItem(LABELS, JSON.stringify({ ...labels, [room.id]: label }));
  } catch {
    // The list of rooms is a convenience; the room itself still works.
  }
}

function forgetRoom(roomId: string) {
  try {
    localStorage.removeItem(key(roomId));
    if (localStorage.getItem(LAST_ROOM) === roomId) localStorage.removeItem(LAST_ROOM);
  } catch {
    // Nothing was stored, so there is nothing to forget.
  }
}

export function saveIdentity(roomId: string, identity: Identity) {
  try {
    localStorage.setItem(key(roomId), JSON.stringify(identity));
    localStorage.setItem(LAST_ROOM, roomId);
  } catch {
    // Private windows can refuse storage; the room still works until the tab closes.
  }
}

function loadIdentity(roomId: string): Identity | null {
  try {
    const raw = localStorage.getItem(key(roomId));
    return raw ? (JSON.parse(raw) as Identity) : null;
  } catch {
    return null;
  }
}

async function request<T>(url: string, init: RequestInit, identity?: Identity | null): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(identity ? { "x-santa-member": identity.memberId, "x-santa-token": identity.token } : {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error ?? "Something went wrong. Try again.");
  return data as T;
}

export function createRoom(body: object) {
  return request<Identity & { roomId: string }>("/api/rooms", { method: "POST", body: JSON.stringify(body) });
}

export function joinRoom(roomId: string, body: object) {
  return request<Identity & { roomId: string }>(`/api/rooms/${roomId}/join`, {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export function signIn(roomId: string, phone: string) {
  return request<Identity & { roomId: string }>(`/api/rooms/${roomId}/signin`, {
    method: "POST",
    body: JSON.stringify({ phone }),
  });
}

export interface FoundRoom extends Identity {
  roomId: string;
  host: string;
  isHost: boolean;
  people: number;
  revealAt: string;
  status: RoomView["status"];
}

/** Looks up every room a phone number is in and signs this browser in to each. */
export async function findMyRooms(phone: string) {
  const { rooms } = await request<{ rooms: FoundRoom[] }>("/api/my-rooms", { method: "POST", body: JSON.stringify({ phone }) });
  try {
    const labels = readLabels();
    // Oldest first, so the newest room ends up as the one the site reopens.
    for (const room of [...rooms].reverse()) {
      saveIdentity(room.roomId, { memberId: room.memberId, token: room.token });
      labels[room.roomId] = room.isHost ? "Your room" : `${room.host}'s room`;
    }
    localStorage.setItem(LABELS, JSON.stringify(labels));
  } catch {
    // Without storage the list still shows; opening a room will ask for the number again.
  }
  return rooms;
}

export async function roomExists(roomId: string) {
  const res = await fetch(`/api/rooms/${roomId}`, { cache: "no-store" });
  return res.ok;
}

const POLL_MS = 2000;

export function useRoom(roomId: string) {
  const [room, setRoom] = useState<RoomView | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [missing, setMissing] = useState(false);
  const identity = useRef<Identity | null>(null);

  const refresh = useCallback(async () => {
    identity.current ??= loadIdentity(roomId);
    try {
      const res = await fetch(`/api/rooms/${roomId}`, {
        cache: "no-store",
        headers: identity.current
          ? { "x-santa-member": identity.current.memberId, "x-santa-token": identity.current.token }
          : {},
      });
      if (res.status === 404) {
        forgetRoom(roomId);
        return setMissing(true);
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setRoom(data as RoomView);
      nameRoom(data as RoomView);
      setError(null);
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "Can't reach the room. Retrying.");
    }
  }, [roomId]);

  useEffect(() => {
    roomSeen = true;
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;
    let loaded = false;
    const tick = async () => {
      // Background tabs stop polling, but the first load always happens.
      if (!loaded || document.visibilityState === "visible") await refresh();
      loaded = true;
      if (!stopped) timer = setTimeout(tick, POLL_MS);
    };
    tick();
    const onVisible = () => document.visibilityState === "visible" && refresh();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      stopped = true;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [refresh]);

  const act = useCallback(
    async (type: RoomAction) => {
      const next = await request<RoomView>(
        `/api/rooms/${roomId}/action`,
        { method: "POST", body: JSON.stringify({ type }) },
        identity.current,
      );
      setRoom(next);
    },
    [roomId],
  );

  const adopt = useCallback(
    (id: Identity) => {
      saveIdentity(roomId, id);
      identity.current = id;
      return refresh();
    },
    [roomId, refresh],
  );

  return { room, error, missing, act, adopt };
}

const TONES = ["#ffc933", "#ff9bb8", "#8fd3ff", "#8ee6b0", "#ffad66", "#d4b3ff", "#ffffff"];

/** Each person keeps one colour, set by the order they joined in. */
export function toneOf(members: { id: string }[], id: string) {
  const index = Math.max(0, members.findIndex((m) => m.id === id));
  return TONES[index % TONES.length];
}

/** Copies text, reporting whether the browser allowed it. */
export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
