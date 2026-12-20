"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import FadeImage from "@/components/FadeImage";
import { CAPABILITIES, GLOBAL_COPY, type Lang } from "@/data/namLongData";

interface Chapter04CapabilitiesProps {
  lang: Lang;
  isActive: boolean;
}

export default function Chapter04Capabilities({ lang, isActive }: Chapter04CapabilitiesProps) {
  const [activeCapId, setActiveCapId] = useState<string>("danieli");
  const [selectedThumbIdx, setSelectedThumbIdx] = useState<number | null>(null);
  const copy = GLOBAL_COPY[lang];

  const activeCap = CAPABILITIES.find((c) => c.id === activeCapId) ?? CAPABILITIES[0];
  const capCopy = activeCap[lang];

  const thumbPairs = [
    { src: activeCap.t1Img, tag: capCopy.t1Tag },
    { src: activeCap.t3Img, tag: capCopy.t3Tag },
    { src: activeCap.t4Img, tag: capCopy.t4Tag },
    { src: activeCap.t5Img, tag: capCopy.t5Tag },
  ];

  const mobileHero =
    selectedThumbIdx !== null && thumbPairs[selectedThumbIdx]
      ? thumbPairs[selectedThumbIdx]
      : { src: activeCap.heroImg, tag: capCopy.heroBadge };

  const mobileHeroLayers = [
    { src: activeCap.heroImg, tag: capCopy.heroBadge },
    ...thumbPairs,
  ];

  const handleSelectCap = (id: string) => {
    if (id === activeCapId) return;
    setActiveCapId(id);
    setSelectedThumbIdx(null);
  };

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

      {/* Desktop Right Bento Grid (50% full height & width, borderless, pre-layered for 0ms switching) */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[50%] h-full z-10 overflow-hidden bg-light-surface-container">
        {CAPABILITIES.map((cap) => {
          const cCopy = cap[lang];
          const isCapActive = cap.id === activeCap.id;
          const capThumbs = [
            { src: cap.t1Img, tag: cCopy.t1Tag },
            { src: cap.t3Img, tag: cCopy.t3Tag },
            { src: cap.t4Img, tag: cCopy.t4Tag },
            { src: cap.t5Img, tag: cCopy.t5Tag },
          ];
          return (
            <div
              key={cap.id}
              aria-hidden={!isCapActive}
              className={`absolute inset-0 grid grid-cols-12 gap-1 w-full h-full transition-opacity duration-300 ease-out ${
                isCapActive ? "opacity-100 z-[1] pointer-events-auto" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <div className="col-span-7 flex flex-col gap-1 h-full min-h-0">
                <div className="group relative flex-[3] min-h-0">
                  <div className="relative w-full h-full bg-light-surface-container overflow-hidden">
                    <FadeImage
                      src={cap.heroImg}
                      alt={cCopy.title}
                      fill
                      loading={isActive ? "eager" : undefined}
                      sizes="(min-width: 1024px) 30vw, 100vw"
                      className="object-cover object-center steel-img-tone transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-marine-slate/5 mix-blend-multiply pointer-events-none" />
                  </div>
                  <div className="absolute bottom-4 left-4 z-10 bg-light-surface/95 backdrop-blur-sm border border-light-outline-variant px-2.5 py-1 flex items-center gap-2 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out pointer-events-none">
                    <span className="w-1.5 h-1.5 bg-mill-scale rounded-sm shrink-0" />
                    <span className="font-mono text-[10px] leading-tight uppercase tracking-wider text-light-on-surface tabular-nums">
                      {cCopy.heroBadge}
                    </span>
                  </div>
                </div>

                <div className="relative flex-1 min-h-0 overflow-hidden bg-light-surface-container p-4 flex flex-col justify-between">
                  <FadeImage
                    src={cap.metricBg}
                    alt=""
                    fill
                    loading={isActive ? "eager" : undefined}
                    sizes="(min-width: 1024px) 30vw, 33vw"
                    aria-hidden="true"
                    className="object-cover steel-img-tone opacity-45 scale-105 pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-light-surface/75 backdrop-blur-[2px] pointer-events-none" />
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
                      {cCopy.metricEyebrow}
                    </span>
                    <span className="w-2 h-2 bg-mill-scale rounded-sm shrink-0" />
                  </div>
                  <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center gap-1.5 pb-1">
                    <span className="font-mono text-[2.35rem] leading-none font-bold tracking-tight text-light-primary tabular-nums">
                      {cCopy.metricVal}
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant tracking-wide">
                      {cCopy.metricLbl}
                    </span>
                  </div>
                </div>
              </div>

              <div className="col-span-5 grid grid-rows-4 gap-1 h-full min-h-0">
                {capThumbs.map((tile) => (
                  <figure
                    key={tile.src}
                    className="group relative w-full h-full overflow-hidden bg-light-surface-container"
                  >
                    <FadeImage
                      src={tile.src}
                      alt={tile.tag}
                      fill
                      loading={isActive ? "eager" : undefined}
                      sizes="(min-width: 1024px) 22vw, 18vw"
                      className="object-cover steel-img-tone transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <figcaption className="absolute bottom-0 left-0 z-10 bg-light-surface/95 px-2 py-0.5 font-mono text-[10px] leading-tight uppercase tracking-wider text-light-on-surface translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                      {tile.tag}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content */}
      <div className="relative z-20 flex-1 flex flex-col justify-center lg:justify-start lg:flex-row lg:items-center px-5 lg:px-0 py-3 lg:py-0 gap-3 lg:gap-0 lg:pointer-events-none">
        <div className="w-full lg:w-[44%] lg:pl-20 lg:pointer-events-auto flex flex-col gap-gutter-md">
          <div className="inline-flex items-center gap-3 self-start">
            <span className="w-6 h-0.5 bg-mill-scale" aria-hidden="true" />
            <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
              {copy.capEyebrow}
            </span>
          </div>

          <h2 className="font-headline text-headline-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            {copy.capHeadline}
          </h2>

          <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
            {copy.capLead}
          </p>

          <div className="flex flex-col divide-y divide-light-outline-variant border-y border-light-outline-variant">
            {CAPABILITIES.map((cap) => {
              const isAct = cap.id === activeCapId;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => handleSelectCap(cap.id)}
                  className={`group w-full py-gutter-sm px-2 -mx-2 rounded-sm flex items-center justify-between gap-gutter-md text-left hover:bg-light-surface-container/60 transition-colors cursor-pointer ${
                    isAct ? "bg-light-surface-container/70" : ""
                  }`}
                >
                  <span
                    className={`font-title text-title-md group-hover:translate-x-1 transition-all duration-300 ${
                      isAct
                        ? "text-light-primary"
                        : "text-light-on-surface group-hover:text-light-primary"
                    }`}
                  >
                    {cap[lang].title}
                  </span>
                  <span className="inline-flex items-center gap-2 shrink-0">
                    <span className="font-mono text-mono-code text-light-primary tabular-nums">
                      {cap.specLabel}
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 group-hover:translate-x-0.5 transition-all duration-300 ${
                        isAct
                          ? "text-light-primary"
                          : "text-light-primary/60 group-hover:text-light-primary"
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Showcase (1 hero + metric + 4 interactive thumbnails) */}
        <div className="lg:hidden flex flex-col gap-1.5 shrink-0 w-full">
          <div className="relative w-full h-36 overflow-hidden bg-light-surface-container border border-light-outline-variant rounded-sm">
            {mobileHeroLayers.map((layer, idx) => {
              const targetIdx = selectedThumbIdx === null ? 0 : selectedThumbIdx + 1;
              const isShown = idx === targetIdx;
              return (
                <div
                  key={`${activeCap.id}-${idx}-${layer.src}`}
                  className={`absolute inset-0 transition-opacity duration-200 ${
                    isShown ? "opacity-100 z-[1]" : "opacity-0 z-0 pointer-events-none"
                  }`}
                >
                  <FadeImage
                    src={layer.src}
                    alt={layer.tag}
                    fill
                    loading={isActive ? "eager" : undefined}
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="object-cover steel-img-tone"
                  />
                </div>
              );
            })}
            <span className="absolute bottom-1.5 left-1.5 max-w-[calc(100%-0.75rem)] truncate bg-light-surface/95 px-2 py-0.5 border border-light-outline-variant rounded-sm font-mono text-[10px] leading-tight tracking-wide text-light-on-surface z-10">
              {mobileHero.tag}
            </span>
          </div>

          <div className="grid grid-cols-6 gap-1.5">
            <div className="col-span-2 relative h-14 overflow-hidden rounded-sm border border-light-outline-variant bg-light-surface-container px-2 py-1.5 flex flex-col justify-between">
              <FadeImage
                src={activeCap.metricBg}
                alt=""
                fill
                loading={isActive ? "eager" : undefined}
                sizes="(min-width: 1024px) 30vw, 33vw"
                aria-hidden="true"
                className="object-cover opacity-30 pointer-events-none"
              />
              <div className="absolute inset-0 bg-light-surface/80 pointer-events-none" />
              <div className="relative z-10 flex items-center justify-between gap-1">
                <span className="font-label text-[9px] leading-none uppercase tracking-wider text-light-secondary whitespace-nowrap">
                  {capCopy.metricEyebrow}
                </span>
                <span className="w-1.5 h-1.5 bg-mill-scale rounded-sm shrink-0" aria-hidden="true" />
              </div>
              <span className="relative z-10 font-mono text-title-md font-bold leading-none text-light-primary tabular-nums whitespace-nowrap">
                {capCopy.metricVal}
              </span>
              <span className="relative z-10 font-body text-[9px] leading-none text-light-on-surface-variant whitespace-nowrap truncate">
                {capCopy.metricLbl}
              </span>
            </div>

            {thumbPairs.map((tile, idx) => {
              const isChosen = selectedThumbIdx === idx;
              return (
                <button
                  key={tile.src}
                  type="button"
                  onClick={() => setSelectedThumbIdx(idx)}
                  aria-label={tile.tag}
                  aria-pressed={isChosen}
                  className={`col-span-1 relative h-14 overflow-hidden rounded-sm border bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary cursor-pointer ${
                    isChosen
                      ? "border-light-primary ring-1 ring-light-primary"
                      : "border-light-outline-variant"
                  }`}
                >
                  <FadeImage
                    src={tile.src}
                    alt={tile.tag}
                    fill
                    loading={isActive ? "eager" : undefined}
                    sizes="(min-width: 1024px) 22vw, 18vw"
                    className="object-cover steel-img-tone"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
