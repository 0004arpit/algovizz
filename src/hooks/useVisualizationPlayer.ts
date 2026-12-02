import { useEffect, useMemo, useState, useRef } from "react";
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
  jumpToStep: (index: number) => void;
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
  
  // Reset currentIndex if total changes to prevent out of bounds
  useEffect(() => {
    setCurrentIndex(prev => Math.min(prev, Math.max(0, total - 1)));
  }, [total]);

  const state = useMemo(
    () => states[clamp(currentIndex, 0, total - 1)] || states[0],
    [currentIndex, states, total]
  );

  useEffect(() => {
    let interval: number;

    if (isPlaying && total > 0) {
      interval = window.setInterval(() => {
        setCurrentIndex((index) => {
          if (index >= total - 1) {
            setIsPlaying(false);
            return index;
          }
          return index + 1;
        });
      }, speed);
    }

    return () => {
      if (interval) {
        window.clearInterval(interval);
      }
    };
  }, [isPlaying, speed, total]);

  const play = () => {
    if (total > 0 && currentIndex < total - 1) {
      setIsPlaying(true);
    } else if (currentIndex >= total - 1) {
      // If finished, restart and play
      setCurrentIndex(0);
      setIsPlaying(true);
    }
  };

  const pause = () => setIsPlaying(false);

  const next = () => {
    setIsPlaying(false);
    setCurrentIndex((index) => Math.min(index + 1, total - 1));
  };

  const previous = () => {
    setIsPlaying(false);
    setCurrentIndex((index) => Math.max(index - 1, 0));
  };

  const reset = () => {
    setIsPlaying(false);
    setCurrentIndex(0);
  };

  const jumpToStep = (index: number) => {
    const validIndex = clamp(index, 0, total - 1);
    setCurrentIndex(validIndex);
  };

  const setSpeed = (value: number) => {
    setSpeedState(clamp(value, 300, 3600));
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
    jumpToStep,
    setSpeed,
  };
};
