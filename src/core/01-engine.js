import { parse } from "./02-parser.js";
import { resolve } from "./03-resolver.js";
import { applyStyles } from "./04-apply.js";

export function init() {
  // 1. sare css applied ellements ko pick karo
  const elements = document.querySelectorAll("[chaiCss]");

  elements.forEach((el) => {
    // 2. "kinare-se-4 gol-kinara" => ["kinare-se-4", "gol-kinara"]
    const tokens = parse(el.getAttribute("chaiCss") || "");

    // 3. harr tokean ka matlab kya hai?
    tokens.forEach((token) => {
      // 4. kaun si utility kisko handover karni hai?
      const styles = resolve(token);

      if (styles)
        // 5. apply the css
        applyStyles(el, styles);
    });
  });
}
