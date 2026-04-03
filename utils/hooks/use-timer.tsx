"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { formatTimerDurations } from "../helper";

export const useTimer = (props: any) => {
  const { initialSeconds, format, onComplete, autoStart = false } = props;
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(autoStart);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const remainingSecondsRef = useRef<number>(initialSeconds);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const start = useCallback(() => {
    if (isRunning) return;

    remainingSecondsRef.current = seconds;
    startTimeRef.current = Date.now();
    setIsRunning(true);
  }, [isRunning, seconds]);

  const pause = useCallback(() => {
    setIsRunning(false);
    clearTimer();
  }, [clearTimer]);

  const reset = useCallback(() => {
    setIsRunning(false);
    clearTimer();
    setSeconds(initialSeconds);
    remainingSecondsRef.current = initialSeconds;
    startTimeRef.current = null;
  }, [initialSeconds, clearTimer]);

  const resume = useCallback(() => {
    if (isRunning) return;
    startTimeRef.current = Date.now();
    setIsRunning(true);
  }, [isRunning]);

  useEffect(() => {
    if (isRunning && seconds > 0) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev: any) => {
          const newSeconds = prev - 1;
          remainingSecondsRef.current = newSeconds;

          if (newSeconds <= 0) {
            setIsRunning(false);
            clearTimer();
            if (onComplete) {
              onComplete();
            }
            return 0;
          }

          return newSeconds;
        });
      }, 1000);
    } else {
      clearTimer();
    }

    return () => {
      clearTimer();
    };
  }, [isRunning, seconds, onComplete, clearTimer]);

  useEffect(() => {
    setSeconds(initialSeconds);
    remainingSecondsRef.current = initialSeconds;
  }, [initialSeconds]);

  const formattedTime = formatTimerDurations(seconds, format);

  return {
    formattedTime,
    seconds,
    isRunning,
    start,
    pause,
    reset,
    resume,
  };
};

export default useTimer;
