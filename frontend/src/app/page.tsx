import Link from "next/link";
import { prisma } from "../lib/prisma";
import { deleteSelectedProjects } from "./action";

export default async function HomePage() {
  const projects = await prisma.project.findMany({
    include: {
      labels: true,
      images: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-zinc-950">
              AI-Powered Annotation Platform
            </h1>
            <p className="mt-2 text-gray-600">
              Image detection annotation and YOLO training platform.
            </p>
          </div>

          <Link
            href="/projects/new"
            className="rounded-lg bg-black px-5 py-3 text-white"
          >
            Create Project
          </Link>
        </div>

        <div className="mt-8">
          {projects.length === 0 ? (
            <div className="rounded-xl bg-white p-6 shadow">
              <p className="text-gray-600">No projects created yet.</p>
            </div>
          ) : (
            <form action={deleteSelectedProjects}>
              <button className="mb-4 rounded-lg bg-red-600 px-4 py-2 text-white">
                Delete Selected
              </button>

              <div className="grid gap-4">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="flex items-start gap-3 rounded-xl bg-white p-6 shadow transition hover:shadow-lg"
                  >
                    <input
                      type="checkbox"
                      name="projectIds"
                      value={project.id}
                      className="mt-2"
                    />

                    <Link href={`/projects/${project.id}`} className="flex-1">
                      <h2 className="text-xl font-semibold text-zinc-950">
                        {project.name}
                      </h2>

                      <p className="mt-1 text-gray-600">
                        {project.description}
                      </p>

                      <div className="mt-4 flex gap-4 text-sm text-gray-700">
                        <span>Labels: {project.labels.length}</span>
                        <span>Images: {project.images.length}</span>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}