import type { NextRequest } from "next/server";
import { errorResponse, identity } from "@/lib/http";
import { viewRoom } from "@/lib/rooms";

export async function GET(req: NextRequest, ctx: RouteContext<"/api/rooms/[id]">) {
  try {
    const { id } = await ctx.params;
    const { memberId, token } = identity(req);
    return Response.json(await viewRoom(id.toLowerCase(), memberId, token), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    return errorResponse(err);
  }
}
