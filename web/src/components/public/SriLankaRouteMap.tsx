interface SriLankaRouteMapProps {
  activeStops?: string[];
  onSelectRegion?: (stop: string) => void;
}

const PIN_MAP: Record<string, { x: number; y: number; labelX: number; labelY: number }> = {
  Colombo: { x: 76, y: 162, labelX: 12, labelY: 165 },
  Sigiriya: { x: 118, y: 94, labelX: 128, labelY: 97 },
  Minneriya: { x: 130, y: 108, labelX: 140, labelY: 112 },
  Kandy: { x: 112, y: 142, labelX: 66, labelY: 138 },
  "Nuwara Eliya": { x: 120, y: 158, labelX: 132, labelY: 154 },
  Ella: { x: 134, y: 168, labelX: 144, labelY: 172 },
  Yala: { x: 148, y: 192, labelX: 157, labelY: 195 },
  Galle: { x: 98, y: 222, labelX: 54, labelY: 226 },
  Mirissa: { x: 116, y: 228, labelX: 125, labelY: 233 },
};

export function SriLankaRouteMap({
  activeStops = ["Colombo", "Sigiriya", "Kandy", "Ella", "Yala", "Galle"],
  onSelectRegion,
}: SriLankaRouteMapProps) {
  const validStops = activeStops.filter((s) => PIN_MAP[s]);
  const pathD =
    validStops.length > 1
      ? validStops
          .map((stop, idx) => {
            const p = PIN_MAP[stop];
            return `${idx === 0 ? "M" : "L"}${p.x} ${p.y}`;
          })
          .join(" ")
      : "";

  return (
    <div className="relative flex flex-col items-center justify-center rounded-xl border border-[#D4AF37]/20 bg-[radial-gradient(circle_at_50%_45%,rgba(212,175,55,0.12),#060606_75%)] p-4">
      <svg
        viewBox="0 0 220 250"
        className="h-56 w-full max-w-[230px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M106 16 C116 16 126 28 132 44 C140 62 156 84 166 112 C176 140 176 170 163 196 C150 220 128 234 104 234 C82 234 70 216 66 192 C62 168 64 142 72 116 C78 94 84 70 90 48 C94 32 98 16 106 16 Z"
          fill="rgba(212,175,55,0.06)"
          stroke="#D4AF37"
          strokeWidth="1.5"
          strokeOpacity="0.65"
        />
        {pathD && (
          <path
            d={pathD}
            stroke="#F3D97A"
            strokeWidth="1.8"
            strokeDasharray="4 4"
            fill="none"
          />
        )}
        {validStops.map((stop) => {
          const p = PIN_MAP[stop];
          return (
            <g
              key={stop}
              className={onSelectRegion ? "cursor-pointer" : ""}
              onClick={() => onSelectRegion?.(stop)}
            >
              <circle cx={p.x} cy={p.y} r="7" fill="rgba(212,175,55,0.2)" />
              <circle cx={p.x} cy={p.y} r="4.2" fill="#F3D97A" />
              <text
                x={p.labelX}
                y={p.labelY}
                fill="#E5E5E5"
                fontSize="9.5"
                fontWeight="600"
              >
                {stop}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-1 text-center text-[11px] font-medium text-[#F3D97A]/85">
        {validStops.join(" → ")}
      </p>
    </div>
  );
}
