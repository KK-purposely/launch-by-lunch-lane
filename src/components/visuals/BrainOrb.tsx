import type { ReactNode } from "react";
import { MessageSquare, FileText, Users, Calendar, ShieldCheck } from "lucide-react";
import { OrbGraphic, WARM, PURPLE, type OrbNode } from "./OrbGraphic";

const nodes: OrbNode[] = [
    { label: "Gmail", type: "logo", src: "/logos/gmail.svg" },
    { label: "Team", type: "icon", icon: Users, bg: PURPLE },
    { label: "Docs", type: "icon", icon: FileText, bg: "linear-gradient(135deg,#ec4795,#b21f63)" },
    { label: "Drive", type: "logo", src: "/logos/google-drive.svg" },
    { label: "Info", type: "icon", icon: MessageSquare, bg: WARM },
    { label: "Brand", type: "icon", icon: ShieldCheck, bg: "linear-gradient(135deg,#fc8817,#b75a06)" },
    { label: "Slack", type: "logo", src: "/logos/slack.svg" },
    { label: "Cadence", type: "icon", icon: Calendar, bg: "linear-gradient(135deg,#ffa84a,#fc8817)" },
  ];

export const BrainOrb = ({ label = <>Company<br />Brain</> }: { label?: ReactNode }) => (
  <OrbGraphic nodes={nodes} label={label} glyph={<>
            <path d="M32 6C24 3 14 6 11 15C6 17 5 24 9 29C6 34 9 42 16 43C18 50 27 53 32 49C37 53 46 50 48 43C55 42 58 34 55 29C59 24 58 17 53 15C50 6 40 3 32 6Z" fill="rgba(255,255,255,0.16)" stroke="#fff" strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M32 7V50" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
            <g stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M32 15C27 15 25 19 28 22" /><path d="M22 13C19 16 20 20 23 21" /><path d="M14 20C11 23 13 28 17 28" /><path d="M20 30C16 31 16 37 21 38" /><path d="M32 28C28 28 26 32 29 35" /><path d="M32 40C28 40 27 44 30 46" />
              <path d="M32 15C37 15 39 19 36 22" /><path d="M42 13C45 16 44 20 41 21" /><path d="M50 20C53 23 51 28 47 28" /><path d="M44 30C48 31 48 37 43 38" /><path d="M32 28C36 28 38 32 35 35" /><path d="M32 40C36 40 37 44 34 46" />
            </g>
  </>} />
);
