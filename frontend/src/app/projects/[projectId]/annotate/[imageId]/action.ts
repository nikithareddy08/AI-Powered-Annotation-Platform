"use server";

import { redirect } from "next/navigation";
import { prisma } from "../../../../../lib/prisma";

export async function saveAnnotation(formData: FormData) {
  const projectId = formData.get("projectId") as string;
  const imageId = formData.get("imageId") as string;
  const labelId = formData.get("labelId") as string;

  const x = Number(formData.get("x"));
  const y = Number(formData.get("y"));
  const width = Number(formData.get("width"));
  const height = Number(formData.get("height"));

  const admin = await prisma.user.findFirst({
    where: { role: "ADMIN" },
  });

  await prisma.annotation.create({
    data: {
      imageId,
      labelId,
      x,
      y,
      width,
      height,
      source: "MANUAL",
      createdById: admin?.id,
    },
  });

  await prisma.image.update({
    where: { id: imageId },
    data: { status: "ANNOTATED" },
  });

  redirect(`/projects/${projectId}/annotate/${imageId}`);
}