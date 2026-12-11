import { useState } from "react";
import {
  CHART_PALETTES,
  DivergingLikertChart,
  EffectIntervalChart,
  MatrixHeatmap,
  ScatterPlot,
} from "@peerbots/core/charts";
import { FigureCard } from "@peerbots/core/papers";
import { FACE_BY_ID, FACE_CONDITIONS, type BaseConditionId } from "../data/faces";
import { JOB_ROLES, SCALE_BY_ID, SCALES, type ScaleId } from "../data/scales";
import { PAPER_DATASET } from "../data/studyResults";
import { usePaperExplorer } from "../context/PaperExplorerContext";

function ScaleSwitcher({
  activeScale,
  onChange,
}: {
  activeScale: ScaleId;
  onChange: (scale: ScaleId) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label="Select rating scale"
      className="flex flex-wrap gap-1.5"
    >
      {SCALES.map((s) => {
        const active = s.id === activeScale;
        return (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(s.id)}
            className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
              active
                ? "bg-slate-900 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:border-teal-400 hover:text-slate-900"
            }`}
          >
            {s.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Figure 4: Synchronized Original vs. Replication Job Suitability Heatmaps.
 */
export function FigureJobSuitability() {
  const { selectedFaceId, hoveredFaceId, setSelectedFaceId } =
    usePaperExplorer();
  const [syncHover, setSyncHover] = useState<{
    rowId: string;
    colId: string;
  } | null>(null);

  const rows = FACE_CONDITIONS.map((f) => ({ id: f.id, label: f.label }));
  const cols = JOB_ROLES.map((r) => ({ id: r.id, label: r.label }));

  const origCells = PAPER_DATASET.jobs.map((j) => ({
    rowId: j.conditionId,
    colId: j.roleId,
    value: j.originalPct,
    marker: j.originalMarker,
  }));
  const repCells = PAPER_DATASET.jobs.map((j) => ({
    rowId: j.conditionId,
    colId: j.roleId,
    value: j.replicationPct,
    marker: j.replicationMarker,
  }));

  const activeRow = syncHover?.rowId ?? hoveredFaceId ?? null;

  return (
    <FigureCard
      id="fig-4"
      figureNumber="Figure 4"
      title="Job Suitability Frequency (Original vs. Replication)"
      caption="Hovering any cell synchronizes the crosshair across both studies so you can compare shifts in role suitability directly. Click any row label or cell to focus that face across all figures."
    >
      <div className="grid gap-4 xl:grid-cols-2">
        <MatrixHeatmap
          title="Original Study"
          subtitle={`N = ${PAPER_DATASET.meta.originalN}`}
          alt="Original study job suitability heatmap across 17 faces and 8 job roles"
          rows={rows}
          columns={cols}
          cells={origCells}
          domain={[0, 80]}
          primaryMarkerLabel="Top-suitability job"
          secondaryMarkerLabel="2nd place (near-tie)"
          activeRowId={activeRow}
          activeColId={syncHover?.colId ?? null}
          selectedRowId={selectedFaceId}
          onCellHover={setSyncHover}
          onRowSelect={(id) =>
            setSelectedFaceId(
              selectedFaceId === id ? null : (id as BaseConditionId),
            )
          }
        />
        <MatrixHeatmap
          title="Replication Study"
          subtitle={`N = ${PAPER_DATASET.meta.replicationN}`}
          alt="Replication study job suitability heatmap across 17 faces and 8 job roles"
          rows={rows}
          columns={cols}
          cells={repCells}
          domain={[0, 80]}
          primaryMarkerLabel="Top-suitability job"
          secondaryMarkerLabel="2nd place (near-tie)"
          activeRowId={activeRow}
          activeColId={syncHover?.colId ?? null}
          selectedRowId={selectedFaceId}
          onCellHover={setSyncHover}
          onRowSelect={(id) =>
            setSelectedFaceId(
              selectedFaceId === id ? null : (id as BaseConditionId),
            )
          }
        />
      </div>
    </FigureCard>
  );
}

/**
 * Figure 5: Baseline-Relative Effects (Mean Paired Deviation + 95% CI).
 */
export function FigureBaselineEffects() {
  const {
    activeScale,
    setActiveScale,
    selectedFaceId,
    hoveredFaceId,
    setHoveredFaceId,
    setSelectedFaceId,
  } = usePaperExplorer();

  const scaleMeta = SCALE_BY_ID[activeScale];
  const rows = FACE_CONDITIONS.filter((f) => f.id !== "baseline").map((f) => {
    const eff = PAPER_DATASET.effects.find(
      (e) => e.conditionId === f.id && e.scaleId === activeScale,
    );
    return {
      id: f.id,
      label: f.label,
      significantDiff: eff?.welchSignificant ?? false,
      diffNote: eff?.welchSignificant
        ? "Welch's t-test: cross-study Δ significant (p < .05)"
        : undefined,
      series: eff
        ? [
            {
              seriesId: "original",
              mean: eff.originalMeanDelta,
              ciLow: eff.originalCiLow,
              ciHigh: eff.originalCiHigh,
            },
            {
              seriesId: "replication",
              mean: eff.replicationMeanDelta,
              ciLow: eff.replicationCiLow,
              ciHigh: eff.replicationCiHigh,
            },
          ]
        : [],
    };
  });

  return (
    <FigureCard
      id="fig-5"
      figureNumber="Figure 5"
      title="Baseline-Relative Effects Across Rating Scales"
      controls={
        <ScaleSwitcher activeScale={activeScale} onChange={setActiveScale} />
      }
      caption="Dots show mean paired deviation from each study's baseline; horizontal whiskers show 95% confidence intervals. Highlighted rows indicate statistically significant differences between Original and Replication (Welch's t-test, p < .05)."
    >
      <EffectIntervalChart
        title={scaleMeta.label}
        subtitle={`(1) ${scaleMeta.leftAnchor} – (5) ${scaleMeta.rightAnchor}`}
        alt={`Baseline-relative 95% confidence interval chart for ${scaleMeta.label}`}
        domain={[-2.2, 2.2]}
        allowSignificantFilter
        significantDiffLabel="Welch's t-test: Δ significant (p < .05)"
        seriesMeta={[
          {
            id: "original",
            label: `Original (N = ${PAPER_DATASET.meta.originalN})`,
            color: CHART_PALETTES.comparison.primary,
          },
          {
            id: "replication",
            label: `Replication (N = ${PAPER_DATASET.meta.replicationN})`,
            color: CHART_PALETTES.comparison.secondary,
          },
        ]}
        data={rows}
        highlightedRowId={hoveredFaceId}
        selectedRowId={selectedFaceId}
        onRowHover={(id) => setHoveredFaceId(id as BaseConditionId | null)}
        onRowSelect={(id) =>
          setSelectedFaceId(
            selectedFaceId === id ? null : (id as BaseConditionId),
          )
        }
      />
    </FigureCard>
  );
}

/**
 * Figure 6: Cross-Study Agreement Scatter Plot (112 condition-scale pairs).
 */
export function FigureAgreementScatter() {
  const {
    selectedFaceId,
    hoveredFaceId,
    setHoveredFaceId,
    setSelectedFaceId,
  } = usePaperExplorer();

  const points = PAPER_DATASET.effects.map((e) => {
    const face = FACE_BY_ID[e.conditionId];
    return {
      id: `${e.conditionId}-${e.scaleId}`,
      x: e.originalMeanDelta,
      y: e.replicationMeanDelta,
      shortLabel: face.shortCode,
      label: face.label,
      groupId: e.scaleId,
      conditionId: e.conditionId,
    };
  });

  const groups = SCALES.map((s) => ({
    id: s.id,
    label: s.label,
    color: s.color,
  }));

  return (
    <FigureCard
      id="fig-6"
      figureNumber="Figure 6"
      title="Agreement in Baseline-Relative Effects Between Studies"
      caption={`Each dot represents one of ${PAPER_DATASET.meta.pairCount} condition–scale pairs (16 modified faces × 7 scales). Dashed diagonal marks perfect agreement (y = x). Click any scale in the legend to filter, or use Zoom Cluster to inspect the dense central region [-0.65, 0.65].`}
    >
      <ScatterPlot
        title="Original vs. Replication Deviation from Baseline"
        alt="Scatter plot of agreement in baseline-relative effects across 112 condition-scale pairs"
        xLabel="Original: deviation from baseline"
        yLabel="Replication: deviation from baseline"
        domain={[-2.0, 2.0]}
        zoomDomain={[-0.65, 0.65]}
        showIdentityLine
        correlationLabel={`Pearson's r = ${PAPER_DATASET.meta.pearsonR.toFixed(2)} (${PAPER_DATASET.meta.pairCount} pairs)`}
        groups={groups}
        data={points}
        highlightedConditionId={hoveredFaceId}
        selectedConditionId={selectedFaceId}
        onPointHover={(pt) =>
          setHoveredFaceId((pt?.conditionId as BaseConditionId) ?? null)
        }
        onPointSelect={(pt) => {
          if (pt.conditionId) {
            setSelectedFaceId(
              selectedFaceId === pt.conditionId
                ? null
                : (pt.conditionId as BaseConditionId),
            );
          }
        }}
      />
    </FigureCard>
  );
}

/**
 * Figure 7: Best-Practice Diverging Likert Rating Distributions.
 */
export function FigureLikertDistributions() {
  const {
    activeScale,
    setActiveScale,
    selectedFaceId,
    hoveredFaceId,
    setHoveredFaceId,
    setSelectedFaceId,
  } = usePaperExplorer();

  const scaleMeta = SCALE_BY_ID[activeScale];
  const rows = FACE_CONDITIONS.map((f) => {
    const rec = PAPER_DATASET.likert.find(
      (l) => l.conditionId === f.id && l.scaleId === activeScale,
    );
    return {
      id: f.id,
      label: f.label,
      series: [
        {
          seriesId: "original",
          seriesLabel: "Orig",
          counts: rec?.originalCounts ?? [0, 0, 0, 0, 0],
        },
        {
          seriesId: "replication",
          seriesLabel: "Rep",
          counts: rec?.replicationCounts ?? [0, 0, 0, 0, 0],
        },
      ],
    };
  });

  return (
    <FigureCard
      id="fig-7"
      figureNumber="Figure 7"
      title="Ordinal Likert Rating Distributions Across Face Conditions"
      controls={
        <ScaleSwitcher activeScale={activeScale} onChange={setActiveScale} />
      }
      caption={`Normalized to 100% by default so Original (N = ${PAPER_DATASET.meta.originalN}) and Replication (N = ${PAPER_DATASET.meta.replicationN}) compare directly without sample-size length distortion. Use the toolbar to inspect raw respondent counts, separate the Neutral (3) column, or sort conditions by % Positive or Net Score.`}
    >
      <DivergingLikertChart
        title={scaleMeta.label}
        subtitle={`1 = ${scaleMeta.leftAnchor} / 5 = ${scaleMeta.rightAnchor}`}
        alt={`Diverging stacked Likert bar chart for ${scaleMeta.label} comparing Original and Replication`}
        leftAnchor={scaleMeta.leftAnchor}
        rightAnchor={scaleMeta.rightAnchor}
        data={rows}
        highlightedRowId={hoveredFaceId}
        selectedRowId={selectedFaceId}
        onRowHover={(id) => setHoveredFaceId(id as BaseConditionId | null)}
        onRowSelect={(id) =>
          setSelectedFaceId(
            selectedFaceId === id ? null : (id as BaseConditionId),
          )
        }
        footer={`Original: N = ${PAPER_DATASET.meta.originalN} · Replication: N = ${PAPER_DATASET.meta.replicationN}`}
      />
    </FigureCard>
  );
}
