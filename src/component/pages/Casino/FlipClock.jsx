import { useEffect, useRef, useState } from "react";
import "./flipClock.css";

const clampSeconds = (value) => Math.max(0, Math.min(99, Math.floor(Number(value) || 0)));

export default function FlipClock({ value }) {
  const initial = clampSeconds(value);
  const [clock, setClock] = useState(() => ({ current: initial, previous: initial, version: 0 }));
  const currentRef = useRef(initial);
  const deadlineRef = useRef(Date.now() + initial * 1000);

  useEffect(() => {
    const incoming = clampSeconds(value);
    if (incoming === currentRef.current || (currentRef.current > 0 && Math.abs(incoming - currentRef.current) <= 1)) return;
    deadlineRef.current = Date.now() + incoming * 1000;
    currentRef.current = incoming;
    setClock((old) => ({ current: incoming, previous: old.current, version: old.version + 1 }));
  }, [value]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const next = Math.max(0, Math.ceil((deadlineRef.current - Date.now()) / 1000));
      if (next === currentRef.current) return;
      currentRef.current = next;
      setClock((old) => ({ current: next, previous: old.current, version: old.version + 1 }));
    }, 100);
    return () => window.clearInterval(timer);
  }, []);

  const digits = String(clock.current).padStart(2, "0");
  const previous = String(clock.previous).padStart(2, "0");
  return <div className="casino-flip-clock" role="timer" aria-label={digits + " seconds remaining"}>
    {[0, 1].map((index) => <span className="casino-flip-clock__tile" key={index}>
      <span className="casino-flip-clock__number">{digits[index]}</span>
      {previous[index] !== digits[index] && <span className="casino-flip-clock__transition" key={clock.version}>
        <span className="casino-flip-clock__old">{previous[index]}</span>
        <span className="casino-flip-clock__new">{digits[index]}</span>
      </span>}
    </span>)}
  </div>;
}
