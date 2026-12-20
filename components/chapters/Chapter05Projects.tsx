"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import FadeImage from "@/components/FadeImage";
import { GLOBAL_COPY, PROJECTS, type Lang } from "@/data/namLongData";

interface Chapter05ProjectsProps {
  lang: Lang;
  isActive: boolean;
}

const ALL_PROJECTS = [...PROJECTS.domestic, ...PROJECTS.international];

export default function Chapter05Projects({ lang, isActive }: Chapter05ProjectsProps) {
  const [activeTab, setActiveTab] = useState<"domestic" | "international">("domestic");
  const [activeProjId, setActiveProjId] = useState<string>(PROJECTS.domestic[0].id);
  const copy = GLOBAL_COPY[lang];

  const items = PROJECTS[activeTab];
  const activeProj = items.find((p) => p.id === activeProjId) ?? items[0];

  const handleSwitchTab = (tab: "domestic" | "international") => {
    if (tab === activeTab) return;
    setActiveTab(tab);
    setActiveProjId(PROJECTS[tab][0].id);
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

      {/* Desktop Right Showcase (50% full height & width, borderless, layered for instant switches) */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[50%] h-full z-10 overflow-hidden bg-light-surface-container">
        {ALL_PROJECTS.map((proj) => {
          const pc = proj[lang];
          const isProjActive = proj.id === activeProj.id;
          return (
            <div
              key={proj.id}
              aria-hidden={!isProjActive}
              className={`absolute inset-0 flex flex-col gap-1 w-full h-full transition-opacity duration-300 ease-out ${
                isProjActive ? "opacity-100 z-[1] pointer-events-auto" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <div className="group relative flex-[7] min-h-0">
                <div className="relative w-full h-full bg-light-surface-container overflow-hidden">
                  <FadeImage
                    src={proj.heroImg}
                    alt={pc.name}
                    fill
                    loading={isActive ? "eager" : undefined}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover object-center steel-img-tone transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-marine-slate/5 mix-blend-multiply pointer-events-none" />
                </div>
                <div className="absolute bottom-4 left-4 z-10 bg-light-surface/95 backdrop-blur-sm border border-light-outline-variant px-2.5 py-1 flex items-center gap-2 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out pointer-events-none">
                  <span className="w-1.5 h-1.5 bg-mill-scale rounded-sm shrink-0" />
                  <span className="font-mono text-[10px] leading-tight uppercase tracking-wider text-light-on-surface tabular-nums">
                    {pc.badge}
                  </span>
                </div>
              </div>

              <div className="flex-[3] min-h-0 grid grid-cols-4 gap-1">
                {proj.details.map((d) => {
                  const tag = lang === "en" ? d.enTag : d.viTag;
                  return (
                    <figure
                      key={d.img}
                      className="group relative w-full h-full overflow-hidden bg-light-surface-container"
                    >
                      <FadeImage
                        src={d.img}
                        alt={tag}
                        fill
                        loading={isActive ? "eager" : undefined}
                        sizes="14vw"
                        className="object-cover steel-img-tone transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                      <figcaption className="absolute bottom-0 left-0 right-0 z-10 bg-light-surface/95 px-2 py-1 font-mono text-[10px] leading-tight uppercase tracking-wider text-light-on-surface truncate translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                        {tag}
                      </figcaption>
                    </figure>
                  );
                })}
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
              {copy.projEyebrow}
            </span>
          </div>

          <h2 className="font-headline text-headline-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            {copy.projHeadline}
          </h2>

          <div
            role="tablist"
            aria-label={lang === "en" ? "Project category" : "Phân loại dự án"}
            className="relative grid grid-cols-2 border-b border-light-outline-variant self-start w-full max-w-xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "domestic"}
              onClick={() => handleSwitchTab("domestic")}
              className={`py-2.5 px-3 text-left font-label text-label-sm uppercase tracking-widest transition-colors duration-300 cursor-pointer ${
                activeTab === "domestic"
                  ? "text-light-primary"
                  : "text-light-on-surface-variant hover:text-light-primary"
              }`}
            >
              {copy.tabDom}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "international"}
              onClick={() => handleSwitchTab("international")}
              className={`py-2.5 px-3 text-left font-label text-label-sm uppercase tracking-widest transition-colors duration-300 cursor-pointer ${
                activeTab === "international"
                  ? "text-light-primary"
                  : "text-light-on-surface-variant hover:text-light-primary"
              }`}
            >
              {copy.tabInt}
            </button>
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-light-primary transition-transform duration-300 ease-out"
              style={{
                transform:
                  activeTab === "international" ? "translateX(100%)" : "translateX(0)",
              }}
            />
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col divide-y divide-light-outline-variant border-b border-light-outline-variant"
          >
            {items.map((proj) => {
              const isAct = proj.id === activeProj.id;
              const pc = proj[lang];
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setActiveProjId(proj.id)}
                  className={`group w-full py-gutter-sm px-2 -mx-2 rounded-sm flex items-center justify-between gap-gutter-md text-left hover:bg-light-surface-container/60 transition-colors cursor-pointer ${
                    isAct ? "bg-light-surface-container/75" : ""
                  }`}
                >
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span
                      className={`font-title text-title-md group-hover:translate-x-1 transition-all duration-300 truncate ${
                        isAct
                          ? "text-light-primary"
                          : "text-light-on-surface group-hover:text-light-primary"
                      }`}
                    >
                      {pc.name}
                    </span>
                    <span className="font-body text-label-sm text-light-on-surface-variant truncate">
                      {pc.scope}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-2 shrink-0">
                    <span className="font-mono text-mono-code text-light-primary tabular-nums">
                      {proj.tonnage}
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
          </motion.div>
        </div>

        {/* Mobile Project Showcase (layered for instant switching) */}
        <div className="lg:hidden flex flex-col gap-2 w-full">
          <div className="relative w-full h-36 overflow-hidden bg-light-surface-container border border-light-outline-variant rounded-sm">
            {ALL_PROJECTS.map((proj) => {
              const isProjActive = proj.id === activeProj.id;
              return (
                <div
                  key={`mob-${proj.id}`}
                  aria-hidden={!isProjActive}
                  className={`absolute inset-0 transition-opacity duration-200 ${
                    isProjActive ? "opacity-100 z-[1]" : "opacity-0 z-0 pointer-events-none"
                  }`}
                >
                  <FadeImage
                    src={proj.heroImg}
                    alt={proj[lang].name}
                    fill
                    loading={isActive ? "eager" : undefined}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover steel-img-tone"
                  />
                </div>
              );
            })}
            <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-forge-charcoal/45 to-transparent pointer-events-none z-[2]" />
            <span className="absolute bottom-1.5 left-1.5 max-w-[calc(100%-0.75rem)] truncate bg-light-surface/95 px-2 py-0.5 border border-light-outline-variant rounded-sm font-mono text-[10px] leading-tight tracking-wide text-light-on-surface z-10">
              {activeProj[lang].badge}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
