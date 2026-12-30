import { createEvent, errorResponse, listEvents, requireOwner } from "@/lib/photo-booth-store";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    requireOwner(req);
    return Response.json({ events: await listEvents() });
  } catch (err) {
    return errorResponse(err);
  }
}

export async function POST(req: Request) {
  try {
    requireOwner(req);
    const body = await req.json().catch(() => ({}));
    return Response.json({ event: await createEvent(body ?? {}) });
  } catch (err) {
    return errorResponse(err);
  }
}
