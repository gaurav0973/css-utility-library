export function spacing(token) {
  const match = token.match(
    /^(p|m|px|py|mx|my|gap|kinare-se|kinare-x-se|kinare-y-se|bahar-se|upar-se|niche-se|daaye-se|baaye-se|fasla)-(\d+)$/,
  );

  if (!match) {
    return null;
  }

  const kind = match[1];
  const value = Number(match[2]) * 4 + "px";

  if (kind === "p") 
    return { 
      padding: value 
    };
  if (kind === "kinare-se") 
    return { 
      padding: value 
    };
  if (kind === "m") 
    return { 
      margin: value 
    };
  if (kind === "bahar-se") 
    return { 
      margin: value 
    };
  if (kind === "px") 
    return { 
        paddingLeft: value, 
        paddingRight: value 
    };
  if (kind === "kinare-x-se")
    return { 
      paddingLeft: value, 
      paddingRight: value 
    };
  if (kind === "py") 
    return { 
        paddingTop: value, 
        paddingBottom: value 
    };
  if (kind === "kinare-y-se")
    return { 
      paddingTop: value, 
      paddingBottom: value 
    };
  if (kind === "mx") 
    return { 
      marginLeft: value, 
      marginRight: value 
    };
  if (kind === "baaye-se") 
    return { 
      marginLeft: value 
    };
  if (kind === "daaye-se") 
    return { 
        marginRight: value 
      };
  if (kind === "my") 
    return { 
      marginTop: value, 
      marginBottom: value 
    };
  if (kind === "upar-se") 
    return { 
      marginTop: value 
    };
  if (kind === "niche-se") 
    return { 
      marginBottom: value 
    };
  if (kind === "gap") 
    return { 
      gap: value 
    };
  if (kind === "fasla") 
    return { 
      gap: value 
    };

  return null;
}
