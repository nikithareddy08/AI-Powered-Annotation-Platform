import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "../../../lib/prisma";

type PageProps = {
  params: Promise<{
    projectId: string;
  }>;
};

export default async function ProjectDetailsPage({ params }: PageProps) {
  const { projectId } = await params;

  const project = await prisma.project.findUnique({
    where: { id: projectId },
    include: {
      labels: true,
      images: true,
      datasetVersions: true,
      modelVersions: true,
    },
  });

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-sm text-gray-600">
          ← Back to Dashboard
        </Link>

        <div className="mt-6 rounded-xl bg-white p-6 shadow">
          <h1 className="text-3xl font-bold text-zinc-950">{project.name}</h1>
          <p className="mt-2 text-gray-600">{project.description}</p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-4">
            <div className="rounded-lg bg-gray-100 p-4">
              <p className="text-sm text-gray-500">Labels</p>
              <p className="text-2xl font-bold text-zinc-950">
                {project.labels.length}
              </p>
            </div>

            <div className="rounded-lg bg-gray-100 p-4">
              <p className="text-sm text-gray-500">Images</p>
              <p className="text-2xl font-bold text-zinc-950">
                {project.images.length}
              </p>
            </div>

            <div className="rounded-lg bg-gray-100 p-4">
              <p className="text-sm text-gray-500">Datasets</p>
              <p className="text-2xl font-bold text-zinc-950">
                {project.datasetVersions.length}
              </p>
            </div>

            <div className="rounded-lg bg-gray-100 p-4">
              <p className="text-sm text-gray-500">Models</p>
              <p className="text-2xl font-bold text-zinc-950">
                {project.modelVersions.length}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">


            <Link
              href={`/projects/${project.id}/labels`}
              className="rounded-lg bg-gray-800 px-4 py-2 text-white"
            >
              Manage Labels
            </Link>


            <Link
              href={`/projects/${project.id}/upload`}
              className="rounded-lg bg-gray-800 px-4 py-2 text-white"
            >
              Upload Images
            </Link>

            <Link
              href={`/projects/${project.id}/annotate`}
              className="rounded-lg bg-gray-800 px-4 py-2 text-white"
            >
              Annotate
            </Link>

            <Link
              href={`/projects/${project.id}/review`}
              className="rounded-lg bg-gray-800 px-4 py-2 text-white"
            >
              Review
            </Link>

            <Link
              href={`/projects/${project.id}/datasets`}
              className="rounded-lg bg-gray-800 px-4 py-2 text-white"
            >
              Create Dataset
            </Link>

            <Link
              href={`/projects/${project.id}/models`}
              className="rounded-lg bg-gray-800 px-4 py-2 text-white"
            >
              Models
            </Link>

            <Link
              href={`/projects/${project.id}/predict`}
              className="rounded-lg bg-gray-800 px-4 py-2 text-white"
            >
              Predict
            </Link>

            {/* <Link
              href={`/projects/${project.id}/models`}
              className="rounded-lg bg-gray-800 px-4 py-2 text-white"
            >
              Train Model
            </Link> */}
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-bold text-zinc-950">Labels</h2>

          <div className="mt-4 space-y-2">
            {project.labels.map((label) => (
              <div
                key={label.id}
                className="flex items-center justify-between rounded border p-3"
              >
                <span className="text-zinc-950">{label.name}</span>
                <span className="text-sm text-gray-500">
                  Class ID: {label.classId}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}