import type { BaseConditionId } from "./faces";
import type { JobRoleId, ScaleId } from "./scales";
import { FACE_CONDITIONS } from "./faces";
import { JOB_ROLES, SCALES } from "./scales";

export type StudyId = "original" | "replication";

export interface StudyMeta {
  isPlaceholderData: boolean;
  originalN: number;
  replicationN: number;
  pearsonR: number;
  pairCount: number;
}

export interface BaselineEffectRecord {
  conditionId: BaseConditionId;
  scaleId: ScaleId;
  originalMeanDelta: number;
  originalCiLow: number;
  originalCiHigh: number;
  replicationMeanDelta: number;
  replicationCiLow: number;
  replicationCiHigh: number;
  welchSignificant: boolean;
}

export interface LikertDistributionRecord {
  conditionId: BaseConditionId;
  scaleId: ScaleId;
  /** 5-point response counts `[n1, n2, n3, n4, n5]` for Original (N=50). */
  originalCounts: [number, number, number, number, number];
  /** 5-point response counts `[n1, n2, n3, n4, n5]` for Replication (N=68). */
  replicationCounts: [number, number, number, number, number];
}

export interface JobSuitabilityRecord {
  conditionId: BaseConditionId;
  roleId: JobRoleId;
  originalPct: number;
  replicationPct: number;
  originalMarker?: "primary" | "secondary";
  replicationMarker?: "primary" | "secondary";
}

export interface PaperDataset {
  meta: StudyMeta;
  effects: BaselineEffectRecord[];
  likert: LikertDistributionRecord[];
  jobs: JobSuitabilityRecord[];
}

// ---------------------------------------------------------------------------
// PLACEHOLDER DATASET (approximated visually from paper Figures 4–7).
// Replace with Python-exported JSON matching `PaperDataset` once ready.
// ---------------------------------------------------------------------------

const BASELINE_MEANS: Record<ScaleId, { orig: number; rep: number }> = {
  friendliness: { orig: 4.1, rep: 4.05 },
  trustworthiness: { orig: 3.85, rep: 3.8 },
  gender_impression: { orig: 2.95, rep: 2.95 },
  intelligence: { orig: 3.65, rep: 3.65 },
  human_likeness: { orig: 3.05, rep: 2.35 },
  age_impression: { orig: 2.75, rep: 2.8 },
  overall_likeability: { orig: 3.9, rep: 3.75 },
};

const EFFECT_DELTAS: Record<
  ScaleId,
  Partial<Record<BaseConditionId, [number, number, boolean?]>>
