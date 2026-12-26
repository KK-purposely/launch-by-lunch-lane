import { Flag, TrendingUp, Target, Calendar, Search, Users, ListChecks, FileText } from "lucide-react";
import { OrbGraphic, WARM, PURPLE, type OrbNode } from "./OrbGraphic";

const nodes: OrbNode[] = [
  { label: "Goals", type: "icon", icon: Flag, bg: WARM },
  { label: "Growth", type: "icon", icon: TrendingUp, bg: PURPLE },
  { label: "Priorities", type: "icon", icon: Target, bg: "linear-gradient(135deg,#ec4795,#b21f63)" },
  { label: "Schedule", type: "icon", icon: Calendar, bg: "linear-gradient(135deg,#ffa84a,#fc8817)" },
  { label: "Research", type: "icon", icon: Search, bg: WARM },
  { label: "Team", type: "icon", icon: Users, bg: "linear-gradient(135deg,#fc8817,#b75a06)" },
  { label: "Plan", type: "icon", icon: ListChecks, bg: PURPLE },
  { label: "Roadmap", type: "icon", icon: FileText, bg: "linear-gradient(135deg,#ec4795,#b21f63)" },
];

export const RoadmapOrb = () => (
  <OrbGraphic nodes={nodes} label={<span className="tracking-normal">Strategic<br />Roadmap</span>} glyph={<>
    <path d="M5 15L22 9L42 15L59 9V43L42 49L22 43L5 49Z" fill="rgba(255,255,255,0.16)" stroke="#fff" strokeWidth="2.4" strokeLinejoin="round" />
    <g stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M22 9V43" /><path d="M42 27V49" /><path d="M11 40C15 31 21 38 27 33S33 27 40 27" strokeDasharray="3 3" /></g>
    <circle cx="11" cy="40" r="2.3" fill="#fff" />
    <path d="M42 27C42 27 33 18 33 11.5a9 9 0 0 1 18 0C51 18 42 27 42 27Z" fill="#fc8817" stroke="#fff" strokeWidth="2.4" strokeLinejoin="round" />
    <circle cx="42" cy="11.5" r="3" fill="#fff" />
  </>} />
);