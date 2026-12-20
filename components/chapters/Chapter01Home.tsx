"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowDown } from "lucide-react";
import FadeImage from "@/components/FadeImage";
import {
  GLOBAL_COPY,
  HOME_BENTO_CARDS,
  type BentoCardData,
  type Lang,
} from "@/data/namLongData";

interface BentoCardProps {
  card: BentoCardData;
  lang: Lang;
  isMobile?: boolean;
}

function BentoCard({ card, lang, isMobile = false }: BentoCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const hoveredRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const delay = isMobile ? card.mobileDelay : card.delay;
  const interval = isMobile ? card.mobileInterval : card.interval;
  const flipDuration = isMobile ? card.mobileFlipDuration : card.flipDuration;
  const backDuration = Math.round(interval * 0.55);
  const frontDuration = backDuration * 2;

  useEffect(() => {
    let active = true;
    const schedule = (customWait?: number) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        if (!active) return;
        setIsFlipped((prev) => {
          const next = hoveredRef.current ? prev : !prev;
          schedule(next ? backDuration : frontDuration);
          return next;
        });
      }, typeof customWait === "number" ? customWait : frontDuration);
    };

    schedule(delay);
    return () => {
      active = false;
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [delay, backDuration, frontDuration]);

  const toggleFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  const copy = card[lang];
  const alt = lang === "en" ? card.altEn : card.altVi;
  const label = isMobile && copy.mobileLabel ? copy.mobileLabel : copy.label;
  const desc = isMobile && copy.mobileDesc ? copy.mobileDesc : copy.desc;

  return (
    <div
      className={`bento-card ${
        isMobile ? card.colSpanMobile : `${card.colSpanDesktop} min-h-0`
      } cursor-pointer group ${isFlipped ? "is-flipped" : ""}`}
      style={{ "--flip-duration": flipDuration } as CSSProperties}
      tabIndex={0}
      role="button"
      aria-label={copy.ariaLabel}
      aria-pressed={isFlipped}
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
      onClick={toggleFlip}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleFlip();
        }
      }}
    >
      <div className="bento-inner">
        <div
          className={`bento-face overflow-hidden bg-light-surface-container ${
            isMobile ? "rounded-sm border border-light-outline-variant" : ""
          }`}
        >
          <FadeImage
            src={card.src}
            alt={alt}
            fill
            priority
            sizes={
              isMobile
                ? card.id === "card1"
                  ? "100vw"
                  : "50vw"
                : card.id === "card1"
                ? "(min-width: 1024px) 34vw, 100vw"
                : "(min-width: 1024px) 18vw, 50vw"
            }
            className={`bento-photo object-cover object-center ${
              card.scaleImg ? "scale-110" : ""
            }`}
          />
          {!isMobile && (
            <div className="absolute inset-0 bg-marine-slate/10 mix-blend-multiply pointer-events-none" />
          )}
        </div>

        <div
          className={`bento-face bento-back overflow-hidden ${
            card.variant === "surface" ? "bg-light-surface" : "bg-light-surface-container"
          } text-light-on-surface flex flex-col justify-between ${
            isMobile
              ? card.id === "card1"
                ? "rounded-sm border border-light-outline-variant px-3.5 py-2.5"
                : "rounded-sm border border-light-outline-variant px-3 py-2"
              : card.id === "card1"
              ? "p-7"
              : card.id === "card4"
              ? "p-5"
              : "p-4"
          }`}
        >
          {isMobile ? (
            card.id === "card1" ? (
              <>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-[10px] leading-none uppercase tracking-wider text-light-secondary whitespace-nowrap">
                    {label}
                  </span>
                  <span className="w-1.5 h-1.5 bg-light-primary rounded-full shrink-0" aria-hidden="true" />
                </div>
                <span className="font-headline text-headline-lg text-light-primary tabular-nums leading-none">
                  {card.value}
                </span>
                <p className="font-body text-[11px] leading-none text-light-on-surface-variant whitespace-nowrap truncate">
                  {desc}
                </p>
              </>
            ) : (
              <>
                <span className="font-label text-[10px] leading-none uppercase tracking-wider text-light-secondary whitespace-nowrap">
                  {label}
                </span>
                <span className="font-headline text-headline-lg-mobile text-light-primary tabular-nums leading-none">
                  {card.value}
                </span>
                <p className="font-body text-[11px] leading-none text-light-on-surface-variant whitespace-nowrap truncate">
                  {desc}
                </p>
              </>
            )
          ) : card.id === "card1" ? (
            <>
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
                  {label}
                </span>
                <span className="w-1.5 h-1.5 bg-light-primary rounded-full" />
              </div>
              <div className="flex flex-col gap-3 my-auto">
                <span className="font-headline text-display-lg text-light-primary tabular-nums leading-none">
                  {card.value}
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-xs">
                  {desc}
                </p>
              </div>
              <span className="w-8 h-px bg-light-outline-variant" aria-hidden="true" />
            </>
          ) : card.id === "card4" ? (
            <>
              <div className="flex items-center justify-between gap-4">
                <span className="font-headline text-headline-lg text-light-primary tabular-nums leading-none">
                  {card.value}
                </span>
                <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
                  {label}
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant leading-snug">
                {desc}
              </p>
            </>
          ) : (
            <>
              <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
                {label}
              </span>
              <span className="font-headline text-headline-lg text-light-primary tabular-nums leading-none">
                {card.value}
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant leading-snug">
                {desc}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

interface Chapter01HomeProps {
  lang: Lang;
  onGoToChapter: (idx: number) => void;
}

export default function Chapter01Home({ lang, onGoToChapter }: Chapter01HomeProps) {
  const copy = GLOBAL_COPY[lang];

  return (
    <div className="relative min-h-full w-full bg-steel-atmosphere flex flex-col justify-between">
      {/* Architectural Grid Backdrop */}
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
          <line x1="0" y1="92" x2="1280" y2="92" stroke="#0B4F6C" strokeOpacity="0.06" strokeWidth="1" />
          <line x1="0" y1="712" x2="1280" y2="712" stroke="#0B4F6C" strokeOpacity="0.06" strokeWidth="1" />
          <polyline points="420,92 540,212 420,332" stroke="#9E6B43" strokeOpacity="0.12" strokeWidth="1" />
          <polyline points="444,92 564,212 444,332" stroke="#0B4F6C" strokeOpacity="0.08" strokeWidth="1" />
          <g stroke="#0B4F6C" strokeOpacity="0.22" strokeWidth="1">
            <path d="M75 92H85M80 87V97" />
            <path d="M535 92H545M540 87V97" />
            <path d="M75 712H85M80 707V717" />
            <path d="M535 712H545M540 707V717" />
          </g>
        </svg>
      </div>

      {/* Desktop Right Bento Grid (50% full height & width, borderless) */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[50%] h-full z-10">
        <div className="grid grid-cols-3 grid-rows-3 gap-1 w-full h-full">
          {HOME_BENTO_CARDS.map((card) => (
            <BentoCard key={card.id} card={card} lang={lang} />
          ))}
        </div>
      </div>

      {/* Left Editorial Content + Mobile Bento Grid */}
      <div className="relative z-20 flex-1 flex flex-col justify-center lg:justify-start lg:flex-row lg:items-center px-5 lg:px-0 py-3 lg:py-0 gap-3 lg:gap-0 lg:pointer-events-none">
        <div className="w-full lg:w-[44%] lg:pl-20 lg:pointer-events-auto flex flex-col gap-3 lg:gap-gutter-lg">
          <div className="inline-flex items-center gap-3 self-start">
            <span className="w-6 h-0.5 bg-mill-scale" aria-hidden="true" />
            <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
              {copy.heroEyebrow}
            </span>
          </div>

          <h1 className="font-headline text-headline-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            {copy.heroHeadline}
          </h1>

          <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
            {copy.heroLead}
          </p>

          <a
            href="#sec-02"
            onClick={(e) => {
              e.preventDefault();
              onGoToChapter(1);
            }}
            className="inline-flex items-center gap-2 self-start font-label text-label-sm uppercase tracking-widest text-light-primary hover:text-light-secondary transition-colors"
          >
            <span>{copy.scrollCue}</span>
            <ArrowDown className="w-4 h-4 animate-scroll-drop" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Bento Flip Grid */}
        <div className="lg:hidden grid grid-cols-2 gap-2 w-full">
          {HOME_BENTO_CARDS.map((card) => (
            <BentoCard key={`mob-${card.id}`} card={card} lang={lang} isMobile />
          ))}
        </div>
      </div>
    </div>
  );
}
