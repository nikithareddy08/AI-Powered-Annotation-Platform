import Link from "next/link";
import { prisma } from "../../../../lib/prisma";
import { createDatasetVersion } from "./action";

type PageProps = {
  params: Promise<{
    projectId: string;
  }>;
};

export default async function DatasetsPage({ params }: PageProps) {
  const { projectId } = await params;

  const project = await prisma.project.findUnique({
    where: { id: projectId },
    include: {
      images: {
        where: {
          status: "APPROVED",
        },
        include: {
          annotations: true,
        },
      },
      datasetVersions: {
        orderBy: {
          createdAt: "desc",
        },
      },
      labels: {
        orderBy: {
          classId: "asc",
        },
      },
    },
  });

  if (!project) {
    return <div>Project not found</div>;
  }

  const approvedImages = project.images.length;
  const approvedAnnotations = project.images.reduce(
    (total, image) => total + image.annotations.length,
    0
  );

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-5xl">
        <Link href={`/projects/${project.id}`} className="text-sm text-gray-600">
          ← Back to Project
        </Link>

        <div className="mt-6 rounded-xl bg-white p-6 shadow">
          <h1 className="text-2xl font-bold text-zinc-950">
            Dataset Versions
          </h1>

          <p className="mt-2 text-gray-600">{project.name}</p>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-lg bg-gray-100 p-4">
              <p className="text-sm text-gray-500">Approved Images</p>
              <p className="text-2xl font-bold text-zinc-950">
                {approvedImages}
              </p>
            </div>

            <div className="rounded-lg bg-gray-100 p-4">
              <p className="text-sm text-gray-500">Approved Annotations</p>
              <p className="text-2xl font-bold text-zinc-950">
                {approvedAnnotations}
              </p>
            </div>
          </div>

          <form action={createDatasetVersion} className="mt-6">
            <input type="hidden" name="projectId" value={project.id} />

            <button className="rounded-lg bg-black px-5 py-3 text-white">
              Create YOLO Dataset Version
            </button>
          </form>
        </div>

        <div className="mt-6 rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-bold text-zinc-950">Labels</h2>

          <div className="mt-4 space-y-2">
            {project.labels.map((label) => (
              <div
                key={label.id}
                className="flex justify-between rounded border p-3 text-zinc-950"
              >
                <span>{label.name}</span>
                <span>Class ID: {label.classId}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-bold text-zinc-950">
            Created Dataset Versions
          </h2>

          <div className="mt-4 space-y-2">
            {project.datasetVersions.length === 0 ? (
              <p className="text-gray-600">No dataset versions yet.</p>
            ) : (
              project.datasetVersions.map((dataset) => (
                <div
                  key={dataset.id}
                  className="rounded border p-3 text-zinc-950"
                >
                  <p className="font-semibold">{dataset.name}</p>
                  <p className="text-sm text-gray-500">
                    Images: {dataset.imageCount} | Annotations:{" "}
                    {dataset.annotationCount}
                  </p>
                  <p className="text-sm text-gray-500">
                    Path: {dataset.datasetPath}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
}