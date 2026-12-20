"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import FadeImage from "@/components/FadeImage";
import { GLOBAL_COPY, PRODUCTS, type Lang } from "@/data/namLongData";

interface Chapter03ProductsProps {
  lang: Lang;
  isActive: boolean;
  onRequestQuote: (categoryIdx: number) => void;
}

export default function Chapter03Products({
  lang,
  isActive,
  onRequestQuote,
}: Chapter03ProductsProps) {
  const [activeProductId, setActiveProductId] = useState<string | null>(null);
  const [mobSlideIdx, setMobSlideIdx] = useState(0);
  const [mobTimerKey, setMobTimerKey] = useState(0);
  const touchStartX = useRef(0);
  const copy = GLOBAL_COPY[lang];

  const activeProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === activeProductId) ?? null,
    [activeProductId]
  );

  // Desktop marquee columns
  const { col1, col2 } = useMemo(() => {
    const c1: { src: string; tag: string }[] = [];
    const c2: { src: string; tag: string }[] = [];
    if (!activeProduct) {
      [0, 2, 4].forEach((offset) => {
        PRODUCTS.forEach((p) => {
          const im1 = p.images[offset];
          const im2 = p.images[offset + 1];
          c1.push({ src: im1.src, tag: lang === "en" ? im1.tagEn : im1.tagVi });
          c2.push({ src: im2.src, tag: lang === "en" ? im2.tagEn : im2.tagVi });
        });
      });
    } else {
      activeProduct.images.slice(0, 3).forEach((im) => {
        c1.push({ src: im.src, tag: lang === "en" ? im.tagEn : im.tagVi });
      });
      activeProduct.images.slice(3, 6).forEach((im) => {
        c2.push({ src: im.src, tag: lang === "en" ? im.tagEn : im.tagVi });
      });
    }
    return { col1: c1, col2: c2 };
  }, [activeProduct, lang]);

  // Mobile slides (1 item at a time, never edge-peeking)
  const mobSlides = useMemo(() => {
    if (activeProduct) {
      return activeProduct.images.slice(0, 3).map((im) => ({
        src: im.src,
        tag: lang === "en" ? im.tagEn : im.tagVi,
      }));
    }
    return PRODUCTS.map((p) => ({
      src: p.images[0].src,
      tag: `${p.code} · ${p[lang].title}`,
    }));
  }, [activeProduct, lang]);

  useEffect(() => {
    setMobSlideIdx(0);
    setMobTimerKey((k) => k + 1);
  }, [activeProductId]);

  useEffect(() => {
    if (!isActive || mobSlides.length === 0) return;
    const id = setInterval(() => {
      setMobSlideIdx((prev) => (prev + 1) % mobSlides.length);
    }, 3400);
    return () => clearInterval(id);
  }, [isActive, mobSlides.length, mobTimerKey]);

  const goMobSlide = (next: number) => {
    if (!mobSlides.length) return;
    setMobSlideIdx((next + mobSlides.length) % mobSlides.length);
    setMobTimerKey((k) => k + 1);
  };

  const track1 = activeProduct ? [...col1, ...col1, ...col1, ...col1] : [...col1, ...col1];
  const track2 = activeProduct ? [...col2, ...col2, ...col2, ...col2] : [...col2, ...col2];

  return (
    <div className="relative min-h-full w-full bg-steel-atmosphere flex flex-col justify-between">
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0 bg-technical-grid"
          style={{
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 80% at 50% 45%, #000 35%, transparent 100%)",
            maskImage:
              "radial-gradient(ellipse 85% 80% at 50% 45%, #000 35%, transparent 100%)",
          }}
        />
      </div>

      {/* Desktop Right Opposite-Direction Marquee */}
      <div
        id="prod-marquee-shell"
        className="hidden lg:block absolute inset-y-0 right-0 w-[50%] h-full z-10 overflow-hidden marquee-mask"
      >
        <motion.div
          key={activeProductId ?? "all"}
          initial={{ opacity: 0.2, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 gap-1.5 h-full"
        >
          <div className="marquee-col relative h-full overflow-hidden">
            <div
              className="marquee-track-up flex flex-col gap-1.5 pb-1.5"
              style={{ animationDuration: activeProduct ? "26s" : "54s" }}
            >
              {track1.map((item, idx) => (
                <figure
                  key={`up-${idx}-${item.src}`}
                  className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-light-surface-container"
                >
                  <FadeImage
                    src={item.src}
                    alt={item.tag}
                    fill
                    loading={isActive ? "eager" : undefined}
                    sizes="(min-width: 1024px) 25vw, 100vw"
                    className="object-cover steel-img-tone transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <figcaption className="absolute bottom-0 left-0 z-10 bg-light-surface/95 px-2.5 py-1 font-mono text-mono-code uppercase tracking-wider text-light-on-surface">
                    {item.tag}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="marquee-col relative h-full overflow-hidden">
            <div
              className="marquee-track-down flex flex-col gap-1.5 pb-1.5"
              style={{ animationDuration: activeProduct ? "30s" : "58s" }}
            >
              {track2.map((item, idx) => (
                <figure
                  key={`dn-${idx}-${item.src}`}
                  className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-light-surface-container"
                >
                  <FadeImage
                    src={item.src}
                    alt={item.tag}
                    fill
                    loading={isActive ? "eager" : undefined}
                    sizes="(min-width: 1024px) 25vw, 100vw"
                    className="object-cover steel-img-tone transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <figcaption className="absolute bottom-0 left-0 z-10 bg-light-surface/95 px-2.5 py-1 font-mono text-mono-code uppercase tracking-wider text-light-on-surface">
                    {item.tag}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 flex-1 flex flex-col justify-center lg:justify-start lg:flex-row lg:items-center px-5 lg:px-0 py-3 lg:py-0 gap-3 lg:gap-0 lg:pointer-events-none">
        <div className="w-full lg:w-[44%] lg:pl-20 lg:pointer-events-auto">
          <AnimatePresence mode="wait">
            {!activeProduct ? (
              <motion.div
                key="catalog-overview"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-gutter-md"
              >
                <div className="inline-flex items-center gap-3 self-start">
                  <span className="w-6 h-0.5 bg-mill-scale" aria-hidden="true" />
                  <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
                    {copy.prodEyebrow}
                  </span>
                </div>

                <h2 className="font-headline text-headline-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
                  {copy.prodHeadline}
                </h2>

                <div className="flex flex-col divide-y divide-light-outline-variant border-y border-light-outline-variant">
                  {PRODUCTS.map((prod) => (
                    <button
                      key={prod.id}
                      type="button"
                      onClick={() => setActiveProductId(prod.id)}
                      className="group w-full py-gutter-sm flex items-center justify-between gap-gutter-md text-left transition-colors hover:bg-light-surface-container/55 px-1 -mx-1 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary cursor-pointer"
                    >
                      <span className="font-title text-title-md text-light-on-surface group-hover:text-light-primary group-hover:translate-x-1 transition-all duration-300 text-balance">
                        {prod[lang].title}
                      </span>
                      <span className="inline-flex items-center gap-2 shrink-0">
                        <span className="font-mono text-mono-code text-light-primary tabular-nums">
                          {prod.shortSpec}
                        </span>
                        <ArrowRight
                          className="w-4 h-4 text-light-primary/60 group-hover:text-light-primary group-hover:translate-x-0.5 transition-all duration-300"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.article
                key={`prod-detail-${activeProduct.id}`}
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -8 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                aria-live="polite"
                className="flex flex-col gap-gutter-md border-l-2 border-light-primary pl-gutter-lg py-gutter-xs"
              >
                <div className="flex items-center justify-between gap-gutter-md">
                  <button
                    type="button"
                    onClick={() => setActiveProductId(null)}
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-light-surface-container border border-light-primary/45 text-light-primary font-label text-label-sm uppercase tracking-widest rounded-sm hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>{copy.detailBack}</span>
                  </button>
                  <span className="font-mono text-mono-code uppercase tracking-widest text-light-secondary tabular-nums">
                    {activeProduct.code}
                  </span>
                </div>

                <div className="flex flex-col gap-2 pt-1">
                  <div className="inline-flex items-center gap-3 self-start">
                    <span className="w-5 h-0.5 bg-mill-scale" aria-hidden="true" />
                    <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
                      {copy.detailEyebrow}
                    </span>
                  </div>
                  <h3 className="font-headline text-title-lg lg:text-headline-lg text-light-on-surface text-balance">
                    {activeProduct[lang].title}
                  </h3>
                </div>

                <div className="flex flex-col gap-gutter-md">
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {activeProduct[lang].desc}
                  </p>
                  <div className="flex flex-col divide-y divide-light-outline-variant border-y border-light-outline-variant">
                    <div className="py-gutter-sm flex items-center justify-between gap-gutter-lg">
                      <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant shrink-0">
                        {copy.specStd}
                      </span>
                      <span className="font-mono text-mono-code text-light-on-surface text-right tabular-nums">
                        {activeProduct[lang].standards}
                      </span>
                    </div>
                    <div className="py-gutter-sm flex items-center justify-between gap-gutter-lg">
                      <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant shrink-0">
                        {copy.specDim}
                      </span>
                      <span className="font-mono text-mono-code text-light-on-surface text-right tabular-nums">
                        {activeProduct[lang].dimensions}
                      </span>
                    </div>
                    <div className="py-gutter-sm flex items-center justify-between gap-gutter-lg">
                      <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant shrink-0">
                        {copy.specApp}
                      </span>
                      <span className="font-body text-body-md text-light-on-surface text-right">
                        {activeProduct[lang].applications}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-1">
                    <button
                      type="button"
                      onClick={() => onRequestQuote(activeProduct.rfqCategoryIdx)}
                      className="inline-flex items-center gap-2 px-gutter-md py-gutter-sm bg-light-primary text-light-on-primary font-label text-label-sm uppercase tracking-widest rounded-sm hover:bg-marine-slate/90 transition-colors cursor-pointer"
                    >
                      <span>{copy.detailRfq}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const idx = PRODUCTS.findIndex((p) => p.id === activeProduct.id);
                        setActiveProductId(PRODUCTS[(idx + 1) % PRODUCTS.length].id);
                      }}
                      className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase tracking-widest text-light-primary hover:text-light-secondary transition-colors cursor-pointer"
                    >
                      <span>{copy.detailNext}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Horizontal 1-Image-at-a-Time Slider (zero edge clipping) */}
        <div
          id="mobile-prod-slider"
          onTouchStart={(e) => {
            touchStartX.current = e.changedTouches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(dx) > 36) {
              goMobSlide(dx < 0 ? mobSlideIdx + 1 : mobSlideIdx - 1);
            }
          }}
          className="lg:hidden relative w-full h-44 overflow-hidden bg-light-surface-container border border-light-outline-variant rounded-sm shrink-0"
        >
          <div
            className="flex h-full transition-transform duration-500 ease-out will-change-transform"
            style={{ transform: `translateX(-${mobSlideIdx * 100}%)` }}
          >
            {mobSlides.map((s) => (
              <div key={s.src + s.tag} className="relative w-full h-full shrink-0">
                <FadeImage
                  src={s.src}
                  alt={s.tag}
                  fill
                  loading={isActive ? "eager" : undefined}
                  sizes="(min-width: 1024px) 25vw, 100vw"
                  className="object-cover steel-img-tone"
                />
              </div>
            ))}
          </div>
          <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-forge-charcoal/50 to-transparent pointer-events-none" />
          <div className="absolute bottom-1.5 left-1.5 right-1.5 z-10 flex items-center justify-between gap-2">
            <span className="bg-light-surface/95 px-2 py-0.5 border border-light-outline-variant rounded-sm font-mono text-[10px] leading-tight tracking-wide text-light-on-surface truncate">
              {mobSlides[mobSlideIdx]?.tag}
            </span>
            <div className="inline-flex items-center border border-light-surface/40 bg-forge-charcoal/65 rounded-sm shrink-0">
              <button
                type="button"
                onClick={() => goMobSlide(mobSlideIdx - 1)}
                aria-label={lang === "en" ? "Previous image" : "Ảnh trước"}
                className="w-7 h-7 inline-flex items-center justify-center text-light-surface hover:text-mill-scale transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="w-px h-3.5 bg-light-surface/25" aria-hidden="true" />
              <button
                type="button"
                onClick={() => goMobSlide(mobSlideIdx + 1)}
                aria-label={lang === "en" ? "Next image" : "Ảnh tiếp theo"}
                className="w-7 h-7 inline-flex items-center justify-center text-light-surface hover:text-mill-scale transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
