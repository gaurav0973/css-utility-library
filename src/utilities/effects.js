import { theme } from "../theme/theme.js";

const map = {
  "chai-shadow": { 
    boxShadow: theme.effects.chaiShadow 
  },
  "chai-parchai": { 
    boxShadow: theme.effects.chaiShadow 
  },
  "soft-shadow": { 
    boxShadow: theme.effects.softShadow 
  },
  "halki-parchai": { 
    boxShadow: theme.effects.softShadow 
  },
  "sheesha-chai": {
    backgroundColor: "rgba(246, 231, 208, 0.45)",
    border: `1px solid ${theme.border.base}`,
    backdropFilter: "blur(8px)",
    WebkitBackdropFilter: "blur(8px)",
  },
};

export function effects(token) {
  return map[token] || null;
}
