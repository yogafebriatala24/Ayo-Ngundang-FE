import React from "react";

interface OrnamentProps {
  className?: string;
  color?: string;
}

export function GununganWayangSvg({
  className = "w-20 h-28",
  color = "#E3BE67",
}: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 120 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M60 8C75 34 102 62 104 98C105.5 117 92 132 76 132H44C28 132 14.5 117 16 98C18 62 45 34 60 8Z"
        fill={color}
        fillOpacity="0.14"
        stroke={color}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M60 22C70 42 88 64 90 95C91 108 82 119 70 119H50C38 119 29 108 30 95C32 64 50 42 60 22Z"
        stroke={color}
        strokeOpacity="0.65"
        strokeWidth="1.4"
      />
      <path
        d="M60 24V132M60 58C50 53 42 56 36 64M60 58C70 53 78 56 84 64M60 82C46 75 36 80 31 92M60 82C74 75 84 80 89 92"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M42 132H78L84 146H36L42 132Z"
        fill={color}
        fillOpacity="0.2"
        stroke={color}
        strokeWidth="1.8"
      />
      <circle cx="60" cy="100" r="5" fill={color} />
    </svg>
  );
}

export function WayangSideSvg({
  className = "w-16 h-24",
  flip = false,
}: OrnamentProps & { flip?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/ornaments/rama-shinta.png"
      alt=""
      aria-hidden="true"
      className={`object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)] ${className} ${
        flip ? "-scale-x-100" : ""
      }`}
    />
  );
}

export function KerisJawaSvg({
  className = "w-20 h-32",
  flip = false,
}: OrnamentProps & { flip?: boolean; showScabbard?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/ornaments/keris-jawa.png"
      alt="Keris Jawa"
      aria-hidden="true"
      className={`object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)] ${className} ${
        flip ? "-scale-x-100" : ""
      }`}
    />
  );
}

export function WayangRamaShintaSvg({
  className = "w-44 h-56",
}: OrnamentProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/ornaments/rama-shinta.png"
      alt="Wayang Rama dan Shinta"
      className={`object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.55)] ${className}`}
    />
  );
}

export function SigerSundaSvg({
  className = "w-28 h-20",
}: OrnamentProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/ornaments/siger-sunda.png"
      alt="Siger Sunda"
      className={`object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.45)] ${className}`}
    />
  );
}

export function KujangSvg({
  className = "w-14 h-28",
  flip = false,
}: OrnamentProps & { flip?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/ornaments/kujang-sunda.png"
      alt="Kujang Sunda"
      aria-hidden="true"
      className={`object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)] ${className} ${
        flip ? "-scale-x-100" : ""
      }`}
    />
  );
}

export function CandiBentarBaliSvg({
  className = "w-28 h-24",
}: OrnamentProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/ornaments/candi-bali.png"
      alt="Candi Bentar Bali"
      className={`object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.5)] ${className}`}
    />
  );
}

export function JepunBaliSvg({
  className = "w-14 h-14",
  color = "#E6B84D",
}: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {[0, 72, 144, 216, 288].map((deg) => (
        <path
          key={deg}
          d="M32 32C26 20 28 10 32 8C36 10 38 20 32 32Z"
          fill={color}
          fillOpacity="0.24"
          stroke={color}
          strokeWidth="1.6"
          transform={`rotate(${deg} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="4" fill={color} />
    </svg>
  );
}

export function CulturalDivider({
  cultureKey,
  color,
}: {
  cultureKey: "jawa" | "sunda" | "bali";
  color: string;
}) {
  return (
    <div className="flex items-center justify-center gap-3 my-4">
      <span
        className="h-px w-16 sm:w-24 opacity-45"
        style={{ backgroundColor: color }}
      />
      {cultureKey === "sunda" ? (
        <KujangSvg className="w-6 h-12 animate-kujang-sway" />
      ) : cultureKey === "bali" ? (
        <JepunBaliSvg className="w-8 h-8 animate-bali-sway" color={color} />
      ) : (
        <KerisJawaSvg className="w-8 h-12 animate-wayang-sway" />
      )}
      <span
        className="h-px w-16 sm:w-24 opacity-45"
        style={{ backgroundColor: color }}
      />
    </div>
  );
}

export function CulturalBackdropPattern({
  cultureKey,
  color,
}: {
  cultureKey: "jawa" | "sunda" | "bali";
  color: string;
}) {
  if (cultureKey === "sunda") {
    // Batik Parang Sunda SVG (bilah parang berulang + rantai belah ketupat diagonal)
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.085]"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="sunda-parang-pattern"
            width="92"
            height="110"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-28)"
          >
            <line x1="10" y1="0" x2="10" y2="110" stroke={color} strokeOpacity="0.45" strokeWidth="1" />
            {[11, 33, 55, 77, 99].map((cy) => (
              <g key={cy}>
                <path
                  d={`M10 ${cy - 7} L16 ${cy} L10 ${cy + 7} L4 ${cy} Z`}
                  fill={color}
                  fillOpacity="0.18"
                  stroke={color}
                  strokeWidth="1.2"
                />
                <path
                  d={`M10 ${cy - 3} L13 ${cy} L10 ${cy + 3} L7 ${cy} Z`}
                  fill={color}
                />
              </g>
            ))}
            <path
              d="M34 8 C27 8, 23 16, 26 28 L33 60 C35 70, 31 78, 25 78 C20 78, 19 71, 21 61 L25 40 C26 32, 23 26, 20 26"
              fill={color}
              fillOpacity="0.14"
              stroke={color}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <ellipse cx="24" cy="94" rx="5.5" ry="7.5" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.3" />
            <path
              d="M54 36 C47 36, 43 44, 46 56 L53 88 C55 98, 51 106, 45 106 C40 106, 39 99, 41 89 L45 68 C46 60, 43 54, 40 54"
              fill={color}
              fillOpacity="0.14"
              stroke={color}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <ellipse cx="44" cy="18" rx="5.5" ry="7.5" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.3" />
            <path
              d="M75 10 C68 10, 64 18, 67 30 L74 62 C76 72, 72 80, 66 80 C61 80, 60 73, 62 63 L66 42 C67 34, 64 28, 61 28"
              fill={color}
              fillOpacity="0.14"
              stroke={color}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <ellipse cx="66" cy="96" rx="5.5" ry="7.5" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.3" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#sunda-parang-pattern)" />
      </svg>
    );
  }

  if (cultureKey === "bali") {
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="bali-pattern"
            width="72"
            height="72"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M36 4L68 36L36 68L4 36L36 4Z"
              fill="none"
              stroke={color}
              strokeWidth="1.3"
            />
            <circle cx="36" cy="36" r="10" fill="none" stroke={color} strokeWidth="1.1" />
            <circle cx="36" cy="36" r="3" fill={color} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bali-pattern)" />
      </svg>
    );
  }

  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="jawa-pattern"
          width="64"
          height="64"
          patternUnits="userSpaceOnUse"
        >
          <ellipse cx="32" cy="16" rx="8" ry="14" fill="none" stroke={color} strokeWidth="1.2" />
          <ellipse cx="32" cy="48" rx="8" ry="14" fill="none" stroke={color} strokeWidth="1.2" />
          <ellipse cx="16" cy="32" rx="14" ry="8" fill="none" stroke={color} strokeWidth="1.2" />
          <ellipse cx="48" cy="32" rx="14" ry="8" fill="none" stroke={color} strokeWidth="1.2" />
          <circle cx="32" cy="32" r="2.5" fill={color} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#jawa-pattern)" />
    </svg>
  );
}
