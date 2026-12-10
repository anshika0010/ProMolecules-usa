"use client";
import Image from "next/image";
import { useT } from "@/lib/i18n/client";
import englishHome from "@/language/English/home.json";

// Tape text is brand copy: always show the global (English) version, whatever the country/language.
const TAPE_ITEMS = Object.values(englishHome.warning_tape_section?.tape_text || {});

export default function WarningTape() {
  const t = useT("home").warning_tape_section || {};
  const items = TAPE_ITEMS;
  return (
<section className="relative min-h-[320px] sm:min-h-[600px] lg:min-h-[530px] max-w-9xl mx-auto bg-black overflow-hidden">

  {/* ================= MOBILE UI ================= */}
  <div className="md:hidden flex flex-col px-3 md:px-4 py-2 space-y-8">



    {/* Tape */}
    <div className="relative left-1/2 w-100 md:w-[150vw] -translate-x-1/2 rotate-[-5deg] md:mt-0 mt-2">
      <Tape items={items} />
    </div>

    <div className="relative left-1/2 w-100 md:w-[150vw] -translate-x-1/2 rotate-[5deg] md:mt-0 mt-1">
      <Tape items={items} reverse />
    </div>

    {/* Bottom Content */}
    <div className="text-center">
      <p className="text-red-600 font-bold text-xl text-base mb-1 ">
        {t.mobile?.safety_heading}
      </p>
      <p className="global-text-style  leading-relaxed">
        {t.mobile?.safety_text}
      </p>
    </div>

  </div>

  {/* ================= DESKTOP UI ================= */}
  <div className="hidden md:block">

    {/* Top Right Text */}
    <div className="absolute top-40 right-8 lg:top-50 lg:right-30 max-w-md text-right z-20">
      <h4 className="text-red-600 font-bold text-xl text-base  ">
        {t.desktop?.crisis_heading}
      </h4>
      <p className="global-text-style  text-white/70 leading-relaxed">
        {t.desktop?.crisis_text}
      </p>
    </div>

    {/* Bottom Left Text */}
    <div className="absolute bottom-30 left-40 max-w-md z-20">
      <p className="text-red-600 font-bold text-xl text-base mb-1 ">
        {t.desktop?.safety_heading}
      </p>
      <p className="global-text-style text-white/70 leading-relaxed">
        {t.desktop?.safety_text}
      </p>
    </div>

    {/* Tapes */}
    <div className="absolute left-1/2 top-[30%] w-[150%] -translate-x-1/2 rotate-[-5deg]">
      <Tape items={items} />
    </div>

    <div className="absolute left-1/2 top-[50%] w-[150%] -translate-x-1/2 rotate-[5deg]">
      <Tape items={items} reverse />
    </div>

  </div>
</section>
  );
}

/* Tape Component */
function Tape({ items, reverse = false }) {
  return (
    // dir="ltr": the marquee math assumes the text starts at the left edge. On RTL sites
    // (Arabic, Farsi) it would start at the right and leave empty tape behind as it scrolls.
    <div
      dir="ltr"
      className="
        relative 
        h-14 sm:h-16 lg:h-20 
        overflow-hidden 
        bg-[url('/promolecules-tape.webp')]
        bg-cover 
        bg-center
        shadow-[0_10px_30px_rgba(255,0,0,0.25)]
      "
    >
      {/* Optional dark overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Marquee */}
      <div
        className={`relative z-10 flex h-full w-max items-center whitespace-nowrap 
        font-extrabold tracking-widest uppercase text-white
        text-xs sm:text-sm lg:text-base
        ${
          reverse
            ? "animate-[marquee_72s_linear_infinite_reverse]"
            : "animate-[marquee_72s_linear_infinite]"
        }`}
      >
        <TapeText items={items} />
        <TapeText items={items} />
      </div>
    </div>
  );
}

// Each half of the marquee must be wider than the tape itself (desktop tape is 150% of the
// viewport), otherwise the end of the text scrolls into view and the tape looks empty.
const TAPE_REPEAT = 8;

function TapeText({ items }) {
  const repeated = Array.from({ length: TAPE_REPEAT }, () => items).flat();
  return (
    <div aria-hidden="true" className="warning-tape-text flex shrink-0 creepster-regular text-base sm:text-lg lg:text-2xl font-bold gap-8 sm:gap-12 lg:gap-16 px-6 sm:px-8 lg:px-10">
      {repeated.map((item, i) => (
        <span key={i}>{item}</span>
      ))}
    </div>
  );
}
