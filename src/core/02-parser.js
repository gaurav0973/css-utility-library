// "p-4 bg-chai" → ["p-4", "bg-chai"]
export function parse(str) {
  return str.split(" ").filter(Boolean);
}