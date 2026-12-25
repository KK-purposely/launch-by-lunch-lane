import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// The pages use the Tailwind v3 gradient names (bg-gradient-to-r, ...). Registering them as
// background images keeps a base color such as bg-card or bg-primary alongside the gradient.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "bg-image": [{ "bg-gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"] }],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
