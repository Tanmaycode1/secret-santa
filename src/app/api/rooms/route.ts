import { errorResponse, readJson } from "@/lib/http";
import { createRoom } from "@/lib/rooms";

export async function POST(req: Request) {
  try {
    return Response.json(await createRoom(await readJson(req)), { status: 201 });
  } catch (err) {
    return errorResponse(err);
  }
}
