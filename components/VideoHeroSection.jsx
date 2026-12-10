"use client";
import { useEffect, useRef, useState } from "react";
import { useT } from "@/lib/i18n/client";

export default function VideoHeroSection() {
  const t = useT("home");
  const sectionRef = useRef(null);
  // The video is ~33MB. Only attach its source when the section gets close to the
  // viewport, so it doesn't compete with the hero images on first load.
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setLoad(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        relative
        w-full
        overflow-hidden
        h-[40dvh]
        sm:h-[600px]
        sm:px-6
        lg:h-[800px]
        lg:px-8
        xl:h-[1000px]
        min-h-[300px]
      "
    >
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload={load ? "auto" : "none"}
        src={load ? "/video.mp4" : undefined}
      >
        {t.video_hero_alt}
      </video>

      {/* Optional Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />
    </section>
  );
}
