"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { GymLoader } from "@/components/gym-loader";

export function RouteLoader() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);

  // Hide loader when the new route is ready
  useEffect(() => {
    setLoading(false);
  }, [pathname]);

  // Detect clicks on internal navigation links
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;

      if (!(target instanceof Element)) return;

      const link = target.closest("a");

      if (!link || link.target === "_blank" || link.hasAttribute("download")) {
        return;
      }

      try {
        const url = new URL(link.href);

        if (url.origin !== window.location.origin) return;

        const current = window.location.pathname + window.location.search;

        const destination = url.pathname + url.search;

        if (current === destination) return;

        setLoading(true);
      } catch {
        return;
      }
    };

    document.addEventListener("click", handleClick, true);

    return () => {
      document.removeEventListener("click", handleClick, true);
    };
  }, []);

  if (!loading) return null;

  return <GymLoader />;
}
