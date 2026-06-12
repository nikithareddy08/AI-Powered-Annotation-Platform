"use server";

import { redirect } from "next/navigation";
import { prisma } from "../lib/prisma";

export async function deleteSelectedProjects(formData: FormData) {
  const projectIds = formData.getAll("projectIds") as string[];

  if (projectIds.length === 0) {
    redirect("/");
  }

  await prisma.project.deleteMany({
    where: {
      id: {
        in: projectIds,
      },
    },
  });

  redirect("/");
}