const map = {
  flex: { 
    display: "flex" 
  },
  lacheela: { 
    display: "flex" 
  },
  "flex-col": { 
    flexDirection: "column" 
  },
  "lacheela-kolam": { 
    flexDirection: "column" 
  },
  "items-center": { 
    alignItems: "center" 
  },
  "saman-beech": { 
    alignItems: "center" 
  },
  "justify-center": { 
    justifyContent: "center" 
  },
  "beech-mein": { 
    justifyContent: "center" 
  },
  "justify-between": { 
    justifyContent: "space-between" 
  },
  "dono-kinare": { 
    justifyContent: "space-between" 
  },
};

export function layout(token) {
  return map[token] || null;
}
