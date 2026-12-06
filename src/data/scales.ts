/**
 * Canonical 7 Likert perception scales aligned 1:1 with
 * `exp-vizij-design-guidelines/src/config/surveyConfig.ts` (`LIKERT_QUESTIONS`).
 */
export type ScaleId =
  | "friendliness"
  | "trustworthiness"
  | "gender_impression"
  | "intelligence"
  | "human_likeness"
  | "age_impression"
  | "overall_likeability";

export interface ScaleMeta {
  id: ScaleId;
  label: string;
  leftAnchor: string;
  rightAnchor: string;
  color: string;
}

export const SCALES: ScaleMeta[] = [
  {
    id: "friendliness",
    label: "Friendliness",
    leftAnchor: "Unfriendly",
    rightAnchor: "Friendly",
    color: "#2563eb",
  },
  {
    id: "trustworthiness",
    label: "Trustworthiness",
    leftAnchor: "Untrustworthy",
    rightAnchor: "Trustworthy",
    color: "#d95f02",
  },
  {
    id: "gender_impression",
    label: "Gender",
    leftAnchor: "Masculine",
    rightAnchor: "Feminine",
    color: "#0f766e",
  },
  {
    id: "intelligence",
    label: "Intelligence",
    leftAnchor: "Unintelligent",
    rightAnchor: "Intelligent",
    color: "#dc2626",
  },
  {
    id: "human_likeness",
    label: "Human-likeness",
    leftAnchor: "Machinelike",
    rightAnchor: "Humanlike",
    color: "#7c3aed",
  },
  {
    id: "age_impression",
    label: "Age",
    leftAnchor: "Childlike",
    rightAnchor: "Mature",
    color: "#b45309",
  },
  {
    id: "overall_likeability",
    label: "Likability",
    leftAnchor: "Dislike",
    rightAnchor: "Like",
    color: "#0891b2",
  },
];

export const SCALE_BY_ID: Record<ScaleId, ScaleMeta> = Object.fromEntries(
  SCALES.map((s) => [s.id, s]),
) as Record<ScaleId, ScaleMeta>;

/**
 * Canonical 8 job suitability roles aligned 1:1 with
 * `exp-vizij-design-guidelines/analysis/build_report.py` (`JOB_ROLES`).
 */
export type JobRoleId =
  | "security"
  | "service"
  | "research"
  | "industrial"
  | "home"
  | "healthcare"
  | "entertainment"
  | "education";

export interface JobRoleMeta {
  id: JobRoleId;
  label: string;
}

export const JOB_ROLES: JobRoleMeta[] = [
  { id: "security", label: "Security" },
  { id: "service", label: "Service" },
  { id: "research", label: "Research" },
  { id: "industrial", label: "Industrial" },
  { id: "home", label: "Home" },
  { id: "healthcare", label: "Health" },
  { id: "entertainment", label: "Entertainment" },
  { id: "education", label: "Education" },
];
