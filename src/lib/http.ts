import { RoomError } from "./rooms";
import { StoreNotConfiguredError } from "./store";

export function identity(req: Request) {
  return { memberId: req.headers.get("x-santa-member"), token: req.headers.get("x-santa-token") };
}

export async function readJson(req: Request): Promise<Record<string, unknown>> {
  try {
    const body = await req.json();
    return body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

export function errorResponse(err: unknown) {
  if (err instanceof RoomError) return Response.json({ error: err.message }, { status: err.status });
  if (err instanceof StoreNotConfiguredError)
    return Response.json({ error: "The room database is not connected yet." }, { status: 503 });
  console.error(err);
  return Response.json({ error: "Something went wrong on our side. Try again." }, { status: 500 });
}