> = {
  friendliness: {
    no_mouth: [-1.7, -1.8, false],
    no_pupils: [-1.45, -1.5, false],
    small_eyes: [-0.35, -1.0, true],
    close_eyes: [0.0, -0.05, false],
    raised_eyes: [-0.25, -0.5, false],
    far_eyes: [0.1, -0.3, true],
    eyelids: [-1.45, -1.15, false],
    oval_eyes: [0.15, -0.05, false],
    blue_eyes: [-0.2, -0.45, true],
    white_face: [-0.35, -0.75, false],
    hair: [0.2, -0.1, false],
    ears: [0.15, -0.25, true],
    nose: [0.25, 0.0, false],
    cheeks: [0.2, 0.25, false],
    iris: [0.2, 0.0, false],
    eyebrows: [0.05, 0.0, false],
  },
  trustworthiness: {
    no_mouth: [-1.45, -1.4, false],
    no_pupils: [-1.2, -1.25, false],
    small_eyes: [-0.65, -0.7, false],
    close_eyes: [-0.6, -0.4, false],
    raised_eyes: [-0.3, -0.45, false],
    far_eyes: [-0.3, -0.3, false],
    eyelids: [-1.5, -1.0, true],
    oval_eyes: [-0.4, -0.5, false],
    blue_eyes: [-0.45, -0.35, false],
    white_face: [-0.55, -0.55, false],
    hair: [-0.45, -0.45, false],
    ears: [-0.45, -0.4, false],
    nose: [-0.1, -0.15, false],
    cheeks: [-0.45, 0.05, true],
    iris: [-0.1, -0.1, false],
    eyebrows: [-0.15, 0.0, false],
  },
  gender_impression: {
    no_mouth: [-0.3, -0.4, false],
    no_pupils: [-0.1, -0.45, true],
    small_eyes: [-0.05, -0.4, true],
    close_eyes: [0.0, -0.25, false],
    raised_eyes: [0.05, -0.15, false],
    far_eyes: [0.15, -0.15, false],
    eyelids: [-0.65, -0.5, false],
    oval_eyes: [0.0, -0.2, false],
    blue_eyes: [-0.05, -0.1, false],
    white_face: [0.4, 0.1, false],
    hair: [-0.65, -1.0, false],
    ears: [-0.2, -0.4, false],
    nose: [0.05, 0.05, false],
    cheeks: [1.45, 1.4, false],
    iris: [0.25, 0.2, false],
    eyebrows: [-0.45, -0.4, false],
  },
  intelligence: {
    no_mouth: [-0.85, -0.6, false],
    no_pupils: [-0.4, -0.5, false],
    small_eyes: [-0.35, -0.25, false],
    close_eyes: [-0.9, -0.55, false],
    raised_eyes: [-0.1, -0.35, false],
    far_eyes: [-0.4, -0.4, false],
    eyelids: [-0.05, -0.25, false],
    oval_eyes: [-0.4, -0.35, false],
    blue_eyes: [-0.1, 0.05, false],
    white_face: [-0.15, -0.1, false],
    hair: [-0.4, -0.25, false],
    ears: [-0.35, -0.25, false],
    nose: [-0.15, -0.1, false],
    cheeks: [-0.5, 0.0, true],
    iris: [0.1, 0.25, false],
    eyebrows: [0.35, 0.25, false],
  },
  human_likeness: {
    no_mouth: [-1.25, -0.8, false],
    no_pupils: [-1.1, -0.8, false],
    small_eyes: [-0.15, -0.15, false],
    close_eyes: [-0.05, -0.1, false],
    raised_eyes: [-0.1, -0.1, false],
    far_eyes: [-0.05, -0.05, false],
    eyelids: [0.15, -0.05, false],
    oval_eyes: [0.0, 0.05, false],
    blue_eyes: [-0.15, -0.2, false],
    white_face: [-0.4, 0.0, false],
    hair: [0.7, 0.35, false],
    ears: [0.55, 0.25, false],
    nose: [0.7, 0.1, true],
    cheeks: [0.35, 0.35, false],
    iris: [0.55, 0.35, false],
    eyebrows: [0.65, 0.35, false],
  },
  age_impression: {
    no_mouth: [0.35, 0.15, false],
    no_pupils: [-0.2, 0.5, true],
    small_eyes: [-0.15, 0.1, false],
    close_eyes: [-0.75, -0.45, false],
    raised_eyes: [0.05, 0.2, false],
    far_eyes: [-0.45, -0.2, false],
    eyelids: [0.4, 0.65, false],
    oval_eyes: [-0.6, -0.15, false],
    blue_eyes: [-0.15, 0.1, false],
    white_face: [-0.15, 0.1, false],
    hair: [-0.8, -0.35, true],
    ears: [-0.6, -0.3, false],
    nose: [-0.55, -0.4, false],
    cheeks: [-0.75, -0.35, false],
    iris: [-0.3, 0.15, false],
    eyebrows: [0.75, 0.55, false],
  },
  overall_likeability: {
    no_mouth: [-1.55, -1.45, false],
    no_pupils: [-1.35, -1.25, false],
    small_eyes: [-0.6, -0.95, false],
    close_eyes: [-0.45, -0.3, false],
    raised_eyes: [-0.25, -0.55, false],
    far_eyes: [-0.05, -0.35, false],
    eyelids: [-1.0, -0.95, false],
    oval_eyes: [-0.25, -0.3, false],
    blue_eyes: [-0.3, -0.55, false],
    white_face: [-0.85, -0.75, false],
    hair: [-0.15, -0.15, false],
    ears: [-0.55, -0.55, false],
    nose: [0.1, -0.05, false],
    cheeks: [-0.75, 0.15, true],
    iris: [0.25, -0.1, false],
    eyebrows: [0.05, 0.05, false],
  },
};

function syntheticLikertCounts(
  mean: number,
  n: number,
): [number, number, number, number, number] {
  const clamped = Math.max(1.2, Math.min(4.8, mean));
  const weights = [1, 2, 3, 4, 5].map((rating) =>
    Math.exp(-Math.pow(rating - clamped, 2) / 1.85),
  );
  const wSum = weights.reduce((a, b) => a + b, 0);
  const raw = weights.map((w) => Math.round((w / wSum) * n));
  const diff = n - raw.reduce((a, b) => a + b, 0);
  const peakIdx = Math.max(0, Math.min(4, Math.round(clamped) - 1));
  raw[peakIdx] = Math.max(0, raw[peakIdx] + diff);
  return raw as [number, number, number, number, number];
}

const JOB_PROFILES: Record<
  BaseConditionId,
  { origTop: JobRoleId; origSecond?: JobRoleId; repTop: JobRoleId; repSecond?: JobRoleId }
