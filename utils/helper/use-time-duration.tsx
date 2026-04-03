"use client";
import { useState, useEffect } from "react";

export const useTimeDuration = (panicStartedAt: any, panicEndedAt: any) => {
  const [duration, setDuration] = useState<number | null>(null);
  const [hasFormattedData, setHasFormattedData] = useState<boolean>(false);

  useEffect(() => {
    if (panicStartedAt && panicEndedAt) {
      const start = new Date(panicStartedAt);
      const end = new Date(panicEndedAt);

      if (isNaN(start.getTime()) || isNaN(end.getTime())) {
        setHasFormattedData(false);
        return;
      }

      const durationInMs = end.getTime() - start.getTime();
      setDuration(durationInMs / 1000);
      setHasFormattedData(true);
    } else {
      setHasFormattedData(false);
    }
  }, [panicStartedAt, panicEndedAt]);

  const formatDuration = (seconds: number | null) => {
    if (seconds === null) return "00:00:00";

    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    return [
      hours.toString().padStart(2, "0"),
      minutes.toString().padStart(2, "0"),
      secs.toString().padStart(2, "0"),
    ].join(":");
  };

  return {
    formatted: formatDuration(duration),
    hasFormattedData,
  };
};
