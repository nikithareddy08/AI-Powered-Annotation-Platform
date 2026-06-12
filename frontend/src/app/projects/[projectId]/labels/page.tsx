import { prisma } from "../../../../lib/prisma";
import { createLabel } from "./action";
import Link from "next/link";

type PageProps = {
  params: Promise<{
    projectId: string;
  }>;
};

export default async function LabelsPage({ params }: PageProps) {
  const { projectId } = await params;

  const project = await prisma.project.findUnique({
    where: { id: projectId },
    include: {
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

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-4xl">
        <Link
          href={`/projects/${projectId}`}
          className="text-sm text-gray-600"
        >
          ← Back to Project
        </Link>

        <div className="mt-6 rounded-xl bg-white p-6 shadow">
          <h1 className="text-2xl font-bold text-zinc-950">
            Manage Labels
          </h1>

          <form action={createLabel} className="mt-6 flex gap-3">
            <input
              type="hidden"
              name="projectId"
              value={projectId}
            />

            <input
              type="text"
              name="name"
              placeholder="Enter label name"
              className="flex-1 rounded border p-3 text-zinc-950"
              required
            />

            <button
              className="rounded-lg bg-black px-5 py-3 text-white"
            >
              Add Label
            </button>
          </form>

          <div className="mt-6 space-y-3">
            {project.labels.map((label) => (
              <div
                key={label.id}
                className="rounded border p-4 text-zinc-950"
              >
                Class {label.classId}: {label.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}