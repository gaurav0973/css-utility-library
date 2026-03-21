const map = {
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
  },
};

export function size(token) {
  return map[token] || null;
}
