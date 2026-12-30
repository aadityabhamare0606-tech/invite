import { BoothError, deletePhoto, errorResponse, getEvent, isHost, listPhotos } from "@/lib/photo-booth-store";

export const dynamic = "force-dynamic";

type Context = { params: Promise<{ eventId: string }> };

export async function GET(req: Request, { params }: Context) {
  try {
    const { eventId } = await params;
    const event = await getEvent(eventId);
    if (!event) throw new BoothError("This photo booth was not found.", 404);
    const key = req.headers.get("x-host-key");
    if (key !== null && !(await isHost(eventId, key))) {
      throw new BoothError("This is not the couple's private link.", 401);
    }
    return Response.json({ event, photos: await listPhotos(eventId) });
  } catch (err) {
    return errorResponse(err);
  }
}

/** Only the couple, with their private key, can remove a photo. */
export async function DELETE(req: Request, { params }: Context) {
  try {
    const { eventId } = await params;
    if (!(await isHost(eventId, req.headers.get("x-host-key")))) {
      throw new BoothError("Only the couple can delete photos.", 401);
    }
    await deletePhoto(eventId, new URL(req.url).searchParams.get("photoId") ?? "");
    return Response.json({ ok: true });
  } catch (err) {
    return errorResponse(err);
  }
}
