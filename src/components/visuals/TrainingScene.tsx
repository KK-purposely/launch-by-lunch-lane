import { motion, useReducedMotion } from "framer-motion";
import { useHydrated } from "@tanstack/react-router";

export const TrainingScene = () => {
  const prefersReducedMotion = useReducedMotion();
  const hydrated = useHydrated();
  const reduceMotion = hydrated && prefersReducedMotion;

  return (
    <svg viewBox="0 0 366 240" className="w-full h-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs><filter id="training-screen-shadow" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#2a1748" floodOpacity=".35" /></filter></defs>
      <g filter="url(#training-screen-shadow)"><rect x="83" y="24" width="200" height="124" rx="14" fill="#fff" /></g>
      <circle cx="99" cy="38" r="3.5" fill="#ec4795" /><circle cx="110" cy="38" r="3.5" fill="#fc8817" /><circle cx="121" cy="38" r="3.5" fill="#c4b1d9" />
      <rect x="172" y="52" width="94" height="24" rx="12" fill="#2a1748" /><rect x="184" y="61.5" width="70" height="5" rx="2.5" fill="#fff" opacity=".85" />
      <rect x="99" y="84" width="118" height="48" rx="12" fill="#f3ebf8" /><rect x="111" y="94" width="92" height="5" rx="2.5" fill="#6b3a82" /><rect x="111" y="105" width="78" height="5" rx="2.5" fill="#6b3a82" opacity=".55" /><rect x="111" y="116" width="54" height="5" rx="2.5" fill="#6b3a82" opacity=".55" />
      <motion.g animate={{ scale: reduceMotion ? 1 : [1, 1.08, 1] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} style={{ originX: "246px", originY: "112px" }}>
        <circle cx="246" cy="112" r="15" fill="#fc8817" /><path d="M239 112l5 5 9-10" stroke="#fff" strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
      <g transform="translate(68 214) scale(1.12)"><circle cx="0" cy="-22" r="13" fill="#ffd7c4" /><path d="M-26 26C-26 4 -15 -5 0 -5S26 4 26 26Z" fill="#ffd7c4" /></g>
      <g transform="translate(298 214) scale(1.12)"><circle cx="0" cy="-22" r="13" fill="#c4b1d9" /><path d="M-26 26C-26 4 -15 -5 0 -5S26 4 26 26Z" fill="#c4b1d9" /></g>
      <g transform="translate(126 222) scale(1.25)"><circle cx="0" cy="-22" r="13" fill="#2a1748" /><path d="M-26 26C-26 4 -15 -5 0 -5S26 4 26 26Z" fill="#2a1748" /></g>
      <g transform="translate(240 222) scale(1.25)"><path d="M19 12C27 2 28 -14 25 -36" stroke="#421f52" strokeWidth="10" strokeLinecap="round" fill="none" /><circle cx="0" cy="-22" r="13" fill="#421f52" /><path d="M-26 26C-26 4 -15 -5 0 -5S26 4 26 26Z" fill="#421f52" /></g>
      <g transform="translate(184 226) scale(1.3)"><circle cx="0" cy="-22" r="13" fill="#fff" /><path d="M-26 26C-26 4 -15 -5 0 -5S26 4 26 26Z" fill="#fff" /></g>
    </svg>
  );
};