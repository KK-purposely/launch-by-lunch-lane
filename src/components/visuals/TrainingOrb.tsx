import { User, Laptop, MessageSquare, Lightbulb, Check } from "lucide-react";
import { OrbGraphic, WARM, PURPLE, type OrbNode } from "./OrbGraphic";

const nodes: OrbNode[] = [
  { label: "Team", type: "icon", icon: User, bg: PURPLE },
  { label: "Laptop", type: "icon", icon: Laptop, bg: WARM },
  { label: "Team", type: "icon", icon: User, bg: "linear-gradient(135deg,#ec4795,#b21f63)" },
  { label: "Discussion", type: "icon", icon: MessageSquare, bg: "linear-gradient(135deg,#ffa84a,#fc8817)" },
  { label: "Team", type: "icon", icon: User, bg: "linear-gradient(135deg,#fc8817,#b75a06)" },
  { label: "Ideas", type: "icon", icon: Lightbulb, bg: PURPLE },
  { label: "Team", type: "icon", icon: User, bg: WARM },
  { label: "Practice", type: "icon", icon: Check, bg: "linear-gradient(135deg,#ec4795,#b21f63)" },
];

export const TrainingOrb = () => (
  <OrbGraphic nodes={nodes} label={<span className="tracking-normal">Team<br />Training</span>} glyph={<>
    <path d="M15 26V40C15 45 23 49 32 49C41 49 49 45 49 40V26" fill="rgba(255,255,255,0.16)" stroke="#fff" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M32 8L60 21L32 34L4 21Z" fill="rgba(255,255,255,0.16)" stroke="#fff" strokeWidth="2.4" strokeLinejoin="round" />
    <g stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M32 21L55 24V38" /><path d="M55 38L52 45M55 38L55 46M55 38L58 45" /><path d="M22 36C25 38 28 39 32 39C36 39 39 38 42 36" /></g>
  </>} />
);