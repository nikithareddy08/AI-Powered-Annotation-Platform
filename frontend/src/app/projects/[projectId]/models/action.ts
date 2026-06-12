"use server";

import { redirect } from "next/navigation";
import { prisma } from "../../../../lib/prisma";

export async function trainModel(formData: FormData) {
  const projectId = formData.get("projectId") as string;
  const datasetVersionId = formData.get("datasetVersionId") as string;

  const dataset = await prisma.datasetVersion.findUnique({
    where: {
      id: datasetVersionId,
    },
  });

  if (!dataset) {
    throw new Error("Dataset not found");
  }

  const modelCount = await prisma.modelVersion.count({
    where: {
      projectId,
    },
  });

  const modelName = `Model v${modelCount + 1}`;

  const modelRecord = await prisma.modelVersion.create({
    data: {
      projectId,
      datasetVersionId,
      name: modelName,
      status: "TRAINING",
    },
  });

  const response = await fetch("http://127.0.0.1:8000/train", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      dataset_path: dataset.datasetPath.replaceAll("\\", "/"),
    }),
  });

  if (!response.ok) {
    await prisma.modelVersion.update({
      where: {
        id: modelRecord.id,
      },
      data: {
        status: "FAILED",
      },
    });

    throw new Error("YOLO training failed");
  }

  await prisma.modelVersion.update({
    where: {
      id: modelRecord.id,
    },
    data: {
      status: "COMPLETED",
      weightsPath:
        "ai-service/runs/storage/trained-models/model-v1/weights/best.pt",
    },
  });

  redirect(`/projects/${projectId}/models`);
}