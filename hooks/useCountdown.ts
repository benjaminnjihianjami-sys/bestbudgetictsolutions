"use client";

import { useEffect, useMemo, useState } from "react";

function getRemaining(targetDate: string | Date | number) {
  const distance = Math.max(new Date(targetDate).getTime() - Date.now(), 0);
  return {
    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
    hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((distance / (1000 * 60)) % 60),
    seconds: Math.floor((distance / 1000) % 60),
  };
}

export function useCountdown(targetDate: string | Date) {
  const [remaining, setRemaining] = useState(() => getRemaining(targetDate));
  const target = useMemo(() => new Date(targetDate).getTime(), [targetDate]);

  useEffect(() => {
    const timer = setInterval(() => setRemaining(getRemaining(target)), 1000);
    return () => clearInterval(timer);
  }, [target]);

  return remaining;
}