> = {
  baseline: { origTop: "education", origSecond: "entertainment", repTop: "home" },
  no_mouth: { origTop: "security", repTop: "security" },
  no_pupils: { origTop: "research", origSecond: "industrial", repTop: "security" },
  small_eyes: { origTop: "home", repTop: "home", repSecond: "research" },
  close_eyes: { origTop: "entertainment", repTop: "education", repSecond: "entertainment" },
  raised_eyes: { origTop: "education", origSecond: "entertainment", repTop: "education", repSecond: "entertainment" },
  far_eyes: { origTop: "entertainment", repTop: "education", repSecond: "home" },
  eyelids: { origTop: "security", repTop: "entertainment", repSecond: "home" },
  oval_eyes: { origTop: "entertainment", origSecond: "education", repTop: "entertainment", repSecond: "home" },
  blue_eyes: { origTop: "entertainment", repTop: "education" },
  white_face: { origTop: "service", origSecond: "entertainment", repTop: "education", repSecond: "entertainment" },
  hair: { origTop: "entertainment", repTop: "education" },
  ears: { origTop: "entertainment", origSecond: "education", repTop: "education", repSecond: "entertainment" },
  nose: { origTop: "entertainment", repTop: "education" },
  cheeks: { origTop: "entertainment", repTop: "entertainment" },
  iris: { origTop: "entertainment", repTop: "education", repSecond: "home" },
  eyebrows: { origTop: "service", origSecond: "education", repTop: "home" },
};

function buildPlaceholderDataset(): PaperDataset {
  const effects: BaselineEffectRecord[] = [];
  const likert: LikertDistributionRecord[] = [];
  const jobs: JobSuitabilityRecord[] = [];

  for (const scale of SCALES) {
    const base = BASELINE_MEANS[scale.id];
    for (const face of FACE_CONDITIONS) {
      if (face.id === "baseline") {
        likert.push({
          conditionId: "baseline",
          scaleId: scale.id,
          originalCounts: syntheticLikertCounts(base.orig, 50),
          replicationCounts: syntheticLikertCounts(base.rep, 68),
        });
        continue;
      }

      const [origD, repD, sig = false] = EFFECT_DELTAS[scale.id][face.id] ?? [
        0,
        0,
        false,
      ];
      effects.push({
        conditionId: face.id,
        scaleId: scale.id,
        originalMeanDelta: origD,
        originalCiLow: Number((origD - 0.34).toFixed(2)),
        originalCiHigh: Number((origD + 0.34).toFixed(2)),
        replicationMeanDelta: repD,
        replicationCiLow: Number((repD - 0.29).toFixed(2)),
        replicationCiHigh: Number((repD + 0.29).toFixed(2)),
        welchSignificant: sig,
      });

      likert.push({
        conditionId: face.id,
        scaleId: scale.id,
        originalCounts: syntheticLikertCounts(base.orig + origD, 50),
        replicationCounts: syntheticLikertCounts(base.rep + repD, 68),
      });
    }
  }

  for (const face of FACE_CONDITIONS) {
    const prof = JOB_PROFILES[face.id];
    for (const role of JOB_ROLES) {
      const isNegative =
        face.id === "no_mouth" || face.id === "no_pupils" || face.id === "eyelids";
      const baseShare =
        role.id === "education" || role.id === "entertainment" || role.id === "home"
          ? isNegative
            ? 24
            : 58
          : role.id === "service"
            ? 38
            : role.id === "security"
              ? isNegative
                ? 54
                : 14
              : 22;

      const origPct =
        role.id === prof.origTop
          ? 74
          : role.id === prof.origSecond
            ? 70
            : baseShare;
      const repPct =
        role.id === prof.repTop
          ? 76
          : role.id === prof.repSecond
            ? 72
            : Math.max(8, baseShare + (role.id === "home" ? 8 : -2));

      jobs.push({
        conditionId: face.id,
        roleId: role.id,
        originalPct: origPct,
        replicationPct: repPct,
        originalMarker:
          role.id === prof.origTop
            ? "primary"
            : role.id === prof.origSecond
              ? "secondary"
              : undefined,
        replicationMarker:
          role.id === prof.repTop
            ? "primary"
            : role.id === prof.repSecond
              ? "secondary"
              : undefined,
      });
    }
  }

  return {
    meta: {
      isPlaceholderData: true,
      originalN: 50,
      replicationN: 68,
      pearsonR: 0.84,
      pairCount: 112,
    },
    effects,
    likert,
    jobs,
  };
}

export const PAPER_DATASET: PaperDataset = buildPlaceholderDataset();
