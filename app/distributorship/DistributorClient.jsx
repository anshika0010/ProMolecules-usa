"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  BicepsFlexed,
  FileText,
  Plus,
  Timer,
  X,
  Zap,
} from "lucide-react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { useT } from "@/lib/i18n/client";
import { COUNTRIES } from "@/lib/countries";

const heading = "font-[family-name:var(--font-anton)] uppercase leading-[0.95]";

/** "35" -> "35-SERVING", "60 capsules" -> "60 CAPSULES" */
function servingLabel(size, word) {
  if (!size) return "";
  return /^\d+$/.test(String(size).trim()) ? `${size}-${word}` : size;
}

function SectionLabel({ children }) {
  return (
    <div className="inline-block">
      <span className="block h-[3px] w-8 bg-red-600 mb-2" />
      <h2 className={`${heading} text-lg sm:text-xl text-white tracking-wide`}>
        {children}
      </h2>
    </div>
  );
}

export default function DistributorClient({ products = [] }) {
  const t = useT("distributor");
  const categories = useT("product").categories || [];
  const hero = t.hero || {};
  const pt = t.products || {};
  const brochure = t.brochure || {};
  const claim = t.claim || {};
  const form = t.form || {};

  const categoryLabel = (value) =>
    categories.find((c) => c.value === value)?.label || value;

  const [selected, setSelected] = useState([]);
  const toggle = (name) =>
    setSelected((s) =>
      s.includes(name) ? s.filter((n) => n !== name) : [...s, name],
    );

  const [activeProduct, setActiveProduct] = useState(null);

  const trackRef = useRef(null);
  const scroll = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("[data-card]");
    const step = card ? card.offsetWidth + 16 : el.clientWidth;
    const rtl = getComputedStyle(el).direction === "rtl";
    el.scrollBy({ left: dir * (rtl ? -1 : 1) * step, behavior: "smooth" });
  };

  return (
    <div className="bg-black text-white">
      {/* ── HERO ── */}
      <section className="relative max-w-[1600px] mx-auto min-h-[520px] sm:min-h-[600px] lg:min-h-[680px] flex items-center overflow-hidden">
        <Image
          src="/distrubutership-img.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent rtl:bg-gradient-to-l" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-xl">
            <p className="flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-gray-200">
              <span className="flex gap-[3px]">
                <span className="w-[3px] h-3 bg-red-600" />
                <span className="w-[3px] h-3 bg-red-600" />
                <span className="w-[3px] h-3 bg-red-600" />
              </span>
              {hero.eyebrow}
            </p>

            <h1 className={`${heading} mt-4 text-5xl sm:text-7xl lg:text-8xl`}>
              <span className="block text-white">{hero.titleLine1}</span>
              <span className="block text-red-600">{hero.titleLine2}</span>
            </h1>

            <p className="mt-4 max-w-sm text-sm sm:text-base text-gray-300">
              {hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#apply"
                className="bg-red-600 hover:bg-red-700 transition-colors px-6 py-3 text-xs font-bold uppercase tracking-widest"
              >
                {hero.applyNow}
              </a>
              <Link
                href="/product"
                className="border border-white/30 bg-black/60 hover:border-red-600 hover:text-red-500 transition-colors px-6 py-3 text-xs font-bold uppercase tracking-widest"
              >
                {hero.exploreProducts}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── RED BANNER ── */}
      <a
        href="#apply"
        className="group block bg-red-600 hover:bg-red-700 transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 flex items-center justify-center gap-4 sm:gap-6">
          <span className="text-sm sm:text-xl font-extrabold uppercase tracking-wide text-center">
            {t.banner}
          </span>
          <ArrowRight
            className="w-8 sm:w-14 h-6 sm:h-8 shrink-0 transition-transform group-hover:translate-x-2 rtl:rotate-180 rtl:group-hover:-translate-x-2"
            strokeWidth={1.5}
          />
        </div>
      </a>

      {/* ── OUR PRODUCTS ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="flex items-end justify-between mb-6 sm:mb-8">
          <SectionLabel>{pt.heading}</SectionLabel>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label={pt.prev}
              className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors"
            >
              <ChevronLeft size={18} className="rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label={pt.next}
              className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors"
            >
              <ChevronRight size={18} className="rtl:rotate-180" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {products.map((p) => {
            const isAdded = selected.includes(p.name);
            return (
              <article
                key={p.slug}
                data-card
                className="snap-start shrink-0 w-[75%] xs:w-[60%] sm:w-[calc((100%-1rem)/2)] md:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)] border border-white/15 bg-[#0b0b0b] flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setActiveProduct(p)}
                  aria-label={p.name}
                  className="relative block w-full aspect-[4/3] bg-gradient-to-b from-[#1a1a1a] to-black overflow-hidden cursor-pointer"
                >
                  <Image
                    src={p.featuredimg}
                    alt={p.name}
                    fill
                    sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 75vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </button>

                <div
                  className="p-3 sm:p-4 flex-1 cursor-pointer"
                  onClick={() => setActiveProduct(p)}
                >
                  <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    {categoryLabel(p.category)}
                  </p>
                  <h3 className={`${heading} mt-1 text-lg sm:text-xl text-white truncate`}>
                    {p.name}
                  </h3>
                  <p className="mt-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    {servingLabel(p.servings?.[0]?.size, pt.serving)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => toggle(p.name)}
                  aria-pressed={isAdded}
                  className={`border-t border-white/15 px-3 sm:px-4 py-3 flex items-center justify-between text-[11px] sm:text-xs font-extrabold uppercase tracking-wider transition-colors ${
                    isAdded ? "bg-red-600 text-white" : "hover:bg-white/5"
                  }`}
                >
                  {isAdded ? pt.added : pt.addToEnquiry}
                  {isAdded ? <Check size={16} /> : <Plus size={16} />}
                </button>
              </article>
            );
          })}
        </div>

        {activeProduct && (
          <ProductModal
            product={activeProduct}
            category={categoryLabel(activeProduct.category)}
            description={pt.details?.[activeProduct.slug] || activeProduct.description}
            isAdded={selected.includes(activeProduct.name)}
            onToggle={() => toggle(activeProduct.name)}
            onClose={() => setActiveProduct(null)}
            pt={pt}
          />
        )}

        {/* ── BROCHURE BAR ── */}
        <div className="mt-8 sm:mt-10 border border-white/15 bg-[#0b0b0b] px-4 sm:px-5 py-4 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 shrink-0 bg-white text-black flex items-center justify-center">
              <FileText size={18} />
            </span>
            <div>
              <p className="text-xs sm:text-sm font-extrabold uppercase tracking-wide">
                {brochure.title}
              </p>
              <p className="text-[10px] sm:text-xs text-gray-400">
                {brochure.subtitle}
              </p>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <a
              href={brochure.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 border border-white/30 hover:border-white px-3 py-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <ExternalLink size={13} /> {brochure.view}
            </a>
            <a
              href={brochure.href}
              download
              className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 px-3 py-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <Download size={13} /> {brochure.download}
            </a>
          </div>
        </div>
      </section>

      {/* ── OUR CLAIM ── */}
      <section className="relative max-w-[1600px] mx-auto overflow-hidden">
        <Image
          src="/fatherofinsane.webp"
          alt=""
          width={400}
          height={416}
          className="pointer-events-none absolute end-0 top-1/2 -translate-y-1/2 w-[60%] max-w-[560px] h-auto opacity-15"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <SectionLabel>{claim.eyebrow}</SectionLabel>
          <div className="mt-6 flex flex-col lg:flex-row lg:items-end gap-6 lg:gap-10">
            <h2 className={`${heading} text-[2.5rem] xs:text-5xl sm:text-7xl lg:text-8xl lg:shrink-0`}>
              <span className="block">{claim.titleLine1}</span>
              <span className="block">
                {claim.titleLine2Start}{" "}
                <span className="text-red-600">{claim.titleLine2Highlight}</span>
              </span>
            </h2>
            <p className="global-text-style normal-case lg:pb-3 max-w-xl">
              {claim.text}
            </p>
          </div>
        </div>
      </section>

      {/* ── THE BIOLOGICAL SHIFT ── */}
      <BiologicalShift shift={t.shift || {}} />

      {/* ── WHAT OUR PARTNERS SAY ── */}
      <PartnerTestimonials data={t.testimonials || {}} />

      {/* ── REAL VOICES (VIDEOS) ── */}
      <AthleteVideos data={t.videos || {}} />

      {/* ── APPLY FORM ── */}
      <EnquiryForm form={form} products={products} selected={selected} onToggle={toggle} />

      {/* ── FAQ ── */}
      <DistributorFaq data={t.faq || {}} />
    </div>
  );
}

