import Link from "next/link";

type ProjectPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { id } = await params;

  const projectName = id
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const stages = [
    {
      title: "Script",
      description: "Generate and manage AI scripts.",
      href: `/projects/${id}/script`,
    },
    {
      title: "Images",
      description: "Create scenes and character images.",
      href: `/projects/${id}/images`,
    },
    {
      title: "Voices",
      description: "Generate AI voiceovers.",
      href: `/projects/${id}/voices`,
    },
    {
      title: "Video",
      description: "Render the final video.",
      href: `/projects/${id}/video`,
    },
    {
      title: "Publish",
      description: "Upload videos to supported platforms.",
      href: `/projects/${id}/publish`,
    },
    {
      title: "Analytics",
      description: "Track video and channel performance.",
      href: `/projects/${id}/analytics`,
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl p-10">
        <Link
          href="/"
          className="inline-flex items-center rounded-xl border border-slate-800 px-4 py-2 text-slate-300 transition hover:border-slate-700 hover:bg-slate-900 hover:text-white"
        >
          ← Back to Projects
        </Link>

        <div className="mt-10 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
              Studio One
            </p>

            <h1 className="mt-2 text-5xl font-bold">
              {projectName}
            </h1>

            <p className="mt-4 text-lg text-slate-400">
              AI Production Pipeline
            </p>
          </div>

          <button className="rounded-xl bg-white px-6 py-3 font-semibold text-slate-900">
            Run Pipeline
          </button>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {stages.map((stage) => (
            <Link
              key={stage.title}
              href={stage.href}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-8 transition hover:border-blue-500 hover:bg-slate-800"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">
                  {stage.title}
                </h2>

                <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-semibold text-green-400">
                  Ready
                </span>
              </div>

              <p className="mt-4 text-slate-400">
                {stage.description}
              </p>

              <div className="mt-8 font-medium text-blue-400">
                Open →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}