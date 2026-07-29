"use client";

import { useRouter } from "next/navigation";
import { ProjectStatus } from "@/types/project";

type ProjectCardProps = {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
};

export default function ProjectCard({
  id,
  name,
  description,
  status,
}: ProjectCardProps) {
  const router = useRouter();

  const statusColor = {
    Running: "bg-green-500",
    Paused: "bg-yellow-500",
    Draft: "bg-slate-500",
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-slate-700 hover:bg-slate-800">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">{name}</h2>

          <p className="mt-4 text-slate-400">
            {description}
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-slate-800 px-3 py-1">
          <div className={`h-3 w-3 rounded-full ${statusColor[status]}`} />
          <span className="text-sm">{status}</span>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <button
          onClick={() => router.push(`/projects/${id}`)}
          className="rounded-xl bg-white px-5 py-2 font-semibold text-slate-900"
        >
          Open
        </button>

        <button className="rounded-xl border border-slate-700 px-5 py-2">
          Settings
        </button>
      </div>
    </div>
  );
}