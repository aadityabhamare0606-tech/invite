import { addPhoto, BoothError, errorResponse } from "@/lib/photo-booth-store";

export const dynamic = "force-dynamic";

/* The phone shrinks photos before sending, so this stays under the 4.5 MB
   request limit most hosts have. */
const MAX_BYTES = 4 * 1024 * 1024;

export async function POST(req: Request) {
  try {
    if (Number(req.headers.get("content-length") ?? 0) > MAX_BYTES + 10_000) {
      throw new BoothError("That photo is too large.", 413);
    }
    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) throw new BoothError("No photo was sent.", 400);
    if (file.size > MAX_BYTES) throw new BoothError("That photo is too large.", 413);

    const photo = await addPhoto(String(form.get("eventId") ?? ""), {
      data: Buffer.from(await file.arrayBuffer()),
      side: form.get("side"),
      kind: form.get("kind"),
      guest: form.get("guest"),
    });
    return Response.json({ photo });
  } catch (err) {
    return errorResponse(err);
  }
}
