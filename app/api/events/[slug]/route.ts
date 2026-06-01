import { connectToDatabase } from "@/lib/mongodb";
import Event from "@/models/Event";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    await connectToDatabase();

    const event = await Event.findOne({ slug }).lean();

    if (!event) {
      return Response.json({ error: "Event not found." }, { status: 404 });
    }

    return Response.json({ event });
  } catch (error) {
    console.error("Failed to fetch event", error);
    return Response.json(
      { error: "Failed to fetch event. Please try again." },
      { status: 500 }
    );
  }
}
