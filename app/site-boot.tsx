"use client";

import { useEffect } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function SiteBoot() {
  useEffect(() => {
    document.documentElement.setAttribute("data-base", basePath);
    const script = document.createElement("script");
    script.src = `${basePath}/site.js?boot=${Date.now()}`;
    script.async = false;
    document.body.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);

  return null;
}
