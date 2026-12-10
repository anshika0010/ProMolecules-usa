"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Preloader from "./Preloader";

// The page is always rendered (and server-rendered) underneath; the preloader is only a
// full-screen overlay on top for 800ms. Previously the page was swapped out for the loader,
// so nothing (HTML, images, video) could start loading until the timer ended, and the
// server HTML contained only the loader. The look is the same: loader for 800ms, then page.
export default function PreloaderWrapper({ children }) {
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true); // show loader on route change

    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [pathname]); // 🔥 runs on every page change

  return (
    <>
      {children}
      {loading && (
        <div className="fixed inset-0 z-[9999] overflow-hidden bg-black">
          <Preloader />
        </div>
      )}
    </>
  );
}
