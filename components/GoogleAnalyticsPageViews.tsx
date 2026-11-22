"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    ourMomentTrackPageView?: (pageTitle: string, pagePath: string) => void;
  }
}

export default function GoogleAnalyticsPageViews() {
  const pathname = usePathname();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname) return;

    if (previousPath.current === null) {
      previousPath.current = pathname;
      return;
    }

    if (previousPath.current === pathname) return;

    previousPath.current = pathname;
    window.ourMomentTrackPageView?.(document.title, pathname);
  }, [pathname]);

  return null;
}
