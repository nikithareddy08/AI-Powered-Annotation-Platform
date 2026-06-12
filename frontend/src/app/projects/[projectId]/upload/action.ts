"use server";

import { redirect } from "next/navigation";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import sharp from "sharp";
import { prisma } from "../../../../lib/prisma";

export async function uploadImages(projectId: string, formData: FormData) {
  const files = formData.getAll("images") as File[];

  const uploadDir = path.join(
    process.cwd(),
    "..",
    "storage",
    "raw-images",
    projectId
  );

  await mkdir(uploadDir, { recursive: true });

  const admin = await prisma.user.findFirst({
    where: { role: "ADMIN" },
  });

  if (!admin) {
    throw new Error("Admin user not found");
  }

  for (const file of files) {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const safeFileName = `${Date.now()}-${file.name.replaceAll(" ", "-")}`;
    const filePath = path.join(uploadDir, safeFileName);

    await writeFile(filePath, buffer);

    const metadata = await sharp(buffer).metadata();

    await prisma.image.create({
      data: {
        projectId,
        fileName: safeFileName,
        filePath,
        width: metadata.width,
        height: metadata.height,
        status: "UNANNOTATED",
        uploadedById: admin.id,
      },
    });
  }

  redirect(`/projects/${projectId}/upload`);
}