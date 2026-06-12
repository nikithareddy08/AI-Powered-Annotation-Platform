"use server";

import { prisma } from "../../../../lib/prisma";
import { redirect } from "next/navigation";

export async function createLabel(formData: FormData) {
  const projectId = formData.get("projectId") as string;
  const name = formData.get("name") as string;

  const existingLabels = await prisma.label.count({
    where: {
      projectId,
    },
  });

  await prisma.label.create({
    data: {
      projectId,
      name,
      classId: existingLabels,
    },
  });

  redirect(`/projects/${projectId}/labels`);
}