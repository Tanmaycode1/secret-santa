import type { NextRequest } from "next/server";
import { errorResponse, identity, readJson } from "@/lib/http";
import { actOnRoom, viewRoom } from "@/lib/rooms";
import type { RoomAction } from "@/lib/types";

export async function POST(req: NextRequest, ctx: RouteContext<"/api/rooms/[id]/action">) {
  try {
    const { id } = await ctx.params;
    const roomId = id.toLowerCase();
    const { memberId, token } = identity(req);
    const body = await readJson(req);
    await actOnRoom(roomId, String(body.type) as RoomAction, memberId, token);
    return Response.json(await viewRoom(roomId, memberId, token));
  } catch (err) {
    return errorResponse(err);
  }
}