function ProductModal({ product, category, description, isAdded, onToggle, onClose, pt }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-black text-white shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 sm:px-6 py-4 sm:py-5">
          <h3
            id="product-modal-title"
            className={`${heading} text-2xl sm:text-4xl text-white`}
          >
            {product.name}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={pt.close}
            className="shrink-0 text-gray-400 hover:text-white transition-colors"
          >
            <X size={22} />
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-5 sm:gap-7 p-5 sm:p-6">
          <div className="relative w-full sm:w-[45%] shrink-0 aspect-[4/3] rounded-xl border border-white/30 overflow-hidden bg-gradient-to-b from-[#1a1a1a] to-black">
            <Image
              src={product.featuredimg}
              alt={product.name}
              fill
              sizes="(min-width:640px) 300px, 90vw"
              className="object-cover"
            />
          </div>

          <div className="flex-1 flex flex-col justify-center">
            <p className="text-base sm:text-lg font-semibold uppercase tracking-wide">
              {category}
            </p>
            <p className="mt-2 text-sm text-gray-300 leading-relaxed">
              {description}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onToggle}
                aria-pressed={isAdded}
                className="flex items-center gap-1.5 rounded-md bg-red-600 hover:bg-red-700 px-4 py-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-colors"
              >
                {isAdded ? <Check size={14} /> : null}
                {isAdded ? pt.added : pt.addToEnquiry}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-white/30 hover:border-white px-4 py-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-colors"
              >
                {pt.backToRange}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DistributorFaq({ data }) {
  const items = data.items || [];
  const [open, setOpen] = useState(0);
  if (!items.length) return null;

  return (
    <section className="bg-black max-w-[1600px] mx-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-14">
        {/* Left: heading + CTA */}
        <div className="lg:sticky lg:top-28 self-start">
          <p className="flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-gray-200">
            <span className="flex gap-[3px]">
              <span className="w-[3px] h-3 bg-red-600" />
              <span className="w-[3px] h-3 bg-red-600" />
              <span className="w-[3px] h-3 bg-red-600" />
            </span>
            {data.eyebrow}
          </p>
          <h2 className={`${heading} mt-4 text-5xl sm:text-7xl lg:text-8xl`}>
            <span className="block">{data.titleLine1}</span>
            <span className="block text-red-600">{data.titleLine2}</span>
          </h2>
          <p className="mt-3 max-w-sm text-[11px] sm:text-xs text-gray-300 capitalize leading-relaxed">
            {data.subtitle}
          </p>

          {data.ctaTitle && (
            <div className="mt-10 rounded-md border border-white/15 border-l-4 border-l-red-600 bg-[#111] p-5 sm:p-6 max-w-md">
              <p className="text-sm text-gray-300">{data.ctaTitle}</p>
              <p className={`${heading} mt-1 text-2xl sm:text-3xl`}>{data.ctaText}</p>
              <a
                href="#apply"
                className="mt-4 inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 transition-colors px-5 py-2.5 rounded-md text-xs font-bold uppercase tracking-wider"
              >
                {data.ctaButton} <ArrowRight size={14} />
              </a>
            </div>
          )}
        </div>

        {/* Right: accordion */}
        <div className="lg:mt-24 space-y-3">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className={`rounded-md border transition-colors ${
                  isOpen ? "border-red-600 bg-[#111]" : "border-white/15 bg-[#0b0b0b] hover:border-white/30"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  aria-controls={`d-faq-${i}`}
                  className="w-full flex items-center gap-4 text-left px-5 py-4"
                >
                  <span className={`${heading} text-xl text-red-600 w-7 shrink-0`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-sm sm:text-base font-semibold">{item.q}</span>
                  <Plus
                    size={18}
                    className={`shrink-0 transition-transform duration-300 ${isOpen ? "rotate-45 text-red-600" : ""}`}
                  />
                </button>
                <div
                  id={`d-faq-${i}`}
                  className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 pl-16 text-sm text-gray-400 leading-relaxed">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const SHIFT_ICONS = [Zap, BicepsFlexed, Timer];

function BiologicalShift({ shift }) {
  const steps = shift.steps || [];

  return (
    <section className="relative max-w-[1600px] mx-auto overflow-hidden">
      {/* Background athlete, faded into black */}
      <div className="pointer-events-none absolute inset-y-0 end-0 w-full md:w-[60%]">
        <Image
          src="/promolecules-background.webp"
          alt=""
          fill
          sizes="60vw"
          className="object-cover object-top grayscale opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-black rtl:bg-gradient-to-l" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <SectionLabel>{shift.eyebrow}</SectionLabel>

        <h2 className={`${heading} mt-5 text-5xl sm:text-7xl lg:text-8xl`}>
          {shift.titleStart}{" "}
          <span className="text-red-600">{shift.titleHighlight}</span>{" "}
          {shift.titleEnd}
        </h2>
        <p className="mt-3 max-w-md text-[11px] sm:text-xs text-gray-400 capitalize leading-relaxed">
          {shift.subtitle}
        </p>

        <div className="mt-12 sm:mt-16 flex flex-col md:flex-row md:items-center">
          {steps.map((step, i) => {
            const Icon = SHIFT_ICONS[i % SHIFT_ICONS.length];
            return (
              <div key={i} className="contents">
                {i > 0 && (
                  <span
                    aria-hidden
                    className="self-center md:self-auto h-8 md:h-0 w-0 md:w-auto md:flex-1 md:min-w-6 border-s-2 md:border-s-0 md:border-t-2 border-dashed border-red-600"
                  />
                )}
                <article className="w-full md:w-[30%] md:max-w-[290px] shrink-0 rounded-3xl border border-white/15 bg-black/70 backdrop-blur-sm p-5 sm:p-6 min-h-[230px]">
                  <span className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center">
                    <Icon size={16} strokeWidth={2.5} />
                  </span>
                  <h3 className="mt-6 text-base sm:text-lg font-extrabold uppercase leading-tight">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] text-gray-300 capitalize leading-relaxed">
                    {step.text}
                  </p>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PartnerTestimonials({ data }) {
  const items = data.items || [];
  const trackRef = useRef(null);

  const scroll = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("[data-card]");
    const step = card ? card.offsetWidth + 24 : el.clientWidth;
    const rtl = getComputedStyle(el).direction === "rtl";
    el.scrollBy({ left: dir * (rtl ? -1 : 1) * step, behavior: "smooth" });
  };

  if (!items.length) return null;

  return (
    <section className="relative max-w-[1600px] mx-auto overflow-hidden">
      {/* Faded product in the background */}
      <Image
        src="/Promolecules/hydrapump2/hydrapump-liquid-glycerol.webp"
        alt=""
        width={700}
        height={700}
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[90%] max-w-[700px] h-auto grayscale opacity-15"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <SectionLabel>{data.eyebrow}</SectionLabel>

        <h2 className={`${heading} mt-5 text-5xl sm:text-7xl lg:text-8xl`}>
          <span className="block">{data.titleLine1}</span>
          <span className="block text-red-600">{data.titleLine2}</span>
        </h2>
        <p className="mt-3 max-w-md text-[11px] sm:text-xs text-gray-300 capitalize leading-relaxed">
          {data.subtitle}
        </p>

        <div className="mt-8 sm:mt-10 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label={data.prev}
            className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors"
          >
            <ChevronLeft size={18} className="rtl:rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label={data.next}
            className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors"
          >
            <ChevronRight size={18} className="rtl:rotate-180" />
          </button>
        </div>

        <div
          ref={trackRef}
          className="mt-6 sm:mt-8 flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, i) => {
            const rating = Math.max(0, Math.min(5, item.rating ?? 5));
            return (
              <figure
                key={i}
                data-card
                className="snap-start shrink-0 w-[85%] sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] rounded-xl border border-white/15 bg-black/80 backdrop-blur-sm p-5 sm:p-6 flex flex-col"
              >
                <div
                  className="flex gap-0.5 text-yellow-400 text-xs"
                  aria-label={`${rating} / 5`}
                >
                  {Array.from({ length: 5 }, (_, s) => (
                    <span key={s} className={s < rating ? "" : "text-white/20"}>
                      ★
                    </span>
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-xs sm:text-sm text-gray-200 leading-relaxed">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-5 pt-4 border-t border-white/10">
                  <p className="text-sm font-extrabold uppercase">{item.name}</p>
                  <p className="text-[11px] text-gray-400">
                    {[item.role, item.country].filter(Boolean).join(" - ")}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AthleteVideos({ data }) {
  const items = data.items || [];
  const sectionRef = useRef(null);

  if (!items.length) return null;

  // Only one video plays at a time.
  const onPlay = (e) => {
    sectionRef.current?.querySelectorAll("video").forEach((v) => {
      if (v !== e.currentTarget) v.pause();
    });
  };

  return (
    <section ref={sectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <h2 className={`${heading} text-2xl sm:text-3xl text-white tracking-wide`}>
        {(data.title || []).map((part, i) => (
          <span key={i} className={part.mark ? "relative inline-block" : ""}>
            {part.mark && (
              <span aria-hidden className="absolute -top-2 inset-x-0 h-[3px] bg-red-600" />
            )}
            {part.text}
            {i < data.title.length - 1 ? " " : ""}
          </span>
        ))}
      </h2>
      <p className="mt-2 max-w-md text-[11px] sm:text-xs text-gray-400 capitalize leading-relaxed">
        {data.subtitle}
      </p>

      <div className="mt-10 sm:mt-14 flex md:grid md:grid-cols-3 gap-5 md:gap-10 lg:gap-24 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((item, i) => (
          <figure
            key={i}
            className="snap-start shrink-0 w-[78%] xs:w-[60%] md:w-auto rounded-md border border-white/20 bg-black overflow-hidden flex flex-col"
          >
            <video
              src={encodeURI(item.src)}
              controls
              playsInline
              preload="metadata"
              onPlay={onPlay}
              aria-label={item.title}
              className="w-full aspect-[9/12] object-cover bg-black"
            />
            <figcaption className="bg-[#2a2a2a] px-4 py-4 min-h-[76px] flex flex-col justify-center">
              <p className="text-sm font-extrabold uppercase tracking-wide">{item.title}</p>
              {item.caption && (
                <p className="mt-0.5 text-[11px] text-gray-400">{item.caption}</p>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function EnquiryForm({ form, products, selected, onToggle }) {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const fd = new FormData(formEl);
    const get = (k) => String(fd.get(k) || "").trim();

    if (phone.replace(/\D/g, "").length < 8) {
      setError(form.phoneInvalid);
      return;
    }
    if (!selected.length) {
      setError(form.productsRequired);
      return;
    }
    setError("");

    const message = [
      "Distributor enquiry",
      `Business: ${get("business")}`,
      `Country: ${get("country")}`,
      `Products: ${selected.join(", ")}`,
      "",
      get("message"),
    ].join("\n");

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: get("name"),
          email: get("email"),
          phone: `+${phone}`,
          message,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      formEl.reset();
      setPhone("");
    } catch {
      setStatus("error");
    }
  };

  const label = "block text-[11px] font-bold uppercase tracking-wider text-white mb-2";
  const input =
    "w-full h-11 rounded-md bg-black border border-white/20 focus:border-red-600 outline-none px-4 text-sm placeholder:text-gray-500 transition-colors";
  const req = <span className="text-red-600">*</span>;

  return (
    <section id="apply" className="relative max-w-[1600px] mx-auto overflow-hidden scroll-mt-24">
      {/* Background: athlete with battle ropes, tinted red */}
      <Image
        src="/image.jpeg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center grayscale"
      />
      <div className="absolute inset-0 bg-[#5a0000] mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-12">
        {/* Left: heading */}
        <div>
          <p className="flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-gray-200">
            <span className="flex gap-[3px]">
              <span className="w-[3px] h-3 bg-red-600" />
              <span className="w-[3px] h-3 bg-red-600" />
              <span className="w-[3px] h-3 bg-red-600" />
            </span>
            {form.eyebrow}
          </p>
          <h2 className={`${heading} mt-4 text-5xl sm:text-7xl lg:text-8xl`}>
            <span className="block">{form.titleLine1}</span>
            <span className="block text-red-600">{form.titleLine2}</span>
          </h2>
          <p className="mt-3 max-w-sm text-[11px] sm:text-xs text-gray-300 capitalize leading-relaxed">
            {form.description}
          </p>
        </div>

        {/* Right: form card */}
        <form
          onSubmit={onSubmit}
          className="lg:mt-24 rounded-md border border-white/15 bg-black/95 p-5 sm:p-7"
        >
          <h3 className={`${heading} text-3xl sm:text-4xl`}>{form.heading}</h3>
          <p className="mt-1 text-[11px] text-gray-400 capitalize">{form.subheading}</p>

          <div className="mt-6 grid sm:grid-cols-2 gap-x-4 gap-y-5">
            <div>
              <label htmlFor="d-name" className={label}>{form.name}{req}</label>
              <input id="d-name" name="name" required placeholder={form.namePlaceholder} className={input} />
            </div>

            <div>
              <label className={label}>{form.phone}{req}</label>
              <PhoneInput
                country="in"
                enableSearch
                value={phone}
                onChange={setPhone}
                placeholder={form.phonePlaceholder}
                inputProps={{ name: "phone", required: true, "aria-label": form.phone }}
                containerClass="distributor-phone"
                inputStyle={{
                  width: "100%",
                  height: "44px",
                  background: "#000",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "6px",
                  fontSize: "14px",
                }}
                buttonStyle={{
                  background: "#000",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "6px 0 0 6px",
                }}
              />
            </div>

            <div>
              <label htmlFor="d-country" className={label}>{form.country}{req}</label>
              <input
                id="d-country"
                name="country"
                required
                list="d-country-list"
                placeholder={form.countryPlaceholder}
                className={input}
              />
              <datalist id="d-country-list">
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.name} />
                ))}
              </datalist>
            </div>

            <div>
              <label htmlFor="d-business" className={label}>{form.business}{req}</label>
              <input id="d-business" name="business" required placeholder={form.businessPlaceholder} className={input} />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="d-email" className={label}>{form.email}{req}</label>
              <input id="d-email" name="email" type="email" required placeholder={form.emailPlaceholder} className={input} />
            </div>

            <div className="sm:col-span-2">
              <p className={label}>{form.products}{req}</p>
              <div className="flex flex-wrap gap-2">
                {products.map((p) => {
                  const on = selected.includes(p.name);
                  return (
                    <button
                      key={p.slug}
                      type="button"
                      onClick={() => onToggle(p.name)}
                      aria-pressed={on}
                      className={`rounded border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition-colors ${
                        on
                          ? "bg-red-600 border-red-600 text-white"
                          : "border-white/25 text-gray-300 hover:border-white"
                      }`}
                    >
                      {on ? "✓" : "+"} {p.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="d-message" className={label}>
                {form.message} <span className="normal-case font-normal text-gray-400">({form.optional})</span>
              </label>
              <textarea
                id="d-message"
                name="message"
                rows={4}
                placeholder={form.messagePlaceholder}
                className={`${input} h-auto py-3 resize-none`}
              />
            </div>
          </div>

          {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
          {status === "success" && <p className="mt-4 text-sm text-green-500">{form.success}</p>}
          {status === "error" && <p className="mt-4 text-sm text-red-500">{form.error}</p>}

          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-6 w-full rounded-md bg-red-600 hover:bg-red-700 disabled:opacity-60 py-3 text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-colors"
          >
            {status === "sending" ? form.sending : form.submit}
          </button>
        </form>
      </div>
    </section>
  );
}
