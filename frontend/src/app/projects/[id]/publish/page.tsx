import Link from "next/link";

type PublishPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function PublishPage({
  params,
}: PublishPageProps) {
  const { id } = await params;

  const projectName = id
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl p-10">
        <Link
          href={`/projects/${id}`}
          className="inline-flex items-center rounded-xl border border-slate-800 px-4 py-2 text-slate-300 transition hover:border-slate-700 hover:bg-slate-900 hover:text-white"
        >
          ← Back to Pipeline
        </Link>

        <div className="mt-10">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
            {projectName}
          </p>

          <h1 className="mt-2 text-5xl font-bold">
            Publish Workspace
          </h1>

          <p className="mt-4 text-lg text-slate-400">
            Publish your finished videos to supported platforms.
          </p>
        </div>

        <div className="mt-12 rounded-2xl border border-slate-800 bg-slate-900 p-8">
          <button className="rounded-xl bg-white px-6 py-3 font-semibold text-slate-900">
            Publish Video
          </button>
        </div>
      </div>
    </main>
  );
}