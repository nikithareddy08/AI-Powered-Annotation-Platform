import Link from "next/link";
import { prisma } from "../../../../lib/prisma";
import { trainModel } from "./action";

type PageProps = {
  params: Promise<{
    projectId: string;
  }>;
};

export default async function ModelsPage({ params }: PageProps) {
  const { projectId } = await params;

  const project = await prisma.project.findUnique({
    where: {
      id: projectId,
    },
    include: {
      datasetVersions: {
        orderBy: {
          createdAt: "desc",
        },
      },
      modelVersions: {
        include: {
          datasetVersion: true,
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
          <h1 className="text-2xl font-bold text-zinc-950">Train Model</h1>
          <p className="mt-2 text-gray-600">{project.name}</p>

          <div className="mt-6 space-y-4">
            {project.datasetVersions.length === 0 ? (
              <p className="text-gray-600">
                No dataset versions available. Create a dataset first.
              </p>
            ) : (
              project.datasetVersions.map((dataset) => (
                <div
                  key={dataset.id}
                  className="rounded border p-4 text-zinc-950"
                >
                  <p className="font-semibold">{dataset.name}</p>
                  <p className="text-sm text-gray-500">
                    Images: {dataset.imageCount} | Annotations:{" "}
                    {dataset.annotationCount}
                  </p>

                  <form action={trainModel} className="mt-3">
                    <input type="hidden" name="projectId" value={project.id} />
                    <input
                      type="hidden"
                      name="datasetVersionId"
                      value={dataset.id}
                    />

                    <button className="rounded-lg bg-black px-4 py-2 text-white">
                      Train Model
                    </button>
                  </form>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-bold text-zinc-950">Model Versions</h2>

          <div className="mt-4 space-y-3">
            {project.modelVersions.length === 0 ? (
              <p className="text-gray-600">No models trained yet.</p>
            ) : (
              project.modelVersions.map((model) => (
                <div
                  key={model.id}
                  className="rounded border p-4 text-zinc-950"
                >
                  <p className="font-semibold">{model.name}</p>
                  <p className="text-sm text-gray-500">
                    Dataset: {model.datasetVersion.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    Status: {model.status}
                  </p>
                  <p className="text-sm text-gray-500">
                    Weights: {model.weightsPath || "Not available yet"}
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