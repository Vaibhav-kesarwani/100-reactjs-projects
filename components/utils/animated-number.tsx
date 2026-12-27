import { useEffect, useState } from "react";

interface AnimatedNumberProps {
  value: string;
  duration?: number; // in milliseconds
}

export default function AnimatedNumber({ value, duration = 2000 }: AnimatedNumberProps) {
  const [display, setDisplay] = useState<string>(value);

  useEffect(() => {
    const match = value.match(/^(\d[\d,.]*)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }
    const numStr = match[1].replace(/,/g, "");
    const suffix = match[2];
    const target = parseFloat(numStr);
    if (isNaN(target)) {
      setDisplay(value);
      return;
    }
    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.floor(target * progress);
      setDisplay(current.toLocaleString() + suffix);
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  }, [value, duration]);

  return <>{display}</>;
}
