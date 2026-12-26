"use client";

import { useEffect } from "react";

export function SiteBoot() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = `/site.js?boot=${Date.now()}`;
    script.async = false;
    document.body.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);

  return null;
}
