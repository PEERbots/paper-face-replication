import { createContext, useContext, useState, type ReactNode } from "react";
import type { BaseConditionId } from "../data/faces";
import type { ScaleId } from "../data/scales";

interface PaperExplorerContextValue {
  selectedFaceId: BaseConditionId | null;
  compareFaceId: BaseConditionId | null;
  hoveredFaceId: BaseConditionId | null;
  activeScale: ScaleId;
  setSelectedFaceId: (id: BaseConditionId | null) => void;
  setCompareFaceId: (id: BaseConditionId | null) => void;
  setHoveredFaceId: (id: BaseConditionId | null) => void;
  setActiveScale: (scale: ScaleId) => void;
}

const PaperExplorerContext = createContext<PaperExplorerContextValue | null>(
  null,
);

export function PaperExplorerProvider({ children }: { children: ReactNode }) {
  const [selectedFaceId, setSelectedFaceId] =
    useState<BaseConditionId | null>("no_mouth");
  const [compareFaceId, setCompareFaceId] =
    useState<BaseConditionId | null>(null);
  const [hoveredFaceId, setHoveredFaceId] =
    useState<BaseConditionId | null>(null);
  const [activeScale, setActiveScale] = useState<ScaleId>("friendliness");

  return (
    <PaperExplorerContext.Provider
      value={{
        selectedFaceId,
        compareFaceId,
        hoveredFaceId,
        activeScale,
        setSelectedFaceId,
        setCompareFaceId,
        setHoveredFaceId,
        setActiveScale,
      }}
    >
      {children}
    </PaperExplorerContext.Provider>
  );
}

export function usePaperExplorer(): PaperExplorerContextValue {
  const ctx = useContext(PaperExplorerContext);
  if (!ctx) {
    throw new Error(
      "usePaperExplorer must be used within PaperExplorerProvider",
    );
  }
  return ctx;
}
