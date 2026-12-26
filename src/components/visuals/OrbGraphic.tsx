import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useHydrated } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";

export const WARM = "linear-gradient(96deg, #ec4795 0%, #fc8817 100%)";
export const PURPLE = "linear-gradient(135deg, #6b3a82 0%, #ec4795 100%)";
const ORB = "radial-gradient(circle at 35% 30%, #ffd7c4 0%, #f6a0c4 30%, #ec4795 55%, #6b3a82 100%)";

export type OrbNode =
  | { label: string; type: "logo"; src: string }
  | { label: string; type: "icon"; icon: LucideIcon; bg: string };

export const OrbGraphic = ({ glyph, label, nodes }: { glyph: ReactNode; label: ReactNode; nodes: OrbNode[] }) => {
  const prefersReducedMotion = useReducedMotion();
  const hydrated = useHydrated();
  const reduceMotion = hydrated && prefersReducedMotion;
  const R = 44; // % radius for placement
  return (
    <motion.div
      className="relative w-full aspect-square max-w-[560px] mx-auto"
      style={{ willChange: "transform", transform: "translateZ(0)", backfaceVisibility: "hidden" }}
      animate={reduceMotion ? { y: 0 } : { y: [0, -6, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: [0.45, 0.05, 0.55, 0.95], repeatType: "loop" }}
    >
      {/* Rotating dashed ring */}
      <motion.div
        className="absolute inset-[8%] rounded-full"
        style={{
          border: "1.5px dashed rgba(255,255,255,0.28)",
        }}
        animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />

      {/* SVG flowing connector lines */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
      >
        {nodes.map((_, i) => {
          const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
          const x = 50 + Math.cos(angle) * R;
          const y = 50 + Math.sin(angle) * R;
          return (
            <line
              key={i}
              x1={x}
              y1={y}
              x2="50"
              y2="50"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="0.3"
              strokeDasharray="1.2 1.2"
            >
              {!reduceMotion && <animate
                attributeName="stroke-dashoffset"
                from="0"
                to="-12"
                dur="4s"
                repeatCount="indefinite"
              />}
            </line>
          );
        })}
      </svg>

      {/* Central orb with brain */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center"
        style={{
          width: "38%",
          height: "38%",
          background: ORB,
          boxShadow:
            "0 0 60px rgba(236,71,149,0.55), 0 0 120px rgba(252,136,23,0.25)",
        }}
        animate={reduceMotion ? {} : {
          boxShadow: [
            "0 0 60px rgba(236,71,149,0.45), 0 0 120px rgba(252,136,23,0.2)",
            "0 0 90px rgba(236,71,149,0.7), 0 0 160px rgba(252,136,23,0.35)",
            "0 0 60px rgba(236,71,149,0.45), 0 0 120px rgba(252,136,23,0.2)",
          ],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex flex-col items-center text-white">
          <svg viewBox="0 0 64 58" fill="none" className="w-20 h-20 md:w-24 md:h-24" style={{ filter: "drop-shadow(0 2px 6px rgba(20,8,30,0.35))" }} aria-hidden="true">
            {glyph}
          </svg>
          <div className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase mt-1 text-center" style={{ transform: "translateZ(0)", backfaceVisibility: "hidden", WebkitFontSmoothing: "antialiased" }}>
            {label}
          </div>
        </div>
      </motion.div>

      {/* Node badges */}
      {nodes.map((n, i) => {
        const angle = (i / nodes.length) * 360 - 90;
        const rad = (angle * Math.PI) / 180;
        const x = 50 + Math.cos(rad) * R;
        const y = 50 + Math.sin(rad) * R;
        const Icon = n.type === "icon" ? n.icon : null;
        return (
          <div
            key={i}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-white flex items-center justify-center shadow-lg"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: "12%",
              height: "12%",
              boxShadow: "0 10px 30px -6px rgba(20,10,40,0.35)",
            }}
          >
            {n.type === "logo" ? (
              <img src={n.src} alt={n.label} className="w-1/2 h-1/2 object-contain" />
            ) : (
              <span
                className="w-3/4 h-3/4 rounded-full flex items-center justify-center text-white"
                style={{ background: n.bg }}
              >
                {Icon && <Icon className="w-1/2 h-1/2" />}
              </span>
            )}
          </div>
        );
      })}
    </motion.div>
  );
};
