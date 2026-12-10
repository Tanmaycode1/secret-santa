export type RoomStatus = "lobby" | "drawn" | "revealing" | "done";

export interface Member {
  id: string;
  name: string;
  address: string;
  phone: string;
  tokenHash: string;
  /** One more per extra browser this person signed in from. */
  extraTokenHashes?: string[];
  joinedAt: number;
}

export interface RoomMeta {
  id: string;
  hostId: string;
  budget: string;
  revealAt: string;
  status: RoomStatus;
  /** giver id -> recipient id */
  assignments: Record<string, string> | null;
  /** recipient ids, in the order they open their gifts */
  order: string[];
  index: number;
  opened: boolean;
  createdAt: number;
}

export interface PublicMember {
  id: string;
  name: string;
  isHost: boolean;
}

export interface RevealPair {
  recipientId: string;
  giverId: string;
}

export interface RoomView {
  id: string;
  status: RoomStatus;
  budget: string;
  revealAt: string;
  now: number;
  members: PublicMember[];
  me: PublicMember | null;
  giftTo: { name: string; address: string; phone: string } | null;
  reveal: {
    total: number;
    index: number;
    current: { recipientId: string; opened: boolean; giverId: string | null } | null;
    done: RevealPair[];
  } | null;
}

export type RoomAction = "draw" | "start" | "open" | "next";

export interface PersonInput {
  name: string;
  address: string;
  phone: string;
}
