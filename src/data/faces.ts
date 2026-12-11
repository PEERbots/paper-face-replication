/**
 * Canonical 17 robot face conditions aligned 1:1 with
 * `exp-vizij-design-guidelines/src/config/conditionConfig.ts`.
 */
export type BaseConditionId =
  | "baseline"
  | "no_mouth"
  | "no_pupils"
  | "small_eyes"
  | "close_eyes"
  | "raised_eyes"
  | "far_eyes"
  | "eyelids"
  | "oval_eyes"
  | "blue_eyes"
  | "white_face"
  | "hair"
  | "ears"
  | "nose"
  | "cheeks"
  | "iris"
  | "eyebrows";

export interface FaceConditionMeta {
  id: BaseConditionId;
  shortCode: string;
  label: string;
  category: "baseline" | "removal" | "eyes" | "color" | "addition";
  description: string;
  canvasBgColor: "dark" | "white";
}

export const FACE_CONDITIONS: FaceConditionMeta[] = [
  {
    id: "baseline",
    shortCode: "BL",
    label: "Baseline",
    category: "baseline",
    description: "Default dark-screen robot face with round eyes, pupils, and curved mouth.",
    canvasBgColor: "dark",
  },
  {
    id: "no_mouth",
    shortCode: "NM",
    label: "No mouth",
    category: "removal",
    description: "Baseline face with the mouth completely removed.",
    canvasBgColor: "dark",
  },
  {
    id: "no_pupils",
    shortCode: "NP",
    label: "No pupils",
    category: "removal",
    description: "Baseline face with dark pupils removed, leaving blank sclerae.",
    canvasBgColor: "dark",
  },
  {
    id: "small_eyes",
    shortCode: "SE",
    label: "Small eyes",
    category: "eyes",
    description: "Eyes scaled down to 50% of baseline size.",
    canvasBgColor: "dark",
  },
  {
    id: "close_eyes",
    shortCode: "CE",
    label: "Close eyes",
    category: "eyes",
    description: "Eyes shifted closer together horizontally.",
    canvasBgColor: "dark",
  },
  {
    id: "raised_eyes",
    shortCode: "RE",
    label: "Raised eyes",
    category: "eyes",
    description: "Eyes shifted upward on the face plane.",
    canvasBgColor: "dark",
  },
  {
    id: "far_eyes",
    shortCode: "FE",
    label: "Far eyes",
    category: "eyes",
    description: "Eyes spaced further apart horizontally.",
    canvasBgColor: "dark",
  },
  {
    id: "eyelids",
    shortCode: "EL",
    label: "Eyelids",
    category: "eyes",
    description: "Upper eyelids lowered to a half-closed resting pose.",
    canvasBgColor: "dark",
  },
  {
    id: "oval_eyes",
    shortCode: "OE",
    label: "Oval eyes",
    category: "eyes",
    description: "Eyes stretched vertically into tall ovals.",
    canvasBgColor: "dark",
  },
  {
    id: "blue_eyes",
    shortCode: "BE",
    label: "Blue eyes",
    category: "color",
    description: "Eye sclerae tinted bright blue instead of white.",
    canvasBgColor: "dark",
  },
  {
    id: "white_face",
    shortCode: "WF",
    label: "White face",
    category: "color",
    description: "Screen background inverted to white with dark features.",
    canvasBgColor: "white",
  },
  {
    id: "hair",
    shortCode: "HR",
    label: "Hair",
    category: "addition",
    description: "Stylized hair fringe added across the top of the screen.",
    canvasBgColor: "dark",
  },
  {
    id: "ears",
    shortCode: "ER",
    label: "Ears",
    category: "addition",
    description: "Stylized side ears added to the left and right edges.",
    canvasBgColor: "dark",
  },
  {
    id: "nose",
    shortCode: "NS",
    label: "Nose",
    category: "addition",
    description: "Central nose element added between eyes and mouth.",
    canvasBgColor: "dark",
  },
  {
    id: "cheeks",
    shortCode: "CH",
    label: "Cheeks",
    category: "addition",
    description: "Rosy blush circles added below each eye.",
    canvasBgColor: "dark",
  },
  {
    id: "iris",
    shortCode: "IR",
    label: "Iris",
    category: "addition",
    description: "Colored blue iris rings added around each pupil.",
    canvasBgColor: "dark",
  },
  {
    id: "eyebrows",
    shortCode: "EB",
    label: "Eyebrows",
    category: "addition",
    description: "Expressive eyebrows added above the eyes.",
    canvasBgColor: "dark",
  },
];

export const FACE_BY_ID: Record<BaseConditionId, FaceConditionMeta> =
  Object.fromEntries(FACE_CONDITIONS.map((f) => [f.id, f])) as Record<
    BaseConditionId,
    FaceConditionMeta
  >;
