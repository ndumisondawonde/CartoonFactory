import Link from "next/link";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl p-10">
        <Link
          href="/"
          className="text-slate-400 transition hover:text-white"
        >
          ← Back to Projects
        </Link>

        <p className="mt-8 text-sm uppercase tracking-[0.3em] text-slate-400">
          Studio One
        </p>

        <h1 className="mt-2 text-5xl font-bold">
          Project Dashboard
        </h1>

        <p className="mt-4 text-slate-400">
          Welcome to your project.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-center">
            Script
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-center">
            Images
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-center">
            Voices
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-center">
            Video
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-center">
            Publish
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-center">
            Analytics
          </div>
        </div>
      </div>
    </main>
  );
}