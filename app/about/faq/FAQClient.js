// app/about/faq/FAQClient.js  ← yeh nayi file banao same folder mein
"use client";
import ComparisonSection from "@/components/about/ComparisonSection";
import FAQSection from "@/components/about/FAQSection";
import Image from "next/image";
import { useT } from "@/lib/i18n/client";
import Highlight from "@/lib/i18n/Highlight";

export default function FAQClient({ jsonld }) {
  const t = useT("about").faqSection?.faqHero || {};
  // "FAQ" is a short decorative word, but some translations are long phrases
  // (e.g. Russian), so long titles get a smaller scale to avoid wrapping into huge blocks.
  const shortTitle = (t.faqTitle || "").length <= 4;
  const faqTitleSize = shortTitle
    ? "text-7xl sm:text-8xl md:text-[140px] lg:text-[200px] leading-none"
    : "text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-normal";
  return (
    <>
      {jsonld && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonld }}
        />
      )}
      <section className="relative max-w-full mx-auto min-h-[50vh] lg:min-h-[100vh] overflow-hidden text-white lg:pt-1 sm:mt-0">
        {/* Background Image */}
        <Image
          src={t.backgroundImage}
          alt={t.backgroundAlt}
          fill
          className="absolute inset-0 w-full h-full object-fit"
        />

        {/* Content */}
        {/* Intro and FAQ title are both in normal flow (no absolute positioning), so they
            can never overlap: the intro is centred vertically, the FAQ block sits below it. */}
        <div className="relative z-10 px-6 py-6 max-w-9xl mx-auto flex flex-col gap-8 md:gap-6 min-h-[50vh] lg:min-h-[100vh]">
          <div className="grid md:grid-cols-2 gap-10 items-center my-auto">
            {/* LEFT CONTENT */}
            <div>
              <h1 className="text-2xl md:text-4xl lg:text-5xl creepster-regular">
                <Highlight text={t.heading} phrases={[t.headingHighlight]} />
              </h1>

              <p className="mt-6 text-gray-300 anton-regular font-semibold text-xs md:text-base max-w-2xl leading-relaxed uppercase">
                {t.description}
              </p>
            </div>
          </div>

          {/* Bottom FAQ Subtitle */}
          <div className="self-end text-end md:pe-10 max-w-full md:max-w-[60%]">
            <h3 className={`${faqTitleSize} creepster-regular text-red-600 opacity-90 break-words`}>
              {t.faqTitle}
            </h3>
            <h3 className="mt-4 md:mt-5 text-base md:text-4xl anton-regular font-bold uppercase">
              {t.faqSubtitle}
            </h3>
            <p className="text-gray-400 text-xs lg:text-md font-bold anton-regular uppercase tracking-wide">
              {t.faqDescription}
            </p>
          </div>
        </div>
      </section>
      <FAQSection />
      <ComparisonSection />
    </>
  );
}
