"use server";

import { redirect } from "next/navigation";
import { prisma } from "../../../../lib/prisma";

export async function deleteProject(formData: FormData) {
  const projectId = formData.get("projectId") as string;

  await prisma.project.delete({
    where: {
      id: projectId,
    },
  });

  redirect("/");
}