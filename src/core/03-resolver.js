import { spacing } from "../utilities/spacing.js";

// Kaunsi utility kis function ko handle karegi?”
export function resolve(token) {
  return (
    spacing(token) || null
  );
}