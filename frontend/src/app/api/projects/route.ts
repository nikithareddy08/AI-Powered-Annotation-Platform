import { redirect } from "next/navigation";
import { prisma } from "../../../lib/prisma";

export async function POST(request: Request) {
  const formData = await request.formData();

  const name = formData.get("name") as string;
  const description = formData.get("description") as string;

  const admin = await prisma.user.findFirst({
    where: { role: "ADMIN" },
  });

  if (!admin) {
    throw new Error("Admin user not found");
  }

  const project = await prisma.project.create({
    data: {
      name,
      description,
      createdById: admin.id,
    },
  });

  const existingProject = await prisma.project.findFirst({
  where: {
    name,
  },
});

if (existingProject) {
  throw new Error("Project with this name already exists");
}

  // await prisma.label.createMany({
  //   data: [
  //     {
  //       projectId: project.id,
  //       name: "WaterBottle",
  //       classId: 0,
  //       color: "#2563eb",
  //     },
  //     {
  //       projectId: project.id,
  //       name: "Person",
  //       classId: 1,
  //       color: "#16a34a",
  //     },
  //   ],
  // });

  redirect("/");
}