"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import FadeImage from "@/components/FadeImage";
import { GLOBAL_COPY, POSTS, type Lang } from "@/data/namLongData";

interface Chapter06NewsProps {
  lang: Lang;
  isActive: boolean;
  onGoToContact: () => void;
}

export default function Chapter06News({
  lang,
  isActive,
  onGoToContact,
}: Chapter06NewsProps) {
  const [activePostId, setActivePostId] = useState<string | null>(null);
  const [coverPostId, setCoverPostId] = useState<string>("market");
  const copy = GLOBAL_COPY[lang];

  const activePost = POSTS.find((p) => p.id === activePostId) ?? null;
  const coverPost = POSTS.find((p) => p.id === coverPostId) ?? POSTS[0];
  const coverCopy = coverPost[lang];

  const handleOpenPost = (id: string) => {
    setCoverPostId(id);
    setActivePostId(id);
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

      {/* Desktop Right Dynamic Cover Frame (stacked crossfade layers for 0ms hover/click switch) */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[50%] h-full z-10">
        <div className="relative w-full h-full bg-light-surface-container overflow-hidden">
          {POSTS.map((post) => {
            const isShown = post.id === coverPost.id;
            return (
              <div
                key={post.id}
                aria-hidden={!isShown}
                className={`absolute inset-0 transition-opacity duration-300 ease-out ${
                  isShown ? "opacity-100 z-[1]" : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                <FadeImage
                  src={post.img}
                  alt={post[lang].title}
                  fill
                  loading={isActive ? "eager" : undefined}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-center steel-img-tone"
                />
              </div>
            );
          })}
          <div className="absolute inset-0 bg-marine-slate/5 mix-blend-multiply pointer-events-none z-[2]" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-forge-charcoal/45 via-forge-charcoal/10 to-transparent pointer-events-none z-[2]" />
          <div className="absolute bottom-6 left-6 z-20 bg-light-surface/95 backdrop-blur-sm border border-light-outline-variant px-gutter-md py-gutter-sm flex items-center gap-gutter-md">
            <span className="w-2 h-2 bg-light-primary rounded-sm" />
            <span className="font-mono text-mono-code uppercase tracking-widest text-light-on-surface tabular-nums">
              {coverCopy.code}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 flex-1 flex flex-col justify-center lg:justify-start lg:flex-row lg:items-center px-5 lg:px-0 py-3 lg:py-0 gap-3 lg:gap-0 lg:pointer-events-none">
        <div className="w-full lg:w-[44%] lg:pl-20 lg:pointer-events-auto">
          <AnimatePresence mode="wait">
            {!activePost ? (
              <motion.div
                key="news-list"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-gutter-md"
              >
                <div className="inline-flex items-center gap-3 self-start">
                  <span className="w-6 h-0.5 bg-mill-scale" aria-hidden="true" />
                  <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
                    {copy.newsEyebrow}
                  </span>
                </div>

                <h2 className="font-headline text-headline-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
                  {copy.newsHeadline}
                </h2>

                <div className="flex flex-col divide-y divide-light-outline-variant border-y border-light-outline-variant">
                  {POSTS.map((post) => {
                    const pc = post[lang];
                    const isFocused = coverPostId === post.id;
                    return (
                      <button
                        key={post.id}
                        type="button"
                        onMouseEnter={() => setCoverPostId(post.id)}
                        onFocus={() => setCoverPostId(post.id)}
                        onClick={() => handleOpenPost(post.id)}
                        className={`group w-full py-gutter-sm flex items-center justify-between gap-gutter-md text-left transition-all hover:bg-light-surface-container/55 px-2 -mx-2 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary cursor-pointer ${
                          isFocused
                            ? "bg-light-surface-container/70 border-l-2 border-light-primary pl-3"
                            : "border-l-2 border-transparent"
                        }`}
                      >
                        <div className="flex flex-col gap-gutter-xs min-w-0">
                          <span className="font-mono text-mono-code text-light-primary tabular-nums">
                            {pc.code}
                          </span>
                          <span
                            className={`font-title text-title-md group-hover:text-light-primary group-hover:translate-x-1 transition-all duration-300 text-balance ${
                              isFocused ? "text-light-primary" : "text-light-on-surface"
                            }`}
                          >
                            {pc.title}
                          </span>
                        </div>
                        <ArrowRight
                          className={`w-4 h-4 group-hover:text-light-primary group-hover:translate-x-0.5 transition-all duration-300 shrink-0 ${
                            isFocused ? "text-light-primary" : "text-light-primary/60"
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.article
                key={`post-detail-${activePost.id}`}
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
                    onClick={() => setActivePostId(null)}
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-light-surface-container border border-light-primary/45 text-light-primary font-label text-label-sm uppercase tracking-widest rounded-sm hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>{copy.postBack}</span>
                  </button>
                  <span className="font-mono text-mono-code uppercase tracking-widest text-light-secondary tabular-nums">
                    {activePost[lang].code}
                  </span>
                </div>

                <div className="flex flex-col gap-2 pt-1">
                  <div className="inline-flex items-center gap-3 self-start">
                    <span className="w-5 h-0.5 bg-mill-scale" aria-hidden="true" />
                    <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
                      {activePost[lang].eyebrow}
                    </span>
                  </div>
                  <h3 className="font-headline text-title-lg lg:text-headline-md text-light-on-surface text-balance">
                    {activePost[lang].title}
                  </h3>
                </div>

                <div className="flex flex-col gap-gutter-md">
                  <div
                    id="post-scroll-body"
                    tabIndex={0}
                    className="post-scrollbar max-h-[240px] lg:max-h-[380px] overflow-y-auto overscroll-contain pr-3 flex flex-col gap-3 border-y border-light-outline-variant py-gutter-sm focus:outline-none"
                  >
                    <p className="font-body text-body-md text-light-on-surface">
                      {activePost[lang].p1}
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {activePost[lang].p2}
                    </p>
                    <div className="flex flex-col gap-2 pt-1 border-t border-light-outline-variant/60">
                      {activePost[lang].highlights.map((item) => (
                        <div key={item} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-sm bg-mill-scale mt-2 shrink-0" />
                          <span className="font-mono text-mono-code text-light-on-surface leading-relaxed">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-0.5">
                    <button
                      type="button"
                      onClick={onGoToContact}
                      className="inline-flex items-center gap-2 px-gutter-md py-gutter-sm bg-light-primary text-light-on-primary font-label text-label-sm uppercase tracking-widest rounded-sm hover:bg-marine-slate/90 transition-colors cursor-pointer"
                    >
                      <span>{activePost[lang].cta}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const idx = POSTS.findIndex((p) => p.id === activePost.id);
                        const next = POSTS[(idx + 1) % POSTS.length];
                        handleOpenPost(next.id);
                      }}
                      className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase tracking-widest text-light-primary hover:text-light-secondary transition-colors cursor-pointer"
                    >
                      <span>{copy.postNext}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Cover (layered for instant switching) */}
        <div className="lg:hidden relative w-full h-32 overflow-hidden bg-light-surface-container border border-light-outline-variant rounded-sm">
          {POSTS.map((post) => {
            const isShown = post.id === coverPost.id;
            return (
              <div
                key={`mob-${post.id}`}
                aria-hidden={!isShown}
                className={`absolute inset-0 transition-opacity duration-200 ${
                  isShown ? "opacity-100 z-[1]" : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                <FadeImage
                  src={post.img}
                  alt={post[lang].title}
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
            {coverCopy.code}
          </span>
        </div>
      </div>
    </div>
  );
}
