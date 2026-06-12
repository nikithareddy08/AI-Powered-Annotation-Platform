import Link from "next/link";
import { prisma } from "../../../../lib/prisma";

type PageProps = {
  params: Promise<{
    projectId: string;
  }>;
};

export default async function ReviewPage({ params }: PageProps) {
  const { projectId } = await params;

  const project = await prisma.project.findUnique({
    where: { id: projectId },
    include: {
      images: {
        where: {
          status: "ANNOTATED",
        },
        include: {
          annotations: true,
        },
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });

  if (!project) {
    return <div>Project not found</div>;
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-5xl">
        <Link href={`/projects/${project.id}`} className="text-sm text-gray-600">
          ← Back to Project
        </Link>

        <div className="mt-6 rounded-xl bg-white p-6 shadow">
          <h1 className="text-2xl font-bold text-zinc-950">Review Images</h1>
          <p className="mt-2 text-gray-600">{project.name}</p>
        </div>

        <div className="mt-6 grid gap-4">
          {project.images.length === 0 ? (
            <div className="rounded-xl bg-white p-6 shadow">
              <p className="text-gray-600">No annotated images ready for review.</p>
            </div>
          ) : (
            project.images.map((image) => (
              <Link
                key={image.id}
                href={`/projects/${project.id}/review/${image.id}`}
                className="rounded-xl bg-white p-5 shadow hover:shadow-lg"
              >
                <h2 className="font-semibold text-zinc-950">{image.fileName}</h2>
                <p className="text-sm text-gray-500">
                  Annotations: {image.annotations.length}
                </p>
              </Link>
            ))
          )}
        </div>
      </div>
    </main>
  );
}