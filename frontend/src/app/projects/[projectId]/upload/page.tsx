import Link from "next/link";
import { prisma } from "../../../../lib/prisma";
import { uploadImages } from "./action";
type PageProps = {
    params: Promise<{
        projectId: string;
    }>;
};

export default async function UploadImagesPage({ params }: PageProps) {
    const { projectId } = await params;

    const project = await prisma.project.findUnique({
        where: { id: projectId },
        include: {
            images: true,
        },
    });

    if (!project) {
        return <div>Project not found</div>;
    }

    return (
        <main className="min-h-screen bg-gray-100 p-8">
            <div className="mx-auto max-w-3xl">
                <Link href={`/projects/${project.id}`} className="text-sm text-gray-600">
                    ← Back to Project
                </Link>

                <div className="mt-6 rounded-xl bg-white p-6 shadow">
                    <h1 className="text-2xl font-bold text-zinc-950">Upload Images</h1>
                    <p className="mt-2 text-gray-600">{project.name}</p>

                    <form
                        action={uploadImages.bind(null, project.id)}
                        className="mt-6 space-y-4"
                    >
                        <input
                            type="file"
                            name="images"
                            accept="image/*"
                            multiple
                            required
                            className="w-full rounded border p-3"
                        />

                        <button className="rounded-lg bg-black px-5 py-3 text-white">
                            Upload Images
                        </button>
                    </form>
                </div>

                <div className="mt-6 rounded-xl bg-white p-6 shadow">
                    <h2 className="text-xl font-bold text-zinc-950">
                        Uploaded Images: {project.images.length}
                    </h2>

                    <div className="mt-4 space-y-2">
                        {project.images.map((image) => (
                            <div
                                key={image.id}
                                className="flex items-center justify-between rounded border p-3"
                            >
                                <span className="text-zinc-950">{image.fileName}</span>
                                <span className="text-sm text-gray-500">{image.status}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}