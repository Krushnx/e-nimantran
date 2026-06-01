import { uploadImageBuffer } from "@/lib/cloudinary";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 8 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

function validateFile(file: File) {
  if (!ALLOWED_TYPES.includes(file.type)) {
    return "Only JPG, PNG, WEBP, and GIF images are allowed.";
  }

  if (file.size > MAX_FILE_SIZE) {
    return "Each image must be smaller than 8MB.";
  }

  return null;
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const folder = formData.get("folder")?.toString() || "event-websites";
    const files = formData
      .getAll("images")
      .filter((value): value is File => value instanceof File);

    const singleFile = formData.get("image");

    if (singleFile instanceof File) {
      files.unshift(singleFile);
    }

    if (files.length === 0) {
      return Response.json(
        { error: "Please upload at least one image." },
        { status: 400 }
      );
    }

    const uploadedImages = [];

    for (const file of files) {
      const validationError = validateFile(file);

      if (validationError) {
        return Response.json({ error: validationError }, { status: 400 });
      }

      const arrayBuffer = await file.arrayBuffer();
      const result = await uploadImageBuffer(
        Buffer.from(arrayBuffer),
        folder,
        file.type
      );

      uploadedImages.push({
        url: result.secure_url,
        publicId: result.public_id,
      });
    }

    return Response.json({ images: uploadedImages });
  } catch (error) {
    console.error("Failed to upload image", error);
    return Response.json(
      { error: "Failed to upload image. Please try again." },
      { status: 500 }
    );
  }
}
