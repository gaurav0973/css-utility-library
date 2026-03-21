import { theme } from "../theme/theme.js";

const map = {
  "border": { 
    border: `1px solid ${theme.border.base}` 
  },
  "kinara-rekha": { 
    border: `1px solid ${theme.border.base}` 
  },
  "rounded": { 
    borderRadius: "8px" 
  },
  "gol-kinara": { 
    borderRadius: "8px" 
  },
  "rounded-2": { 
    borderRadius: "12px" 
  },
  "gol-kinara-2": { 
    borderRadius: "12px" 
  },
  "rounded-full": { 
    borderRadius: "9999px" 
  },
  "poora-gola": { 
    borderRadius: "9999px" 
  },
};

export function border(token) {
  return map[token] || null;
}
