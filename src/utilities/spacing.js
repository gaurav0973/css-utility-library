export function spacing(token) {
  if (token.startsWith("p-")) {
    const value = token.split("-")[1];
    return {
      padding: value * 4 + "px"
    };
  }

  return null;
}