import { useId } from "react";
import type { SVGProps } from "react";

const TICK_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export default function PrepVaultLogo(props: SVGProps<SVGSVGElement>) {
  // Unique gradient id per instance (strip colons so url(#id) stays valid)
  const gradId = `pv-grad-${useId().replace(/:/g, "")}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 470 140"
      width={470}
      height={140}
      role="img"
      aria-label="PrepVault logo"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4F46E5" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
      </defs>

      {/* Icon: vault door */}
      <rect x="10" y="10" width="120" height="120" rx="28" fill={`url(#${gradId})`} />

      {/* Dial ticks */}
      <g stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.6">
        {TICK_ANGLES.map((angle) => (
          <line
            key={angle}
            x1="70"
            y1="14"
            x2="70"
            y2="20"
            transform={`rotate(${angle} 70 70)`}
          />
        ))}
      </g>

      {/* Dial rings */}
      <circle cx="70" cy="70" r="40" fill="none" stroke="#FFFFFF" strokeWidth="6" />
      <circle cx="70" cy="70" r="27" fill="none" stroke="#FFFFFF" strokeWidth="3" opacity="0.35" />

      {/* Upward arrow (growth / placement) */}
      <path
        d="M70 48 L87 68 L76 68 L76 91 L64 91 L64 68 L53 68 Z"
        fill="#FFFFFF"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Wordmark */}
      <text
        x="150"
        y="88"
        fontFamily="Inter, 'Segoe UI', Arial, sans-serif"
        fontSize="56"
        fontWeight="700"
        letterSpacing="-1"
      >
        <tspan fill="#1E1B4B">Prep</tspan>
        <tspan fill="#6D28D9">Vault</tspan>
      </text>
      <text
        x="153"
        y="116"
        fontFamily="Inter, 'Segoe UI', Arial, sans-serif"
        fontSize="14"
        fontWeight="600"
        letterSpacing="4"
        fill="#64748B"
      >
        PLACEMENT PORTAL
      </text>
    </svg>
  );
}
