"use server";

import { redirect } from "next/navigation";
import { prisma } from "../../../../../lib/prisma";

export async function approveSelectedAnnotations(formData: FormData) {
  const projectId = formData.get("projectId") as string;
  const imageId = formData.get("imageId") as string;
  const annotationIds = formData.getAll("annotationIds") as string[];

  if (annotationIds.length === 0) {
    redirect(`/projects/${projectId}/review/${imageId}`);
  }

  await prisma.annotation.updateMany({
    where: {
      id: {
        in: annotationIds,
      },
    },
    data: {
      reviewStatus: "APPROVED",
    },
  });

  await prisma.image.update({
    where: { id: imageId },
    data: { status: "APPROVED" },
  });

  redirect(`/projects/${projectId}/review/${imageId}`);
}

export async function rejectSelectedAnnotations(formData: FormData) {
  const projectId = formData.get("projectId") as string;
  const imageId = formData.get("imageId") as string;
  const annotationIds = formData.getAll("annotationIds") as string[];

  if (annotationIds.length === 0) {
    redirect(`/projects/${projectId}/review/${imageId}`);
  }

  await prisma.annotation.updateMany({
    where: {
      id: {
        in: annotationIds,
      },
    },
    data: {
      reviewStatus: "REJECTED",
    },
  });

  redirect(`/projects/${projectId}/review/${imageId}`);
}