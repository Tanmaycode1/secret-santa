import type { NextRequest } from "next/server";
import { errorResponse, readJson } from "@/lib/http";
import { joinRoom } from "@/lib/rooms";

export async function POST(req: NextRequest, ctx: RouteContext<"/api/rooms/[id]/join">) {
  try {
    const { id } = await ctx.params;
    return Response.json(await joinRoom(id.toLowerCase(), await readJson(req)), { status: 201 });
  } catch (err) {
    return errorResponse(err);
  }
}
