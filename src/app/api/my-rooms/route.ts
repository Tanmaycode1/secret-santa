import type { NextRequest } from "next/server";
import { errorResponse, readJson } from "@/lib/http";
import { roomsForPhone } from "@/lib/rooms";

export async function POST(req: NextRequest) {
  try {
    const { phone } = await readJson(req);
    return Response.json({ rooms: await roomsForPhone(phone) });
  } catch (err) {
    return errorResponse(err);
  }
}
