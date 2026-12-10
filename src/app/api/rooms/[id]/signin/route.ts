import type { NextRequest } from "next/server";
import { errorResponse, readJson } from "@/lib/http";
import { signIn } from "@/lib/rooms";

export async function POST(req: NextRequest, ctx: RouteContext<"/api/rooms/[id]/signin">) {
  try {
    const { id } = await ctx.params;
    const { phone } = await readJson(req);
    return Response.json(await signIn(id.toLowerCase(), phone));
  } catch (err) {
    return errorResponse(err);
  }
}
