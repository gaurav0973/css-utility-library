const map = {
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
  "likhawat-daaye": { textAlign: "right" },
};

export function typography(token) {
  return map[token] || null;
}
