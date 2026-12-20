"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Leaf } from "lucide-react";
import FadeImage from "@/components/FadeImage";
import { ABOUT_SLIDES, GLOBAL_COPY, type Lang } from "@/data/namLongData";

interface Chapter02AboutProps {
  lang: Lang;
  isActive: boolean;
}

export default function Chapter02About({ lang, isActive }: Chapter02AboutProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [timerKey, setTimerKey] = useState(0);
  const copy = GLOBAL_COPY[lang];
  const currentSlide = ABOUT_SLIDES[slideIdx];
  const slideTag = lang === "en" ? currentSlide.tagEn : currentSlide.tagVi;
  const slideCaption = lang === "en" ? currentSlide.captionEn : currentSlide.captionVi;

  useEffect(() => {
    if (!isActive) return;
    const id = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % ABOUT_SLIDES.length);
    }, 7500);
    return () => clearInterval(id);
  }, [isActive, timerKey]);

  const goSlide = (nextIdx: number) => {
    setSlideIdx((nextIdx + ABOUT_SLIDES.length) % ABOUT_SLIDES.length);
    setTimerKey((k) => k + 1);
  };

  return (
    <div className="relative min-h-full w-full bg-steel-atmosphere flex flex-col justify-between">
      {/* Technical Grid Backdrop */}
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
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1280 800"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <line x1="80" y1="0" x2="80" y2="800" stroke="#0B4F6C" strokeOpacity="0.08" strokeWidth="1" />
          <line x1="540" y1="0" x2="540" y2="800" stroke="#0B4F6C" strokeOpacity="0.06" strokeWidth="1" strokeDasharray="4 6" />
          <line x1="1200" y1="0" x2="1200" y2="800" stroke="#0B4F6C" strokeOpacity="0.08" strokeWidth="1" />
          <polyline points="420,92 540,212 420,332" stroke="#9E6B43" strokeOpacity="0.12" strokeWidth="1" />
        </svg>
      </div>

      {/* Desktop Right 5-Slide Showcase (50% full height & width, borderless) */}
      <div id="about-carousel" className="hidden lg:block absolute inset-y-0 right-0 w-[50%] h-full z-10">
        <div className="relative w-full h-full bg-light-surface-container overflow-hidden">
          {ABOUT_SLIDES.map((slide, i) => {
            const active = i === slideIdx;
            return (
              <figure
                key={slide.src}
                className={`absolute inset-0 transition-all duration-1000 ease-out ${
                  active
                    ? "opacity-100 scale-100 z-[1] pointer-events-auto"
                    : "opacity-0 scale-[1.025] z-0 pointer-events-none"
                }`}
              >
                <FadeImage
                  src={slide.src}
                  alt={lang === "en" ? slide.altEn : slide.altVi}
                  fill
                  loading={isActive ? "eager" : undefined}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="steel-img-tone object-cover object-center"
                />
                <div className="absolute inset-0 bg-marine-slate/5 mix-blend-multiply pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-forge-charcoal/50 via-forge-charcoal/15 to-transparent pointer-events-none" />
              </figure>
            );
          })}

          <div className="absolute bottom-6 left-6 z-20 bg-light-surface/95 backdrop-blur-sm border border-light-outline-variant px-gutter-md py-gutter-sm flex items-center gap-gutter-md min-w-[320px]">
            <span className="w-2 h-2 bg-mill-scale rounded-sm shrink-0" />
            <div className="flex flex-col">
              <span className="font-mono text-mono-code uppercase tracking-widest text-light-primary tabular-nums whitespace-nowrap">
                {slideTag}
              </span>
              <span className="font-body text-label-sm text-light-on-surface-variant whitespace-nowrap">
                {slideCaption}
              </span>
            </div>
          </div>

          <div className="absolute bottom-6 right-6 z-20 flex items-center gap-3">
            <div
              className="flex items-center gap-1.5"
              role="tablist"
              aria-label={lang === "en" ? "Select about slide" : "Chọn hình ảnh giới thiệu"}
            >
              {ABOUT_SLIDES.map((s, i) => {
                const act = i === slideIdx;
                return (
                  <button
                    key={s.src}
                    type="button"
                    role="tab"
                    aria-selected={act}
                    aria-label={`Slide ${i + 1}`}
                    onClick={() => goSlide(i)}
                    className={`h-1 rounded-full transition-all duration-500 cursor-pointer ${
                      act
                        ? "w-7 bg-light-surface"
                        : "w-3 bg-light-surface/45 hover:bg-light-surface/75"
                    }`}
                  />
                );
              })}
            </div>
            <div className="inline-flex items-center border border-light-surface/35 bg-forge-charcoal/55 backdrop-blur-[2px] rounded-sm">
              <button
                type="button"
                onClick={() => goSlide(slideIdx - 1)}
                aria-label={lang === "en" ? "Previous slide" : "Hình trước"}
                className="w-8 h-8 inline-flex items-center justify-center text-light-surface hover:text-mill-scale transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="w-px h-4 bg-light-surface/25" aria-hidden="true" />
              <button
                type="button"
                onClick={() => goSlide(slideIdx + 1)}
                aria-label={lang === "en" ? "Next slide" : "Hình tiếp theo"}
                className="w-8 h-8 inline-flex items-center justify-center text-light-surface hover:text-mill-scale transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 flex-1 flex flex-col justify-center lg:justify-start lg:flex-row lg:items-center px-5 lg:px-0 py-3 lg:py-0 gap-3 lg:gap-0 lg:pointer-events-none">
        <div className="w-full lg:w-[44%] lg:pl-20 lg:pointer-events-auto flex flex-col gap-2.5 lg:gap-5">
          <div className="inline-flex items-center gap-3 self-start">
            <span className="w-6 h-0.5 bg-mill-scale" aria-hidden="true" />
            <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
              {copy.aboutEyebrow}
            </span>
          </div>

          <h2 className="font-headline text-headline-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            {copy.aboutHeadline}
          </h2>

          <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
            {copy.aboutLead}
          </p>

          <div className="grid grid-cols-3 gap-2 lg:gap-gutter-md border-y border-light-outline-variant py-2 lg:py-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-title-md text-light-primary tabular-nums">2006</span>
              <span className="font-body text-label-sm text-light-on-surface-variant">
                {copy.m1Label}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-title-md text-light-primary tabular-nums">2016</span>
              <span className="font-body text-label-sm text-light-on-surface-variant">
                {copy.m2Label}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-title-md text-light-primary tabular-nums">15+</span>
              <span className="font-body text-label-sm text-light-on-surface-variant">
                {copy.m3Label}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5 lg:gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant">
              {copy.certHeading}
            </span>

            <div className="w-full border border-light-primary/35 bg-light-primary/5 px-3 py-1.5 lg:px-gutter-md lg:py-gutter-sm rounded-sm flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-sm bg-light-primary text-light-on-primary shrink-0">
                <Leaf className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">
                  {copy.certGreenTitle}
                </span>
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  {copy.certGreenDesc}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5 lg:gap-2">
              <div className="border border-light-outline-variant bg-light-surface/80 px-2.5 py-1.5 lg:px-3 lg:py-2 rounded-sm flex flex-col gap-0.5">
                <span className="font-mono text-mono-code text-light-on-surface">
                  ISO 9001 &amp; ISO 14001
                </span>
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  {copy.cert1Desc}
                </span>
              </div>
              <div className="border border-light-outline-variant bg-light-surface/80 px-2.5 py-1.5 lg:px-3 lg:py-2 rounded-sm flex flex-col gap-0.5">
                <span className="font-mono text-mono-code text-light-on-surface">
                  JIS G3101 · ASTM A992
                </span>
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  {copy.cert2Desc}
                </span>
              </div>
              <div className="border border-light-outline-variant bg-light-surface/80 px-2.5 py-1.5 lg:px-3 lg:py-2 rounded-sm flex flex-col gap-0.5">
                <span className="font-mono text-mono-code text-light-on-surface">
                  EN 1090-2 EXC4 · CE
                </span>
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  {copy.cert3Desc}
                </span>
              </div>
              <div className="border border-light-outline-variant bg-light-surface/80 px-2.5 py-1.5 lg:px-3 lg:py-2 rounded-sm flex flex-col gap-0.5">
                <span className="font-mono text-mono-code text-light-on-surface">
                  QCVN 07 · ISO 45001
                </span>
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  {copy.cert4Desc}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 5-Slide Mobile Showcase (bottom overlay <= 30% height) */}
        <div className="lg:hidden relative w-full h-56 overflow-hidden rounded-sm border border-light-outline-variant bg-light-surface-container shrink-0">
          {ABOUT_SLIDES.map((slide, i) => {
            const active = i === slideIdx;
            return (
              <figure
                key={`mob-${slide.src}`}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  active ? "opacity-100 z-[1]" : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                <FadeImage
                  src={slide.src}
                  alt={lang === "en" ? slide.altEn : slide.altVi}
                  fill
                  loading={isActive ? "eager" : undefined}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="steel-img-tone object-cover"
                />
              </figure>
            );
          })}
          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-forge-charcoal/55 to-transparent pointer-events-none z-[2]" />
          <div className="absolute bottom-2 left-2 right-2 z-10 flex items-center justify-between gap-2">
            <span className="bg-light-surface/95 px-2 py-0.5 border border-light-outline-variant rounded-sm font-mono text-[10px] leading-tight tracking-wide text-light-primary truncate">
              {slideTag}
            </span>
            <div className="inline-flex items-center border border-light-surface/40 bg-forge-charcoal/65 rounded-sm shrink-0">
              <button
                type="button"
                onClick={() => goSlide(slideIdx - 1)}
                aria-label={lang === "en" ? "Previous slide" : "Hình trước"}
                className="w-7 h-7 inline-flex items-center justify-center text-light-surface hover:text-mill-scale cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="w-px h-3.5 bg-light-surface/25" aria-hidden="true" />
              <button
                type="button"
                onClick={() => goSlide(slideIdx + 1)}
                aria-label={lang === "en" ? "Next slide" : "Hình tiếp theo"}
                className="w-7 h-7 inline-flex items-center justify-center text-light-surface hover:text-mill-scale cursor-pointer"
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
