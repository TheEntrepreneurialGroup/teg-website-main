/**
 * Plan view of a generic twin-engine single-aisle airliner, drawn to scale in
 * metres (44 m long, 36 m span). Decoration for the aviation hero: no type,
 * no operator, hidden from assistive technology.
 *
 * The right half is drawn once and mirrored, so both halves always match.
 */
import React from "react";

/** Right half; x runs outboard from the centreline, y aft from the nose. */
const WING =
  "M2 15.1 L16.7 22.5 C17.5 22.9 17.95 23.7 18.05 24.75 C17.6 24.5 17.1 24.4 16.5 24.3 L6.4 21.9 L2 22.1 Z";
const TAILPLANE =
  "M1.15 37.3 L5.95 40.75 C6.2 40.95 6.3 41.5 6.3 42.1 L1 41.2 Z";
const NACELLE =
  "M4.5 16.35 L4.5 13.5 C4.5 12.75 4.75 12.4 5.1 12.4 L6.4 12.4 C6.75 12.4 7 12.75 7 13.5 L7 17.6";
const FUSELAGE =
  "M0 0 C0.95 0.15 1.98 2.7 1.98 6.2 L1.98 30.5 C1.98 35.5 1.1 40.2 0.32 43.6 C0.25 43.9 0.12 44 0 44";

const DETAILS = [
  // Slats, then flaps and aileron along the trailing edge.
  "M2.9 16.35 L16.5 23.1",
  "M2 20.5 L6.4 20.75 L16.35 23.75",
  "M6.4 20.75 L6.4 21.9",
  "M11.9 22.4 L11.75 23.17",
  "M15.7 23.55 L15.6 24.08",
  // Nacelle lip and pylon.
  "M4.5 13.5 L7 13.5",
  "M5.75 13.5 L5.75 16.95",
  // Elevator.
  "M1.05 40.35 L6.15 41.45",
];

const Half: React.FC = () => (
  <>
    <path className="plan-skin" d={NACELLE} />
    <path className="plan-skin" d={WING} />
    <path className="plan-skin" d={TAILPLANE} />
    {DETAILS.map((d) => (
      <path className="plan-detail" d={d} key={d} />
    ))}
  </>
);

const AircraftPlan: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="-19 -1 38 46"
    aria-hidden="true"
    focusable="false"
  >
    <Half />
    <g transform="scale(-1 1)">
      <Half />
    </g>
    <path
      className="plan-skin plan-body"
      d={`${FUSELAGE} C-0.12 44 -0.25 43.9 -0.32 43.6 C-1.1 40.2 -1.98 35.5 -1.98 30.5 L-1.98 6.2 C-1.98 2.7 -0.95 0.15 0 0 Z`}
    />
    {/* Windscreen, then the fin seen edge-on. */}
    <path
      className="plan-detail"
      d="M-1.12 2.55 C-0.75 1.95 0.75 1.95 1.12 2.55 M-1.42 3.35 C-0.95 2.75 0.95 2.75 1.42 3.35 M-1.12 2.55 L-1.42 3.35 M1.12 2.55 L1.42 3.35 M0 2.1 L0 2.9"
    />
    <path
      className="plan-detail"
      d="M0 34.2 C0.16 36 0.16 41 0 43.2 C-0.16 41 -0.16 36 0 34.2 Z"
    />
  </svg>
);

export default AircraftPlan;
