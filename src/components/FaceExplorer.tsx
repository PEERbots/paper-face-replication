import { FACE_BY_ID, FACE_CONDITIONS, type BaseConditionId } from "../data/faces";
import { JOB_ROLES, SCALES } from "../data/scales";
import { PAPER_DATASET } from "../data/studyResults";
import { usePaperExplorer } from "../context/PaperExplorerContext";
import { RobotFaceIcon } from "./RobotFaceIcon";

function FaceProfilePanel({
  conditionId,
  badge,
}: {
  conditionId: BaseConditionId;
  badge?: string;
}) {
  const face = FACE_BY_ID[conditionId];
  const effects = PAPER_DATASET.effects.filter(
    (e) => e.conditionId === conditionId,
  );
  const jobs = PAPER_DATASET.jobs.filter((j) => j.conditionId === conditionId);
  const topOrigJob = jobs.find((j) => j.originalMarker === "primary");
  const topRepJob = jobs.find((j) => j.replicationMarker === "primary");
  const roleLabel = (id?: string) =>
    JOB_ROLES.find((r) => r.id === id)?.label ?? "—";

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
      <div className="flex items-center gap-3">
        <RobotFaceIcon conditionId={conditionId} className="h-12 w-16 shrink-0" />
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="m-0 text-sm font-bold text-slate-900">
              {face.label}
            </h4>
            <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600">
              {face.shortCode}
            </span>
            {badge && (
              <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-bold text-teal-800">
                {badge}
              </span>
            )}
          </div>
          <p className="m-0 mt-0.5 text-xs text-slate-500">{face.description}</p>
        </div>
      </div>

      {conditionId === "baseline" ? (
        <p className="mt-3 text-xs text-slate-600">
          Reference condition (Δ = 0.00 across all 7 scales). Top suitable job:{" "}
          <strong>{roleLabel(topOrigJob?.roleId)}</strong> (Original) /{" "}
          <strong>{roleLabel(topRepJob?.roleId)}</strong> (Replication).
        </p>
      ) : (
        <>
          <div className="mt-3 grid grid-cols-1 gap-1.5 text-xs">
            {SCALES.map((scale) => {
              const eff = effects.find((e) => e.scaleId === scale.id);
              if (!eff) return null;
              return (
                <div
                  key={scale.id}
                  className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-1.5"
                >
                  <span className="font-medium text-slate-700">
                    {scale.label}
                  </span>
                  <div className="flex items-center gap-2 font-mono text-[11px]">
                    <span className="text-orange-700" title="Original Δ">
                      Orig {eff.originalMeanDelta >= 0 ? "+" : ""}
                      {eff.originalMeanDelta.toFixed(2)}
                    </span>
                    <span className="text-slate-300">|</span>
                    <span className="text-blue-700" title="Replication Δ">
                      Rep {eff.replicationMeanDelta >= 0 ? "+" : ""}
                      {eff.replicationMeanDelta.toFixed(2)}
                    </span>
                    {eff.welchSignificant && (
                      <span
                        className="rounded bg-amber-100 px-1 text-[10px] font-bold text-amber-800"
                        title="Welch's t-test: Δ differs significantly between studies (p < .05)"
                      >
                        Δ*
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-100 pt-2.5 text-[11px] text-slate-600">
            <span>
              Top job (Original):{" "}
              <strong className="text-slate-900">
                {roleLabel(topOrigJob?.roleId)}
              </strong>
            </span>
            <span>·</span>
            <span>
              Top job (Replication):{" "}
              <strong className="text-slate-900">
                {roleLabel(topRepJob?.roleId)}
              </strong>
            </span>
          </div>
        </>
      )}
    </div>
  );
}

/**
 * Interactive Face Explorer: click any of the 17 robot face conditions
 * to inspect its profile across all 7 perception scales and job roles,
 * highlight it across all figures below, or compare two faces side-by-side.
 */
export function FaceExplorer() {
  const {
    selectedFaceId,
    compareFaceId,
    setSelectedFaceId,
    setCompareFaceId,
    setHoveredFaceId,
  } = usePaperExplorer();

  return (
    <section
      id="face-explorer"
      aria-label="Interactive Robot Face Explorer"
      className="my-8 rounded-2xl border border-teal-200/80 bg-gradient-to-br from-teal-50/50 via-white to-slate-50/70 p-4 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-teal-800">
            Interactive Face Explorer
          </div>
          <h3 className="m-0 mt-0.5 text-base font-bold text-slate-900">
            Select any of the 17 robot face conditions to highlight across all figures
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <label className="inline-flex items-center gap-1.5 text-slate-600">
            <span>Compare with:</span>
            <select
              aria-label="Compare with second face condition"
              value={compareFaceId ?? ""}
              onChange={(e) =>
                setCompareFaceId(
                  (e.target.value || null) as BaseConditionId | null,
                )
              }
              className="cursor-pointer rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-800"
            >
              <option value="">None (single view)</option>
              {FACE_CONDITIONS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label} ({f.shortCode})
                </option>
              ))}
            </select>
          </label>
          {selectedFaceId && (
            <button
              type="button"
              onClick={() => {
                setSelectedFaceId(null);
                setCompareFaceId(null);
              }}
              className="cursor-pointer rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            >
              Clear selection
            </button>
          )}
        </div>
      </div>

      {PAPER_DATASET.meta.isPlaceholderData && (
        <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50/80 px-3 py-2 text-xs text-amber-900">
          <strong>Preview dataset active:</strong> Values are visually approximated from Figures 4–7 so all interactions can be vetted now. Drop your Python-exported JSON into{" "}
          <code className="font-mono text-[11px]">src/data/studyResults.ts</code>{" "}
          to switch to final study numbers.
        </div>
      )}

      {/* 17-face visual selector grid */}
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-9">
        {FACE_CONDITIONS.map((face) => {
          const isSelected = selectedFaceId === face.id;
          const isCompare = compareFaceId === face.id;
          return (
            <button
              key={face.id}
              type="button"
              onClick={() =>
                setSelectedFaceId(isSelected ? null : face.id)
              }
              onMouseEnter={() => setHoveredFaceId(face.id)}
              onMouseLeave={() => setHoveredFaceId(null)}
              aria-pressed={isSelected}
              className={`flex cursor-pointer flex-col items-center gap-1 rounded-xl border p-2 text-center transition-all ${
                isSelected
                  ? "border-teal-600 bg-teal-50 ring-2 ring-teal-500/30"
                  : isCompare
                    ? "border-rose-400 bg-rose-50/60"
                    : "border-slate-200 bg-white hover:border-teal-300 hover:bg-slate-50"
              }`}
            >
              <RobotFaceIcon conditionId={face.id} className="h-9 w-12" />
              <span className="text-[11px] font-semibold leading-tight text-slate-800">
                {face.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected / comparison profile drawer */}
      {(selectedFaceId || compareFaceId) && (
        <div
          className={`mt-4 grid gap-4 ${
            selectedFaceId && compareFaceId ? "md:grid-cols-2" : "grid-cols-1"
          }`}
        >
          {selectedFaceId && (
            <FaceProfilePanel
              conditionId={selectedFaceId}
              badge={compareFaceId ? "Face A" : "Selected"}
            />
          )}
          {compareFaceId && (
            <FaceProfilePanel conditionId={compareFaceId} badge="Face B" />
          )}
        </div>
      )}
    </section>
  );
}
