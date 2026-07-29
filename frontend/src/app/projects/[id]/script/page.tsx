"use client";

import { FormEvent, useState } from "react";
import { useParams } from "next/navigation";

type Character = {
  name: string;
  description: string;
};

type DialogueLine = {
  character: string;
  line: string;
};

type Scene = {
  scene_number: number;
  title: string;
  description: string;
  dialogue: DialogueLine[];
};

type GeneratedScript = {
  title: string;
  characters: Character[];
  setting: string;
  intro: string;
  scenes: Scene[];
  ending: string;
};

export default function ScriptPage() {
  const params = useParams<{ id: string }>();

  const [idea, setIdea] = useState("");
  const [script, setScript] = useState<GeneratedScript | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");

  async function handleGenerateScript(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedIdea = idea.trim();

    if (!trimmedIdea) {
      setError("Enter a video idea first.");
      return;
    }

    setIsGenerating(true);
    setError("");
    setScript(null);

    try {
      const response = await fetch(
        "http://localhost:8000/generate-script",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            idea: trimmedIdea,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "The script could not be generated.",
        );
      }

      setScript(data);
    } catch (requestError) {
      const message =
        requestError instanceof Error
          ? requestError.message
          : "Unable to connect to the backend.";

      setError(message);
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <p className="mb-2 text-sm text-slate-400">
            Project: {params.id}
          </p>

          <h1 className="text-3xl font-bold">Script Generator</h1>

          <p className="mt-2 text-slate-400">
            Describe the cartoon you want CartoonFactory to create.
          </p>
        </div>

        <form
          onSubmit={handleGenerateScript}
          className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
        >
          <label
            htmlFor="idea"
            className="mb-2 block font-medium text-slate-200"
          >
            Video idea
          </label>

          <textarea
            id="idea"
            value={idea}
            onChange={(event) => setIdea(event.target.value)}
            placeholder="Example: A superhero dance battle at a birthday party"
            rows={5}
            className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 p-4 text-white outline-none transition focus:border-blue-500"
          />

          {error && (
            <p className="mt-3 rounded-lg border border-red-900 bg-red-950 p-3 text-sm text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isGenerating}
            className="mt-4 rounded-xl bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isGenerating ? "Generating..." : "Generate Script"}
          </button>
        </form>

        {script && (
          <section className="mt-8 space-y-6">
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-400">
                Title
              </p>

              <h2 className="mt-2 text-3xl font-bold">
                {script.title}
              </h2>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <h3 className="text-xl font-bold">Characters</h3>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {script.characters.map((character) => (
                  <article
                    key={character.name}
                    className="rounded-xl border border-slate-700 bg-slate-950 p-4"
                  >
                    <h4 className="font-bold text-blue-400">
                      {character.name}
                    </h4>

                    <p className="mt-2 text-slate-300">
                      {character.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <h3 className="text-xl font-bold">Setting</h3>

              <p className="mt-3 leading-7 text-slate-300">
                {script.setting}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <h3 className="text-xl font-bold">Intro</h3>

              <p className="mt-3 whitespace-pre-wrap leading-7 text-slate-300">
                {script.intro}
              </p>
            </div>

            <div className="space-y-5">
              {script.scenes.map((scene) => (
                <article
                  key={scene.scene_number}
                  className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
                >
                  <p className="text-sm font-semibold uppercase tracking-wider text-blue-400">
                    Scene {scene.scene_number}
                  </p>

                  <h3 className="mt-2 text-2xl font-bold">
                    {scene.title}
                  </h3>

                  <p className="mt-3 whitespace-pre-wrap leading-7 text-slate-300">
                    {scene.description}
                  </p>

                  {scene.dialogue.length > 0 && (
                    <div className="mt-5 space-y-3">
                      <h4 className="font-semibold">Dialogue</h4>

                      {scene.dialogue.map((dialogue, index) => (
                        <div
                          key={`${scene.scene_number}-${index}`}
                          className="rounded-xl border border-slate-700 bg-slate-950 p-4"
                        >
                          <p className="font-bold text-blue-400">
                            {dialogue.character}
                          </p>

                          <p className="mt-1 text-slate-300">
                            {dialogue.line}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <h3 className="text-xl font-bold">Ending</h3>

              <p className="mt-3 whitespace-pre-wrap leading-7 text-slate-300">
                {script.ending}
              </p>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}