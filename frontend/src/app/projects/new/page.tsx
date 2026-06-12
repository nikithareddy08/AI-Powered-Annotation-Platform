export default function NewProjectPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-xl rounded-xl bg-black p-6 shadow">
        <h1 className="text-2xl font-bold">Create Project</h1>

        <form action="/api/projects" method="POST" className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium">Project Name</label>
            <input
              name="name"
              defaultValue="Water Bottle Detection"
              className="mt-1 w-full rounded border p-3"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Description</label>
            <textarea
              name="description"
              defaultValue="Detect water bottles in uploaded images."
              className="mt-1 w-full rounded border p-3"
            />
          </div>

          <button
            type="submit"
            className="rounded-lg bg-black px-5 py-3 text-white"
          >
            Save Project
          </button>
        </form>
      </div>
    </main>
  );
}