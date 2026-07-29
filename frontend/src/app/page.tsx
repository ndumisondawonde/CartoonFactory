import Sidebar from "@/components/layout/Sidebar";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";

const navigation = [
  "Home",
  "Projects",
  "Factory",
  "Library",
  "Publish",
  "Analytics",
  "AI Studio",
  "Settings",
];

export default function Home() {
  return (
    <main className="flex min-h-screen bg-slate-950 text-white">
      <Sidebar items={navigation} />

      <section className="flex-1 p-10">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
              Studio One
            </p>

            <h1 className="mt-2 text-5xl font-bold">Projects</h1>
          </div>

          <button className="rounded-xl bg-white px-6 py-3 font-semibold text-slate-900">
            + New Project
          </button>
        </div>

        <div className="mt-10 grid gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              id={project.id}
              name={project.name}
              description={project.description}
              status={project.status}
            />
          ))}
        </div>
      </section>
    </main>
  );
}