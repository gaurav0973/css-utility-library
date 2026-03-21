import { theme } from "../theme/theme.js";

const aliases = {
  "pichhe-chai": "bg-chai",
  "pichhe-cream": "bg-cream",
  "pichhe-masala": "bg-masala",
  "likhawat-chai": "text-chai",
  "likhawat-masala": "text-masala",
  "likhawat-safed": "text-white",
};

export function colors(token) {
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
