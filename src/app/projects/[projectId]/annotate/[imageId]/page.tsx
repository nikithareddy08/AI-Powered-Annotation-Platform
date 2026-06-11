import Link from "next/link";
import { prisma } from "../../../../../lib/prisma";
import AnnotationCanvas from "./AnnotationCanvas";

type PageProps = {
  params: Promise<{
    projectId: string;
    imageId: string;
  }>;
};

export default async function SingleAnnotatePage({ params }: PageProps) {
  const { projectId, imageId } = await params;

  const image = await prisma.image.findUnique({
    where: { id: imageId },
    include: {
      annotations: {
        include: {
          label: true,
        },
      },
      project: {
        include: {
          labels: {
            orderBy: {
              classId: "asc",
            },
          },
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
          href={`/projects/${projectId}/annotate`}
          className="text-sm text-gray-600"
        >
          ← Back to Images
        </Link>

        <div className="mt-6 rounded-xl bg-white p-6 shadow">
          <h1 className="text-2xl font-bold text-zinc-950">
            Annotation Page
          </h1>

          <p className="mt-2 text-gray-600">Image: {image.fileName}</p>

          <p className="mt-2 text-gray-600">
            Existing annotations: {image.annotations.length}
          </p>

          <div className="mt-6 rounded border bg-gray-50 p-4">
            <AnnotationCanvas
              projectId={projectId}
              imageId={image.id}
              imageUrl={`/api/images/${image.id}`}
              labels={image.project.labels}
              existingAnnotations={image.annotations.map((annotation) => ({
                id: annotation.id,
                x: annotation.x,
                y: annotation.y,
                width: annotation.width,
                height: annotation.height,
                labelName: annotation.label.name,
              }))}
            />
          </div>
        </div>
      </div>
    </main>
  );
}