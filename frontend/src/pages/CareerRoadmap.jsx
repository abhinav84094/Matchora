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
  const [activeTab, setActiveTab] = useState("roadmap");
  const [selectedPlaylistTask, setSelectedPlaylistTask] = useState(null);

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

      setSelectedPlaylistTask(null);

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

      setSelectedPlaylistTask(null);

      setSelectedRoadmap(data.roadmap);
      
      setActiveTab("roadmap");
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

  async function updateLearningResourceProgress(taskId, resourceId, completed) {
  if (!selectedRoadmap) return;

  setError("");

  try {
    const response = await fetch(
      `${API_URL}/api/study/roadmaps/${selectedRoadmap._id}/resources-progress`,
      {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ taskId, resourceId, completed }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Could not update resource progress.");
    }

    const progressId = `${taskId}:${resourceId}`;

    setSelectedRoadmap((current) => ({
      ...current,
      completedLearningResources: completed
        ? [
            ...new Set([
              ...(current.completedLearningResources || []),
              progressId,
            ]),
          ]
        : (current.completedLearningResources || []).filter(
            (id) => id !== progressId
          ),
    }));
  } catch (err) {
    setError(err.message);
  }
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

                                
                <div className="mt-5 flex flex-wrap gap-2 border-b border-neutral-200">
                {[
                    { id: "roadmap", label: "Career Roadmap" },
                    { id: "projects", label: "Projects" },
                    { id: "interview", label: "Interview Preparation" },
                ].map((tab) => (
                    <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`border-b-2 px-4 py-3 text-sm font-medium transition ${
                        activeTab === tab.id
                        ? "border-violet-600 text-violet-700"
                        : "border-transparent text-neutral-500 hover:text-neutral-800"
                    }`}
                    >
                    {tab.label}
                    </button>
                ))}
                </div>

                {/* Career Roadmap tab */}
                {activeTab === "roadmap" && (
                <div className="mt-6">
                  {selectedPlaylistTask ? (
                    <section>
                      <button
                        type="button"
                        onClick={() => setSelectedPlaylistTask(null)}
                        className="mb-5 text-sm font-medium text-violet-700 hover:text-violet-900"
                      >
                        ← Back to roadmap
                      </button>

                      {(() => {
                        const { task, phaseTitle } = selectedPlaylistTask;
                        const materials = task.learningMaterials || [];
                        const completedResources =
                          selectedRoadmap.completedLearningResources || [];

                        const completedCount = materials.filter((material) =>
                          completedResources.includes(`${task.id}:${material.id}`)
                        ).length;

                        return (
                          <>
                            <p className="text-xs font-semibold uppercase tracking-wide text-violet-700">
                              {phaseTitle}
                            </p>

                            <h3 className="mt-1 text-xl font-bold text-neutral-900">
                              {task.title}
                            </h3>

                            <p className="mt-2 text-sm text-neutral-500">
                              {task.description}
                            </p>

                            <div className="mt-5 rounded-xl border border-violet-100 bg-violet-50 p-4">
                              <div className="flex items-center justify-between gap-3">
                                <span className="text-sm font-semibold text-violet-900">
                                  Playlist progress
                                </span>
                                <span className="text-sm font-medium text-violet-800">
                                  {completedCount} / {materials.length} completed
                                </span>
                              </div>

                              <div className="mt-3 h-2 overflow-hidden rounded-full bg-violet-100">
                                <div
                                  className="h-full rounded-full bg-violet-600 transition-all"
                                  style={{
                                    width: materials.length
                                      ? `${(completedCount / materials.length) * 100}%`
                                      : "0%",
                                  }}
                                />
                              </div>
                            </div>

                            {materials.length > 0 ? (
                              <div className="mt-4 flex flex-col gap-3">
                                {materials.map((material, index) => {
                                  const progressId = `${task.id}:${material.id}`;
                                  const isCompleted =
                                    completedResources.includes(progressId);

                                  return (
                                    <div
                                      key={material.id || `${material.url}-${index}`}
                                      className="flex items-start gap-3 rounded-xl border border-neutral-200 p-4"
                                    >
                                      <input
                                        type="checkbox"
                                        checked={isCompleted}
                                        onChange={(event) =>
                                          updateLearningResourceProgress(
                                            task.id,
                                            material.id,
                                            event.target.checked
                                          )
                                        }
                                        disabled={!material.id}
                                        aria-label={`Mark ${material.title} as completed`}
                                        className="mt-1 accent-violet-600"
                                      />

                                      <div className="min-w-0 flex-1">
                                        <a
                                          href={material.url}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className={`text-sm font-medium underline underline-offset-2 ${
                                            isCompleted
                                              ? "text-neutral-400"
                                              : "text-violet-700 hover:text-violet-900"
                                          }`}
                                        >
                                          {index + 1}. {material.title}
                                        </a>

                                        <p className="mt-1 text-xs text-neutral-500">
                                          {material.type}
                                        </p>
                                      </div>

                                      {isCompleted && (
                                        <CheckCircle2
                                          size={18}
                                          className="shrink-0 text-green-600"
                                        />
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            ) : (
                              <p className="mt-4 rounded-lg border border-neutral-200 p-4 text-sm text-neutral-500">
                                No learning resources are available for this task yet.
                              </p>
                            )}
                          </>
                        );
                      })()}
                    </section>
                  ) : (
                    <div className="flex flex-col gap-5">
                      {(roadmapData?.phases || []).map((phase, phaseIndex) => (
                        <article key={`${phase.title}-${phaseIndex}`}>
                          <h3 className="font-semibold text-neutral-900">
                            {phaseIndex + 1}. {phase.title}
                          </h3>

                          <p className="mt-1 text-sm text-neutral-500">
                            {phase.objective}
                          </p>

                          <div className="mt-3 flex flex-col gap-3">
                            {(phase.tasks || []).map((task) => {
                              const isCompleted = (
                                selectedRoadmap.completedItems || []
                              ).includes(task.id);

                              const materials = task.learningMaterials || [];
                              const completedResources =
                                selectedRoadmap.completedLearningResources || [];

                              const completedCount = materials.filter((material) =>
                                completedResources.includes(`${task.id}:${material.id}`)
                              ).length;

                              return (
                                <article
                                  key={task.id}
                                  className="rounded-xl border border-neutral-200 p-4"
                                >
                                  <div className="flex items-start gap-3">
                                    <input
                                      type="checkbox"
                                      checked={isCompleted}
                                      onChange={(event) =>
                                        updateProgress(task.id, event.target.checked)
                                      }
                                      aria-label={`Mark task ${task.title} as completed`}
                                      className="mt-1 accent-violet-600"
                                    />

                                    <div className="min-w-0 flex-1">
                                      <h4
                                        className={`text-sm font-medium ${
                                          isCompleted
                                            ? "text-neutral-400 line-through"
                                            : "text-neutral-800"
                                        }`}
                                      >
                                        {task.title}
                                      </h4>

                                      <p className="mt-1 text-sm text-neutral-500">
                                        {task.description}
                                      </p>

                                      {task.estimatedHours && (
                                        <p className="mt-2 text-xs text-neutral-400">
                                          Estimated: {task.estimatedHours} hours
                                        </p>
                                      )}
                                    </div>

                                    {isCompleted && (
                                      <CheckCircle2
                                        size={17}
                                        className="shrink-0 text-green-600"
                                      />
                                    )}
                                  </div>

                                  {materials.length > 0 && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setSelectedPlaylistTask({
                                          task,
                                          phaseTitle: phase.title,
                                        })
                                      }
                                      className="mt-4 flex w-full items-center justify-between gap-3 rounded-lg border border-violet-200 bg-violet-50 p-3 text-left hover:bg-violet-100"
                                    >
                                      <span className="min-w-0">
                                        <span className="block text-sm font-semibold text-violet-900">
                                          <BookOpen size={15} className="mr-2 inline" />
                                          Learning playlist
                                        </span>
                                        <span className="mt-1 block text-xs text-violet-700">
                                          {materials.length} resources · {completedCount} completed
                                        </span>
                                      </span>

                                      <span className="shrink-0 text-sm font-medium text-violet-800">
                                        Open →
                                      </span>
                                    </button>
                                  )}
                                </article>
                              );
                            })}
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
                )}

                {/* Projects tab */}
                {activeTab === "projects" && (
                <div className="mt-6">
                    {roadmapData?.capstoneProject ? (
                    <section className="rounded-xl border border-violet-200 bg-violet-50 p-4">
                        <h3 className="font-semibold text-violet-900">
                        Capstone Project
                        </h3>

                        <h4 className="mt-2 font-medium text-neutral-900">
                        {roadmapData.capstoneProject.title}
                        </h4>

                        <p className="mt-1 text-sm text-neutral-600">
                        {roadmapData.capstoneProject.description}
                        </p>

                        {roadmapData.capstoneProject.milestones?.length > 0 && (
                        <div className="mt-3">
                            <p className="text-sm font-medium text-neutral-800">
                            Project milestones
                            </p>

                            <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-neutral-600">
                            {roadmapData.capstoneProject.milestones.map(
                                (milestone, index) => (
                                <li key={`${index}-${milestone}`}>
                                    {milestone}
                                </li>
                                )
                            )}
                            </ol>
                        </div>
                        )}
                    </section>
                    ) : (
                    <p className="text-sm text-neutral-500">
                        No capstone project is available for this roadmap.
                    </p>
                    )}
                </div>
                )}

                {/* Interview Preparation tab */}
                {activeTab === "interview" && (
                <div className="mt-6">
                    {roadmapData?.interviewPreparation?.length > 0 ? (
                    <section className="rounded-xl border border-neutral-200 p-4">
                        <h3 className="font-semibold text-neutral-900">
                        Interview Preparation
                        </h3>

                        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-neutral-600">
                        {roadmapData.interviewPreparation.map((topic, index) => (
                            <li key={`${index}-${topic}`}>
                            {topic}
                            </li>
                        ))}
                        </ul>
                    </section>
                    ) : (
                    <p className="text-sm text-neutral-500">
                        No interview preparation topics are available for this roadmap.
                    </p>
                    )}
                </div>
                )}
              </>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}