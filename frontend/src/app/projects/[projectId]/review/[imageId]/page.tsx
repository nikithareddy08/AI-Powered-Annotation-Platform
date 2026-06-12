import Link from "next/link";
import { prisma } from "../../../../../lib/prisma";
import ReviewAnnotationCanvas from "./ReviewAnnotationCanvas";

type PageProps = {
  params: Promise<{
    projectId: string;
    imageId: string;
  }>;
};

export default async function ReviewImagePage({ params }: PageProps) {
  const { projectId, imageId } = await params;

  const image = await prisma.image.findUnique({
    where: { id: imageId },
    include: {
      annotations: {
        include: {
          label: true,
        },
        orderBy: {
          createdAt: "asc",
        },
      },
    },
  });

  if (!image) {
    return <div>Image not found</div>;
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href={`/projects/${projectId}/review`}
          className="text-sm text-gray-600"
        >
          ← Back to Review List
        </Link>

        <div className="mt-6 rounded-xl bg-white p-6 shadow">
          <h1 className="text-2xl font-bold text-zinc-950">Review Image</h1>
          <p className="mt-2 text-gray-600">{image.fileName}</p>

          <div className="mt-4">
            <span className="rounded bg-gray-100 px-3 py-1 text-sm text-gray-700">
              Image Status: {image.status}
            </span>
          </div>

          <h2 className="mt-6 text-xl font-bold text-zinc-950">
            Annotations
          </h2>

          <ReviewAnnotationCanvas
            projectId={projectId}
            imageId={image.id}
            imageUrl={`/api/images/${image.id}`}
            annotations={image.annotations}
          />
        </div>
      </div>
    </main>
  );
}