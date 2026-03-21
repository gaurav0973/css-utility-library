// "p-4 bg-chai" → ["p-4", "bg-chai"]
export function parse(cssStringClass) {
  if (!cssStringClass) {
    return [];
  }
  if (typeof cssStringClass !== "string") {
    return [];
  }
  return cssStringClass.trim().split(/\s+/).filter(Boolean);
}
