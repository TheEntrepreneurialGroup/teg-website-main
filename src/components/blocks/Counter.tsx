import { useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";

// Hilfskomponente für die hochzählenden Zahlen.
// Rendert zuerst den echten Wert, damit er im vorgerenderten HTML steht
// (Suchmaschinen, KI-Crawler, ohne JavaScript). Erst im Browser wird auf 0
// zurückgesetzt und beim Hereinscrollen hochgezählt.

// Nur die vordere Ziffer zählt hoch, die Stellenzahl bleibt fest und
// die hinteren Stellen stehen ab dem ersten Schritt fest:
// 300 → 000, 100, 200, 300; 41 → 00, 11, 21, 31, 41; 15 → 00, 15.
const countSteps = (value: number) => {
  const unit = 10 ** (String(value).length - 1);
  const rest = value % unit;
  const steps = [0];
  for (let lead = 1; lead * unit <= value; lead++)
    steps.push(lead * unit + rest);
  return steps;
};

const Counter = ({ value }: { value: string }) => {
  const numericValue = parseInt(value.replace(/\D/g, ""));
  const suffix = value.replace(/[0-9]/g, "");
  const width = String(numericValue).length;
  const [displayValue, setDisplayValue] = useState(numericValue);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    // Bereits sichtbar: nicht auf 0 springen, echten Wert stehen lassen
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;

    setDisplayValue(0);
    const steps = countSteps(numericValue);
    let controls: ReturnType<typeof animate> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        controls = animate(0, steps.length - 1, {
          duration: 0.8,
          ease: "linear",
          onUpdate: (latest) => setDisplayValue(steps[Math.floor(latest)]),
        });
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      controls?.stop();
    };
  }, [numericValue]);

  return (
    <span ref={ref}>
      {String(displayValue).padStart(width, "0")}
      {suffix}
    </span>
  );
};

export default Counter;
