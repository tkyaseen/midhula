interface WaterWaveDividerProps {
  topBg: string;
  bottomFill: string;
  flip?: boolean;
}

export function WaterWaveDivider({
  topBg,
  bottomFill,
  flip = false,
}: WaterWaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`wave-wrap relative z-10 w-full overflow-hidden select-none pointer-events-none ${
        flip ? "rotate-180" : ""
      }`}
      style={{ backgroundColor: topBg }}
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className="wave-svg"
        style={{ fill: bottomFill }}
      >
        <path d="M0,28 C260,56 500,4 740,26 C980,48 1220,10 1440,30 L1440,58 L0,58 Z" />
      </svg>
    </div>
  );
}
