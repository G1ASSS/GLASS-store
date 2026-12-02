"use client";

import { useState, useEffect, useSyncExternalStore } from "react";

interface CountdownTimerProps {
  targetDate: Date;
  className?: string;
}

interface TimeLeft {
  hours: number;
  minutes: number;
  seconds: number;
}

const DEFAULT_TIME: TimeLeft = { hours: 5, minutes: 59, seconds: 59 };
const emptySubscribe = () => () => {};

function getTimeLeft(target: Date): TimeLeft {
  const diff = Math.max(0, target.getTime() - Date.now());
  return {
    hours: Math.floor(diff / (1000 * 60 * 60)),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function CountdownTimer({ targetDate, className }: CountdownTimerProps) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [time, setTime] = useState<TimeLeft>(DEFAULT_TIME);

  useEffect(() => {
    const syncId = setTimeout(() => setTime(getTimeLeft(targetDate)), 0);
    const interval = setInterval(() => {
      setTime(getTimeLeft(targetDate));
    }, 1000);
    return () => {
      clearTimeout(syncId);
      clearInterval(interval);
    };
  }, [targetDate]);

  const displayed = mounted ? time : DEFAULT_TIME;
  const pad = (n: number) => n.toString().padStart(2, "0");

  return (
    <div className={className}>
      <div className="flex items-center gap-1">
        {[
          { value: pad(displayed.hours), label: "HRS" },
          { value: pad(displayed.minutes), label: "MIN" },
          { value: pad(displayed.seconds), label: "SEC" },
        ].map((unit, i) => (
          <div key={unit.label} className="flex items-center gap-1">
            {i > 0 && (
              <span className="text-xs font-black text-[#fa5238]">:</span>
            )}
            <div className="flex flex-col items-center rounded-md border border-white/10 bg-[#09090b] px-1.5 py-0.5 text-white shadow-sm">
              <span className="text-xs font-black tabular-nums leading-tight text-white sm:text-sm">
                {unit.value}
              </span>
              <span className="text-[7px] font-bold uppercase tracking-wider text-white/65">
                {unit.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
