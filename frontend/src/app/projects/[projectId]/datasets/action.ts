"use server";

import { redirect } from "next/navigation";
import { mkdir, copyFile, writeFile } from "fs/promises";
import path from "path";
import { prisma } from "../../../../lib/prisma";

export async function createDatasetVersion(formData: FormData) {
  const projectId = formData.get("projectId") as string;

  const project = await prisma.project.findUnique({
    where: { id: projectId },
    include: {
      labels: {
        orderBy: { classId: "asc" },
      },
      images: {
        where: { status: "APPROVED" },
        include: {
          annotations: {
            where: {
              reviewStatus: "APPROVED",
            },
            include: {
              label: true,
            },
          },
        },
      },
      datasetVersions: true,
    },
  });

  if (!project) {
    throw new Error("Project not found");
  }

  if (project.images.length === 0) {
    throw new Error("No approved images found");
  }

  const versionNumber = project.datasetVersions.length + 1;
  const datasetName = `dataset-v${versionNumber}`;

  const datasetRoot = path.join(
    process.cwd(),
    "..",
    "storage",
    "yolo-datasets",
    projectId,
    datasetName
  );

  const imagesDir = path.join(datasetRoot, "images");
  const labelsDir = path.join(datasetRoot, "labels");

  await mkdir(imagesDir, { recursive: true });
  await mkdir(labelsDir, { recursive: true });

  let annotationCount = 0;

  for (const image of project.images) {
    const targetImagePath = path.join(imagesDir, image.fileName);

    await copyFile(image.filePath, targetImagePath);

    const imageWidth = image.width || 1;
    const imageHeight = image.height || 1;

    const yoloLines = image.annotations.map((annotation) => {
      annotationCount++;

      const xCenter = (annotation.x + annotation.width / 2) / imageWidth;
      const yCenter = (annotation.y + annotation.height / 2) / imageHeight;
      const boxWidth = annotation.width / imageWidth;
      const boxHeight = annotation.height / imageHeight;

      return `${annotation.label.classId} ${xCenter} ${yCenter} ${boxWidth} ${boxHeight}`;
    });

    const labelFileName = image.fileName.replace(/\.[^/.]+$/, ".txt");
    const labelFilePath = path.join(labelsDir, labelFileName);

    await writeFile(labelFilePath, yoloLines.join("\n"));
  }

  const classNames = project.labels
    .map((label) => `  ${label.classId}: ${label.name}`)
    .join("\n");

  const dataYaml = `path: ${datasetRoot.replaceAll("\\", "/")}
train: images
val: images

names:
${classNames}
`;

  await writeFile(path.join(datasetRoot, "data.yaml"), dataYaml);

  await prisma.datasetVersion.create({
    data: {
      projectId,
      name: `Dataset v${versionNumber}`,
      imageCount: project.images.length,
      annotationCount,
      datasetPath: datasetRoot,
    },
  });

  redirect(`/projects/${projectId}/datasets`);
}