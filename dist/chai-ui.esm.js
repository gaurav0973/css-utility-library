// src/core/02-parser.js
function parse(cssStringClass) {
  if (!cssStringClass) {
    return [];
  }
  if (typeof cssStringClass !== "string") {
    return [];
  }
  return cssStringClass.trim().split(/\s+/).filter(Boolean);
}

// src/utilities/spacing.js
function spacing(token) {
  const match = token.match(
    /^(p|m|px|py|mx|my|gap|kinare-se|kinare-x-se|kinare-y-se|bahar-se|upar-se|niche-se|daaye-se|baaye-se|fasla)-(\d+)$/
  );
  if (!match) {
    return null;
  }
  const kind = match[1];
  const value = Number(match[2]) * 4 + "px";
  if (kind === "p")
    return {
      padding: value
    };
  if (kind === "kinare-se")
    return {
      padding: value
    };
  if (kind === "m")
    return {
      margin: value
    };
  if (kind === "bahar-se")
    return {
      margin: value
    };
  if (kind === "px")
    return {
      paddingLeft: value,
      paddingRight: value
    };
  if (kind === "kinare-x-se")
    return {
      paddingLeft: value,
      paddingRight: value
    };
  if (kind === "py")
    return {
      paddingTop: value,
      paddingBottom: value
    };
  if (kind === "kinare-y-se")
    return {
      paddingTop: value,
      paddingBottom: value
    };
  if (kind === "mx")
    return {
      marginLeft: value,
      marginRight: value
    };
  if (kind === "baaye-se")
    return {
      marginLeft: value
    };
  if (kind === "daaye-se")
    return {
      marginRight: value
    };
  if (kind === "my")
    return {
      marginTop: value,
      marginBottom: value
    };
  if (kind === "upar-se")
    return {
      marginTop: value
    };
  if (kind === "niche-se")
    return {
      marginBottom: value
    };
  if (kind === "gap")
    return {
      gap: value
    };
  if (kind === "fasla")
    return {
      gap: value
    };
  return null;
}

// src/utilities/layout.js
var map = {
  flex: {
    display: "flex"
  },
  lacheela: {
    display: "flex"
  },
  "flex-col": {
    flexDirection: "column"
  },
  "lacheela-kolam": {
    flexDirection: "column"
  },
  "items-center": {
    alignItems: "center"
  },
  "saman-beech": {
    alignItems: "center"
  },
  "justify-center": {
    justifyContent: "center"
  },
  "beech-mein": {
    justifyContent: "center"
  },
  "justify-between": {
    justifyContent: "space-between"
  },
  "dono-kinare": {
    justifyContent: "space-between"
  }
};
function layout(token) {
  return map[token] || null;
}

// src/theme/theme.js
var theme = {
  colors: {
    chai: "#8b5e3c",
    cream: "#f6e7d0",
    masala: "#5a3d2b",
    white: "#ffffff"
  },
  border: {
    base: "#d9c3a5"
  },
  effects: {
    chaiShadow: "0 12px 24px rgba(90, 61, 43, 0.22)",
    softShadow: "0 6px 16px rgba(90, 61, 43, 0.12)"
  }
};

// src/utilities/colors.js
var aliases = {
  "pichhe-chai": "bg-chai",
  "pichhe-cream": "bg-cream",
  "pichhe-masala": "bg-masala",
  "likhawat-chai": "text-chai",
  "likhawat-masala": "text-masala",
  "likhawat-safed": "text-white"
};
function colors(token) {
  const normalizedToken = aliases[token] || token;
  const bgMatch = normalizedToken.match(/^bg-(chai|cream|masala)$/);
  if (bgMatch) {
    return {
      backgroundColor: theme.colors[bgMatch[1]]
    };
  }
  const textMatch = normalizedToken.match(/^text-(chai|masala|white)$/);
  if (textMatch) {
    return {
      color: theme.colors[textMatch[1]]
    };
  }
  return null;
}

// src/utilities/typography.js
var map2 = {
  "text-sm": { fontSize: "14px" },
  "akshar-chhota": { fontSize: "14px" },
  "text-base": { fontSize: "16px" },
  "akshar-samanya": { fontSize: "16px" },
  "text-lg": { fontSize: "18px" },
  "akshar-bada": { fontSize: "18px" },
  "text-xl": { fontSize: "20px" },
  "akshar-xl": { fontSize: "20px" },
  "font-light": { fontWeight: "300" },
  "font-patla": { fontWeight: "300" },
  "font-bold": { fontWeight: "700" },
  "font-mota": { fontWeight: "700" },
  "text-center": { textAlign: "center" },
  "likhawat-beech": { textAlign: "center" },
  "text-left": { textAlign: "left" },
  "likhawat-baaye": { textAlign: "left" },
  "text-right": { textAlign: "right" },
  "likhawat-daaye": { textAlign: "right" }
};
function typography(token) {
  return map2[token] || null;
}

// src/utilities/border.js
var map3 = {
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
  }
};
function border(token) {
  return map3[token] || null;
}

// src/utilities/effects.js
var map4 = {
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
    WebkitBackdropFilter: "blur(8px)"
  }
};
function effects(token) {
  return map4[token] || null;
}

// src/utilities/size.js
var map5 = {
  "w-full": {
    width: "100%"
  },
  "chaudai-poori": {
    width: "100%"
  },
  "h-full": {
    height: "100%"
  },
  "unchai-poori": {
    height: "100%"
  },
  "w-screen": {
    width: "100vw"
  },
  "chaudai-screen": {
    width: "100vw"
  },
  "h-screen": {
    height: "100vh"
  },
  "unchai-screen": {
    height: "100vh"
  }
};
function size(token) {
  return map5[token] || null;
}

// src/utilities/display.js
var map6 = {
  block: { display: "block" },
  dikhao: { display: "block" },
  hidden: { display: "none" },
  chhupao: { display: "none" }
};
function display(token) {
  return map6[token] || null;
}

// src/core/03-resolver.js
function resolve(token) {
  return spacing(token) || layout(token) || colors(token) || typography(token) || border(token) || effects(token) || size(token) || display(token) || null;
}

// src/core/04-apply.js
function applyStyles(el, styles) {
  Object.assign(el.style, styles);
}

// src/core/01-engine.js
function init() {
  const elements = document.querySelectorAll("[chaiCss]");
  elements.forEach((el) => {
    const tokens = parse(el.getAttribute("chaiCss") || "");
    tokens.forEach((token) => {
      const styles = resolve(token);
      if (styles)
        applyStyles(el, styles);
    });
  });
}

// src/index.js
document.addEventListener("DOMContentLoaded", () => {
  init();
});
//# sourceMappingURL=chai-ui.esm.js.map
