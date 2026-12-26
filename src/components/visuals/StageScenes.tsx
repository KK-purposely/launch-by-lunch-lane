import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useHydrated } from "@tanstack/react-router";
import blueBotImg from "@/assets/blue-bot-chief-of-staff.png";

const useStill = () => {
  const prefersReducedMotion = useReducedMotion();
  const hydrated = useHydrated();
  return hydrated && prefersReducedMotion;
};

const Frame = ({ children, fill = false }: { children: ReactNode; fill?: boolean }) => (
  <svg viewBox="0 0 480 320" className="w-full h-full" style={{ overflow: "visible" }} preserveAspectRatio={fill ? "xMidYMid slice" : "xMidYMid meet"} aria-hidden="true">{children}</svg>
);

// Stage 1: scattered arrows end up pointing the same way
const arrowTurns = [[150, -80, 40, -20, 0, 0], [-130, 95, -55, 18, 0, 0], [70, -150, 30, -12, 0, 0], [-40, 120, -35, 10, 0, 0]];
const arrowColors = ["#c4b1d9", "#a98cc6", "#8a5fae", "#6b3a82", "#b21f63", "#fc8817"];
export const AlignScene = () => {
  const still = useStill();
  return (
    <Frame>
      {arrowTurns.map((row, r) => row.map((turn, c) => (
        <g key={`${r}-${c}`} transform={`translate(${62 + c * 71} ${56 + r * 69}) rotate(${turn}) scale(${0.82 + 0.06 * c})`}>
          <motion.path d="M-22 0H16M4 -13L18 0L4 13" fill="none" stroke={arrowColors[c]} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" animate={{ x: still || c < 4 ? 0 : [0, 6, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} />
        </g>
      )))}
    </Frame>
  );
};

// Stage 2: a first chat with Claude
export const LearnScene = () => {
  const still = useStill();
  return (
    <Frame>
      <circle cx="395" cy="62" r="92" fill="#fff" opacity=".14" /><circle cx="395" cy="62" r="54" fill="#fff" opacity=".18" />
      <rect x="86" y="42" width="308" height="204" rx="18" fill="#2a1748" /><rect x="98" y="54" width="284" height="180" rx="9" fill="#fff" />
      <path d="M52 246H428L412 272a14 14 0 0 1-12 7H80a14 14 0 0 1-12-7Z" fill="#421f52" /><rect x="206" y="246" width="68" height="9" rx="4.5" fill="#2a1748" />
      <rect x="228" y="70" width="140" height="40" rx="20" fill="#b21f63" /><text x="298" y="95" textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff">Can you help?</text>
      <rect x="112" y="122" width="196" height="96" rx="18" fill="#f3ebf8" />
      {[{ y: 144, w: 130, o: 1 }, { y: 170, w: 104, o: 0.65 }, { y: 196, w: 120, o: 0.4 }].map((line, i) => (
        <g key={line.y}>
          <motion.path d={`M130 ${line.y}l5 5 9-10`} fill="none" stroke="#fc8817" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" animate={{ scale: still ? 1 : [1, 1.25, 1] }} transition={{ duration: 0.8, delay: i * 0.4, repeat: Infinity, repeatDelay: 3.2 }} />
          <rect x="156" y={line.y - 3} width={line.w} height="7" rx="3.5" fill="#6b3a82" opacity={line.o} />
        </g>
      ))}
    </Frame>
  );
};

// Stage 3: email, calendar and documents flow into one briefing
const sources = [
  { x: 66, y: 64, turn: -8, color: "#b21f63", icon: <><rect x="-17" y="-12" width="34" height="25" rx="4" /><path d="M-16 -9L0 4L16 -9" /></> },
  { x: 50, y: 164, turn: 0, color: "#fc8817", icon: <><rect x="-15" y="-13" width="30" height="28" rx="4" /><path d="M-15 -4H15M-7 -19V-9M7 -19V-9" /></> },
  { x: 66, y: 264, turn: 8, color: "#6b3a82", icon: <><path d="M-12 -17H5L13 -9V17H-12Z" /><path d="M-5 0H6M-5 8H6" /></> },
];
const briefing = [{ color: "#fc8817", w: 78 }, { color: "#ec4795", w: 62 }, { color: "#c4b1d9", w: 72 }, { color: "#ffd7c4", w: 50 }];
export const BuildScene = () => {
  const still = useStill();
  return (
    <Frame>
      <circle cx="205" cy="165" r="122" fill="#fff" opacity=".16" /><circle cx="205" cy="165" r="88" fill="#fff" opacity=".14" />
      <motion.path d="M92 72C130 80 150 100 165 120M70 168H130M92 262C130 254 150 232 165 212" stroke="#fff" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" fill="none" animate={{ strokeDashoffset: still ? 0 : [0, -24] }} transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }} />
      {sources.map((s) => (
        <g key={s.y} transform={`translate(${s.x} ${s.y}) rotate(${s.turn})`}>
          <rect x="-32" y="-32" width="64" height="64" rx="16" fill="#fff" />
          <g stroke={s.color} strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round">{s.icon}</g>
        </g>
      ))}
      <image href={blueBotImg} x="108" y="68" width="196" height="196" />
      <g transform="translate(318 67)">
        <rect width="140" height="186" rx="16" fill="#2a1748" /><text x="18" y="33" fontSize="15" fontWeight="800" fill="#fff">Today</text>
        {briefing.map((b, i) => <g key={b.color}><circle cx="26" cy={62 + i * 32} r="8" fill={b.color} /><rect x="44" y={58 + i * 32} width={b.w} height="8" rx="4" fill="#fff" opacity=".85" /></g>)}
      </g>
    </Frame>
  );
};

