import { useEffect, useState } from "react";
import { BookOpen, CheckCircle2, LoaderCircle, Sparkles } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL;

export default function CareerRoadmap() {
  const [quota, setQuota] = useState(null);
  const [roadmaps, setRoadmaps] = useState([]);
  const [selectedRoadmap, setSelectedRoadmap] = useState(null);
  const [targetRole, setTargetRole] = useState("");
  const [customRole, setCustomRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [error, setError] = useState("");

  const roleOptions = [
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "Data Analyst",
    "Software Engineer",
  ];

  async function loadRoadmaps() {
    const response = await fetch(`${API_URL}/api/study/roadmaps`, {
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Could not load saved roadmaps.");
    }

    setRoadmaps(data.roadmaps || []);
  }

  async function loadQuota() {
    const response = await fetch(`${API_URL}/api/auth/me`, {
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Could not load your account.");
    }

    // Existing user documents may not have the field until first use.
    setQuota(data.user?.roadmapQuotaRemaining ?? 3);
  }

  useEffect(() => {
    async function initialize() {
      try {
        await Promise.all([loadRoadmaps(), loadQuota()]);
      } catch (err) {
        setError(err.message);
      } finally {
        setPageLoading(false);
      }
    }

    initialize();
  }, []);

  async function generateRoadmap(event) {
    event.preventDefault();

    const role = targetRole === "custom" ? customRole.trim() : targetRole;

    if (!role) {
      setError("Please select or enter a target role.");
      return;
    }

    setLoading(true);
    setError("");
    setSelectedRoadmap(null);

    try {
      const response = await fetch(`${API_URL}/api/study/roadmaps`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetRole: role }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not generate roadmap.");
      }

      setSelectedRoadmap(data.roadmap);
      setQuota(data.roadmapQuotaRemaining);
      await loadRoadmaps();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function openRoadmap(id) {
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/study/roadmaps/${id}`, {
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not open roadmap.");
      }

      setSelectedRoadmap(data.roadmap);
    } catch (err) {
      setError(err.message);
    }
  }

  async function updateProgress(itemId, completed) {
    if (!selectedRoadmap) return;

    const response = await fetch(
      `${API_URL}/api/study/roadmaps/${selectedRoadmap._id}/progress`,
      {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId, completed }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      setError(data.message || "Could not update task progress.");
      return;
    }

    setSelectedRoadmap((current) => ({
      ...current,
      completedItems: completed
        ? [...new Set([...(current.completedItems || []), itemId])]
        : (current.completedItems || []).filter((id) => id !== itemId),
    }));
  }

  const roadmapData = selectedRoadmap?.roadmapData;

  if (pageLoading) {
    return <main className="flex-1 p-8">Loading career roadmaps…</main>;
  }

  return (
    <main className="flex-1 min-w-0 p-5 md:p-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-violet-700">
              <Sparkles size={18} />
              <span className="text-sm font-semibold">Career Growth</span>
            </div>
            <h1 className="text-2xl font-bold text-neutral-900">
              Career Roadmap
            </h1>
            <p className="mt-1 text-sm text-neutral-500">
              Generate a personalized learning plan for your target role.
            </p>
          </div>

          <div className="rounded-xl border border-violet-100 bg-violet-50 px-4 py-3">
            <p className="text-xs text-violet-700">Generations remaining</p>
            <p className="text-2xl font-bold text-violet-900">
              {quota ?? "—"}
            </p>
          </div>
        </header>

        {error && (
          <div
            role="alert"
            className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        <section className="mb-8 rounded-2xl border border-neutral-200 bg-white p-5 md:p-6">
          <h2 className="mb-4 font-semibold text-neutral-900">
            Generate a new roadmap
          </h2>

          <form onSubmit={generateRoadmap} className="flex flex-col gap-4 sm:flex-row">
            <div className="flex-1">
              <label htmlFor="target-role" className="mb-1.5 block text-sm font-medium">
                Target role
              </label>

              <select
                id="target-role"
                value={targetRole}
                onChange={(event) => setTargetRole(event.target.value)}
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm"
              >
                <option value="">Choose a role</option>
                {roleOptions.map((role) => (
                  <option key={role} value={role}>{role}</option>
                ))}
                <option value="custom">Enter a custom role</option>
              </select>

              {targetRole === "custom" && (
                <input
                  value={customRole}
                  onChange={(event) => setCustomRole(event.target.value)}
                  placeholder="e.g. DevOps Engineer"
                  maxLength={100}
                  className="mt-3 w-full rounded-lg border border-neutral-300 px-3 py-2.5 text-sm"
                />
              )}
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                disabled={loading || quota === 0}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <LoaderCircle size={16} className="animate-spin" />
                    Generating…
                  </>
                ) : (
                  <>
                    <Sparkles size={16} />
                    Generate roadmap
                  </>
                )}
              </button>
            </div>
          </form>

          {quota === 0 && (
            <p className="mt-3 text-sm text-amber-700">
              Your roadmap quota is exhausted. Get Premium to receive more generations.
            </p>
          )}
        </section>

        <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="rounded-2xl border border-neutral-200 bg-white p-4">
            <h2 className="mb-3 flex items-center gap-2 font-semibold">
              <BookOpen size={17} />
              Saved roadmaps
            </h2>

            {roadmaps.length === 0 ? (
              <p className="text-sm text-neutral-500">
                Your generated roadmaps will appear here.
              </p>
            ) : (
              <div className="flex flex-col gap-2">
                {roadmaps.map((roadmap) => (
                  <button
                    key={roadmap._id}
                    type="button"
                    onClick={() => openRoadmap(roadmap._id)}
                    className={`rounded-lg border px-3 py-3 text-left text-sm ${
                      selectedRoadmap?._id === roadmap._id
                        ? "border-violet-300 bg-violet-50"
                        : "border-neutral-200 hover:bg-neutral-50"
                    }`}
                  >
                    <span className="block font-medium text-neutral-900">
                      {roadmap.title}
                    </span>
                    <span className="mt-1 block text-xs text-neutral-500">
                      {roadmap.targetRole}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </aside>

          <section className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-5 md:p-6">
            {!selectedRoadmap ? (
              <div className="py-12 text-center">
                <BookOpen className="mx-auto mb-3 text-neutral-300" size={30} />
                <p className="font-medium text-neutral-700">
                  Select a saved roadmap or generate a new one.
                </p>
                <p className="mt-1 text-sm text-neutral-500">
                  Your roadmap and task progress will appear here.
                </p>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold text-neutral-900">
                  {roadmapData?.title || selectedRoadmap.title}
                </h2>
                <p className="mt-1 text-sm text-neutral-500">
                  {roadmapData?.summary || selectedRoadmap.summary}
                </p>

                <div className="mt-6 flex flex-col gap-5">
                  {(roadmapData?.phases || []).map((phase, phaseIndex) => (
                    <article key={`${phase.title}-${phaseIndex}`}>
                      <h3 className="font-semibold text-neutral-900">
                        {phaseIndex + 1}. {phase.title}
                      </h3>
                      <p className="mt-1 text-sm text-neutral-500">
                        {phase.objective}
                      </p>

                      <div className="mt-3 flex flex-col gap-2">
                        {(phase.tasks || []).map((task) => {
                          const isCompleted = (
                            selectedRoadmap.completedItems || []
                          ).includes(task.id);

                          return (
                            <label
                              key={task.id}
                              className="flex cursor-pointer gap-3 rounded-lg border border-neutral-200 p-3"
                            >
                              <input
                                type="checkbox"
                                checked={isCompleted}
                                onChange={(event) =>
                                  updateProgress(task.id, event.target.checked)
                                }
                                className="mt-1 accent-violet-600"
                              />
                              <span className="min-w-0 flex-1">
                                <span className={`block text-sm font-medium ${
                                  isCompleted ? "text-neutral-400 line-through" : "text-neutral-800"
                                }`}>
                                  {task.title}
                                </span>
                                <span className="mt-1 block text-sm text-neutral-500">
                                  {task.description}
                                </span>
                                {task.estimatedHours && (
                                  <span className="mt-1 block text-xs text-neutral-400">
                                    Estimated: {task.estimatedHours} hours
                                  </span>
                                )}
                              </span>
                              {isCompleted && (
                                <CheckCircle2 size={17} className="shrink-0 text-green-600" />
                              )}
                            </label>
                          );
                        })}
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}