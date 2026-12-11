import type { BaseConditionId } from "../data/faces";

export interface RobotFaceIconProps {
  conditionId: BaseConditionId;
  className?: string;
}

/**
 * Crisp vector icon for each of the 17 robot face conditions,
 * matching the visual features defined in `conditionConfig.ts`.
 */
export function RobotFaceIcon({ conditionId, className = "h-10 w-14" }: RobotFaceIconProps) {
  const isWhite = conditionId === "white_face";
  const bg = isWhite ? "#f8fafc" : "#0f172a";
  const stroke = isWhite ? "#cbd5e1" : "#334155";
  const feature = isWhite ? "#0f172a" : "#f8fafc";
  const eyeFill = conditionId === "blue_eyes" ? "#38bdf8" : isWhite ? "#ffffff" : "#f8fafc";
  const eyeStroke = isWhite ? "#0f172a" : "none";

  const eyeR = conditionId === "small_eyes" ? 3.2 : 5.2;
  const eyeRy = conditionId === "oval_eyes" ? 7.4 : eyeR;
  const eyeY = conditionId === "raised_eyes" ? 15 : 19;
  const leftX =
    conditionId === "close_eyes" ? 23 : conditionId === "far_eyes" ? 16 : 20;
  const rightX = 56 - leftX;

  const showMouth = conditionId !== "no_mouth";
  const showPupils = conditionId !== "no_pupils";

  return (
    <svg
      viewBox="0 0 56 40"
      className={className}
      aria-hidden="true"
    >
      {/* Ears */}
      {conditionId === "ears" && (
        <>
          <rect x={1} y={13} width={4} height={14} rx={2} fill="#64748b" />
          <rect x={51} y={13} width={4} height={14} rx={2} fill="#64748b" />
        </>
      )}

      {/* Screen bezel */}
      <rect
        x={4}
        y={3}
        width={48}
        height={34}
        rx={9}
        fill={bg}
        stroke={stroke}
        strokeWidth={1.5}
      />

      {/* Hair */}
      {conditionId === "hair" && (
        <path
          d="M 10 10 Q 18 3 28 7 Q 38 3 46 10 L 46 6 Q 38 1 28 3 Q 18 1 10 6 Z"
          fill="#64748b"
        />
      )}

      {/* Eyebrows */}
      {conditionId === "eyebrows" && (
        <>
          <line
            x1={leftX - 5}
            x2={leftX + 5}
            y1={eyeY - 8.5}
            y2={eyeY - 8.5}
            stroke={feature}
            strokeWidth={2}
            strokeLinecap="round"
          />
          <line
            x1={rightX - 5}
            x2={rightX + 5}
            y1={eyeY - 8.5}
            y2={eyeY - 8.5}
            stroke={feature}
            strokeWidth={2}
            strokeLinecap="round"
          />
        </>
      )}

      {/* Eyes */}
      <ellipse
        cx={leftX}
        cy={eyeY}
        rx={eyeR}
        ry={eyeRy}
        fill={eyeFill}
        stroke={eyeStroke}
        strokeWidth={isWhite ? 1.2 : 0}
      />
      <ellipse
        cx={rightX}
        cy={eyeY}
        rx={eyeR}
        ry={eyeRy}
        fill={eyeFill}
        stroke={eyeStroke}
        strokeWidth={isWhite ? 1.2 : 0}
      />

      {/* Iris */}
      {conditionId === "iris" && (
        <>
          <circle cx={leftX} cy={eyeY} r={3.5} fill="#38bdf8" />
          <circle cx={rightX} cy={eyeY} r={3.5} fill="#38bdf8" />
        </>
      )}

      {/* Pupils */}
      {showPupils && (
        <>
          <circle cx={leftX} cy={eyeY} r={conditionId === "small_eyes" ? 1.5 : 2.2} fill="#0f172a" />
          <circle cx={rightX} cy={eyeY} r={conditionId === "small_eyes" ? 1.5 : 2.2} fill="#0f172a" />
        </>
      )}

      {/* Eyelids */}
      {conditionId === "eyelids" && (
        <>
          <rect x={leftX - 6} y={eyeY - 6} width={12} height={6} fill={bg} />
          <line
            x1={leftX - 5.5}
            x2={leftX + 5.5}
            y1={eyeY}
            y2={eyeY}
            stroke={feature}
            strokeWidth={1.2}
          />
          <rect x={rightX - 6} y={eyeY - 6} width={12} height={6} fill={bg} />
          <line
            x1={rightX - 5.5}
            x2={rightX + 5.5}
            y1={eyeY}
            y2={eyeY}
            stroke={feature}
            strokeWidth={1.2}
          />
        </>
      )}

      {/* Cheeks */}
      {conditionId === "cheeks" && (
        <>
          <circle cx={leftX - 3} cy={26.5} r={3} fill="#f472b6" fillOpacity={0.75} />
          <circle cx={rightX + 3} cy={26.5} r={3} fill="#f472b6" fillOpacity={0.75} />
        </>
      )}

      {/* Nose */}
      {conditionId === "nose" && (
        <circle cx={28} cy={23.5} r={1.8} fill="#94a3b8" />
      )}

      {/* Mouth */}
      {showMouth && (
        <path
          d="M 21 28 Q 28 33 35 28"
          fill="none"
          stroke={feature}
          strokeWidth={2}
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
