import { motion, useReducedMotion } from "framer-motion";
import { useHydrated } from "@tanstack/react-router";

export const RoadmapScene = () => {
  const prefersReducedMotion = useReducedMotion();
  const hydrated = useHydrated();
  const reduceMotion = hydrated && prefersReducedMotion;

  return (
    <svg viewBox="0 0 366 240" className="w-full h-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <path d="M0 170C60 140 110 150 170 165S300 150 366 120V240H0Z" fill="#fff" opacity=".13" /><path d="M0 200C80 175 160 205 230 190S330 175 366 165V240H0Z" fill="#fff" opacity=".13" />
      <path d="M-10 216C60 216 128 224 146 192S112 152 162 140S262 150 270 112S244 84 262 70" fill="none" stroke="#2a1748" strokeWidth="30" strokeLinecap="round" />
      <motion.path d="M-10 216C60 216 128 224 146 192S112 152 162 140S262 150 270 112S244 84 262 70" fill="none" stroke="#fff" strokeWidth="2.6" strokeDasharray="10 9" strokeLinecap="round" animate={{ strokeDashoffset: reduceMotion ? 0 : [0, -19] }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} />
      <g transform="translate(98 214)"><ellipse cx="0" cy="1" rx="9" ry="3" fill="#2a1748" opacity=".25" /><path d="M0 0C0 0 -17 -17 -17 -30a17 17 0 0 1 34 0C17 -17 0 0 0 0Z" fill="#fff" /><circle cx="0" cy="-30" r="11.5" fill="#ec4795" /><text x="0" y="-25.5" textAnchor="middle" fontWeight="800" fontSize="13" fill="#fff">1</text></g>
      <g transform="translate(146 148)"><ellipse cx="0" cy="1" rx="9" ry="3" fill="#2a1748" opacity=".25" /><path d="M0 0C0 0 -17 -17 -17 -30a17 17 0 0 1 34 0C17 -17 0 0 0 0Z" fill="#fff" /><circle cx="0" cy="-30" r="11.5" fill="#6b3a82" /><text x="0" y="-25.5" textAnchor="middle" fontWeight="800" fontSize="13" fill="#fff">2</text></g>
      <g transform="translate(216 142)"><ellipse cx="0" cy="1" rx="9" ry="3" fill="#2a1748" opacity=".25" /><path d="M0 0C0 0 -17 -17 -17 -30a17 17 0 0 1 34 0C17 -17 0 0 0 0Z" fill="#fff" /><circle cx="0" cy="-30" r="11.5" fill="#b21f63" /><text x="0" y="-25.5" textAnchor="middle" fontWeight="800" fontSize="13" fill="#fff">3</text></g>
      <g transform="translate(261 68)"><path d="M0 0V-34" stroke="#fff" strokeWidth="4" strokeLinecap="round" /><path d="M2 -34C10 -39 17 -29 28 -34V-14C17 -9 10 -19 2 -14Z" fill="#fff" /></g>
    </svg>
  );
};