import Link from "next/link";
import PredictForm from "./PredictForm";

type PageProps = {
  params: Promise<{
    projectId: string;
  }>;
};

export default async function PredictPage({ params }: PageProps) {
  const { projectId } = await params;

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
            Predict Objects
          </h1>

          <p className="mt-2 text-gray-600">
            Upload an image and run inference using your trained model.
          </p>

          <PredictForm />
        </div>
      </div>
    </main>
  );
}