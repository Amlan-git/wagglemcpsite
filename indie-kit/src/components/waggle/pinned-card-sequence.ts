"use client";

import { useCallback, useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";

export const PINNED_CARD_SCROLL_VH = 55;

export function getPinnedStageIndex(progress: number, stageCount: number) {
  if (stageCount <= 1) return 0;

  const clampedProgress = Math.min(Math.max(progress, 0), 1);
  return Math.min(
    Math.floor(clampedProgress * stageCount),
    stageCount - 1
  );
}

export function getPinnedStageProgress(
  stageIndex: number,
  stageCount: number
) {
  if (stageCount <= 0) return 0;

  const clampedIndex = Math.min(Math.max(stageIndex, 0), stageCount - 1);
  return (clampedIndex + 0.5) / stageCount;
}

export function getPinnedSequenceHeight(stageCount: number) {
  const safeStageCount = Math.max(stageCount, 0);
  return `${100 + safeStageCount * PINNED_CARD_SCROLL_VH}svh`;
}

export function usePinnedCardSequence(stageCount: number) {
  const containerRef = useRef<HTMLDivElement>(null);
  const previousProgress = useRef(0);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextIndex = getPinnedStageIndex(latest, stageCount);
    const nextDirection = latest >= previousProgress.current ? 1 : -1;

    previousProgress.current = latest;
    if (activeIndexRef.current !== nextIndex) {
      setDirection(nextDirection);
      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);
    }
  });

  const selectStage = useCallback(
    (stageIndex: number) => {
      const container = containerRef.current;
      if (!container || stageCount <= 0) return;

      const clampedIndex = Math.min(
        Math.max(stageIndex, 0),
        stageCount - 1
      );
      const sectionTop =
        window.scrollY + container.getBoundingClientRect().top;
      const scrollDistance = Math.max(
        container.offsetHeight - window.innerHeight,
        0
      );

      setDirection(clampedIndex >= activeIndexRef.current ? 1 : -1);
      activeIndexRef.current = clampedIndex;
      setActiveIndex(clampedIndex);
      window.scrollTo({
        top:
          sectionTop +
          getPinnedStageProgress(clampedIndex, stageCount) * scrollDistance,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    },
    [stageCount]
  );

  return {
    activeIndex,
    containerRef,
    direction,
    selectStage,
  };
}
