import { useEffect, useMemo, useState } from "react";
import type { AlgorithmState } from "../types/AlgorithmState";

export interface VisualizationPlayerResult<T = unknown> {
  currentIndex: number;
  total: number;
  state: AlgorithmState<T>;
  isPlaying: boolean;
  speed: number;
  play: () => void;
  pause: () => void;
  next: () => void;
  previous: () => void;
  reset: () => void;
  setSpeed: (value: number) => void;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export const useVisualizationPlayer = <T = unknown>(
  states: AlgorithmState<T>[],
  initialSpeed = 600
): VisualizationPlayerResult<T> => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeedState] = useState(initialSpeed);

  const total = states.length;
  const state = useMemo(
    () => states[currentIndex] || states[0],
    [currentIndex, states]
  );

  useEffect(() => {
    if (!isPlaying || total === 0) {
      return;
    }

    const timer = window.setTimeout(() => {
      setCurrentIndex((index) => {
        if (index >= total - 1) {
          setIsPlaying(false);
          return index;
        }
        return index + 1;
      });
    }, speed);

    return () => window.clearTimeout(timer);
  }, [isPlaying, speed, total]);

  const play = () => {
    if (total > 0) {
      setIsPlaying(true);
    }
  };

  const pause = () => setIsPlaying(false);

  const next = () =>
    setCurrentIndex((index) => Math.min(index + 1, total - 1));

  const previous = () => setCurrentIndex((index) => Math.max(index - 1, 0));

  const reset = () => {
    setIsPlaying(false);
    setCurrentIndex(0);
  };

  const setSpeed = (value: number) => {
    setSpeedState(clamp(value, 100, 2000));
  };

  return {
    currentIndex,
    total,
    state,
    isPlaying,
    speed,
    play,
    pause,
    next,
    previous,
    reset,
    setSpeed,
  };
};
