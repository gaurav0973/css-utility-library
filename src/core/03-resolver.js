import { spacing } from "../utilities/spacing.js";
import { layout } from "../utilities/layout.js";
import { colors } from "../utilities/colors.js";
import { typography } from "../utilities/typography.js";
import { border } from "../utilities/border.js";
import { effects } from "../utilities/effects.js";
import { size } from "../utilities/size.js";
import { display } from "../utilities/display.js";

// Kaunsi utility kis function ko handle karegi?”
export function resolve(token) {
  return (
    spacing(token) || layout(token) || colors(token) ||
    typography(token) || border(token) || effects(token) ||
    size(token) || display(token) || null
  );
}
