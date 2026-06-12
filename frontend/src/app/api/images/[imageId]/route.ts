import { readFile } from "fs/promises";
import { prisma } from "../../../../lib/prisma";

type RouteContext = {
  params: Promise<{
    imageId: string;
  }>;
};

export async function GET(request: Request, context: RouteContext) {
  const { imageId } = await context.params;

  const image = await prisma.image.findUnique({
    where: { id: imageId },
  });

  if (!image) {
    return new Response("Image not found", { status: 404 });
  }

  const fileBuffer = await readFile(image.filePath);

  return new Response(fileBuffer, {
    headers: {
      "Content-Type": "image/jpeg",
    },
  });
}