// Stage 4: one tile per department
const departments = [
  { x: 46, y: 34, color: "#b21f63", ink: "#fff", label: "Marketing", icon: <><path d="M-22 -6V8H-10L14 20V-20L-10 -6Z" /><path d="M22 -8a12 12 0 0 1 0 16" /></> },
  { x: 248, y: 34, color: "#fc8817", ink: "#2a1748", label: "Sales", icon: <path d="M-24 18L-8 0L4 10L24 -16M10 -16H24V-2" /> },
  { x: 46, y: 168, color: "#2a1748", ink: "#fff", label: "Customer service", icon: <><path d="M-20 6V-2a20 20 0 0 1 40 0V6" /><rect x="-25" y="2" width="11" height="18" rx="5" /><rect x="14" y="2" width="11" height="18" rx="5" /></> },
  { x: 248, y: 168, color: "#6b3a82", ink: "#fff", label: "HR and operations", icon: <><rect x="-17" y="-18" width="34" height="40" rx="5" /><path d="M-7 -23H7V-13H-7ZM-8 0H8M-8 10H4" /></> },
];
export const SpecializeScene = () => {
  const still = useStill();
  return (
    <Frame>
      {departments.map((d, i) => (
        <g key={d.label} transform={`translate(${d.x} ${d.y})`}>
          <motion.g animate={{ y: still ? 0 : [0, -5, 0] }} transition={{ duration: 1.2, delay: i * 0.5, repeat: Infinity, repeatDelay: 2.8, ease: "easeInOut" }}>
            <rect width="186" height="118" rx="20" fill={d.color} />
            <g transform="translate(93 46)" stroke={d.ink} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round">{d.icon}</g>
            <text x="93" y="98" textAnchor="middle" fontSize="16" fontWeight="700" fill={d.ink}>{d.label}</text>
          </motion.g>
        </g>
      ))}
    </Frame>
  );
};

// Stage 5: lift off
const stars = [[48, 50, 2.5, 0.8], [110, 110, 1.8, 0.5], [82, 196, 2.2, 0.6], [150, 38, 2, 0.7], [410, 60, 2.6, 0.8], [372, 130, 1.8, 0.5], [436, 176, 2.2, 0.7], [330, 40, 1.8, 0.6], [30, 130, 1.6, 0.5], [452, 108, 1.6, 0.5]];
export const ScaleScene = () => {
  const still = useStill();
  return (
    <Frame fill>
      {stars.map(([cx, cy, r, o]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="#fff" opacity={o} />)}
      <path d="M0 320V282C60 262 110 292 160 276S240 262 300 280S420 262 480 284V320Z" fill="#6b3a82" /><path d="M0 320V300C80 286 140 308 220 296S400 290 480 304V320Z" fill="#421f52" />
      <path d="M240 214C206 246 214 282 196 320H284C266 282 274 246 240 214Z" fill="#fc8817" opacity=".35" />
      <g transform="translate(240 134)">
        <motion.g animate={{ y: still ? 0 : [0, -6, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}>
          <path d="M-17 78C-30 104 -8 122 0 152C8 122 30 104 17 78Z" fill="#fc8817" /><path d="M-9 78C-15 94 -3 106 0 122C3 106 15 94 9 78Z" fill="#ffd27a" />
          <path d="M-34 22C-58 36 -62 60 -56 84L-28 66ZM34 22C58 36 62 60 56 84L28 66Z" fill="#ec4795" />
          <path d="M0 -104C36 -70 42 -10 28 74H-28C-42 -10 -36 -70 0 -104Z" fill="#fff" /><path d="M0 -104C18 -87 28 -64 32.5 -38H-32.5C-28 -64 -18 -87 0 -104Z" fill="#fc8817" />
          <circle cx="0" cy="0" r="17" fill="#2a1748" stroke="#c4b1d9" strokeWidth="5" /><rect x="-28" y="62" width="56" height="12" fill="#c4b1d9" />
        </motion.g>
      </g>
    </Frame>
  );
};
