const map = {
  block: { display: "block" },
  dikhao: { display: "block" },
  hidden: { display: "none" },
  chhupao: { display: "none" },
};

export function display(token) {
  return map[token] || null;
}
