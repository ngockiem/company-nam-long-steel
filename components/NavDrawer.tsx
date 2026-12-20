"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { CHAPTERS, GLOBAL_COPY, type Lang } from "@/data/namLongData";

interface NavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Lang;
  activeChapterIdx: number;
  onSelectChapter: (idx: number) => void;
}

export default function NavDrawer({
  isOpen,
  onClose,
  lang,
  activeChapterIdx,
  onSelectChapter,
}: NavDrawerProps) {
  const copy = GLOBAL_COPY[lang];

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const handleNavigate = (idx: number) => {
    onClose();
    setTimeout(() => {
      onSelectChapter(idx);
    }, 160);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-title"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            onClick={onClose}
            className="absolute inset-0 bg-forge-charcoal/45 backdrop-blur-[5px]"
            aria-hidden="true"
          />

          {/* Sliding Panel */}
          <motion.aside
            initial={{ x: "100%", opacity: 0.6 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0.6 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 h-full w-full max-w-md bg-light-surface text-light-on-surface border-l border-light-outline-variant shadow-[-24px_0_64px_rgba(17,21,26,0.14)] flex flex-col justify-between overflow-hidden"
          >
            <div className="relative h-full flex flex-col justify-between bg-steel-atmosphere">
              <div
                className="absolute inset-0 bg-technical-grid opacity-70 pointer-events-none"
                aria-hidden="true"
              />

              {/* Drawer Header */}
              <div className="relative z-10 flex items-center justify-between px-6 sm:px-gutter-xl py-5 sm:py-gutter-lg border-b border-light-outline-variant bg-light-surface/80 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <svg
                    width="26"
                    height="20"
                    viewBox="0 0 32 24"
                    fill="none"
                    aria-hidden="true"
                    className="text-light-primary shrink-0"
                  >
                    <polygon points="0,0 12,0 22,12 12,24 0,24 10,12" fill="currentColor" />
                    <polygon points="16,0 22,0 32,12 22,24 16,24 26,12" fill="#9E6B43" />
                  </svg>
                  <div className="flex flex-col">
                    <h2
                      id="drawer-title"
                      className="font-headline text-title-md uppercase tracking-widest text-light-on-surface leading-none"
                    >
                      NAM LONG
                    </h2>
                    <span className="font-mono text-mono-code uppercase tracking-widest text-light-secondary mt-0.5">
                      {copy.drawerSubtitle}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={lang === "en" ? "Close menu" : "Đóng menu"}
                  className="inline-flex items-center justify-center w-10 h-10 border border-light-outline-variant bg-light-surface rounded-sm text-light-on-surface hover:border-light-primary hover:bg-light-primary hover:text-light-on-primary transition-all duration-300 cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav
                aria-label={lang === "en" ? "Chapter navigation" : "Điều hướng chương"}
                className="relative z-10 flex-1 overflow-y-auto px-6 sm:px-gutter-xl py-gutter-md flex flex-col justify-center gap-1"
              >
                {CHAPTERS.map((ch, i) => {
                  const isAct = i === activeChapterIdx;
                  const label = lang === "en" ? ch.navEn : ch.navVi;
                  const num = String(i + 1).padStart(2, "0");
                  return (
                    <motion.a
                      key={ch.id}
                      href={`#${ch.id}`}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.36,
                        delay: 0.04 + i * 0.03,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigate(i);
                      }}
                      className={`group flex items-center justify-between gap-3 px-3.5 py-2.5 sm:py-3 rounded-sm border-l-2 transition-colors duration-200 ${
                        isAct
                          ? "border-light-primary bg-light-surface-container/75 text-light-primary"
                          : "border-transparent text-light-on-surface hover:border-light-primary/60 hover:bg-light-surface-container/65 hover:text-light-primary"
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`font-mono text-mono-code tabular-nums w-6 shrink-0 transition-colors ${
                            isAct
                              ? "text-light-secondary"
                              : "text-light-on-surface-variant group-hover:text-light-primary"
                          }`}
                        >
                          {num}
                        </span>
                        <span className="font-headline text-title-lg sm:text-headline-md group-hover:translate-x-1 transition-transform duration-300 truncate">
                          {label}
                        </span>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 text-light-primary shrink-0 transition-all duration-300 ${
                          isAct
                            ? "opacity-100 translate-x-0"
                            : "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                        }`}
                        aria-hidden="true"
                      />
                    </motion.a>
                  );
                })}
              </nav>

              {/* Drawer Footer */}
              <div className="relative z-10 px-6 sm:px-gutter-xl py-4 sm:py-gutter-lg border-t border-light-outline-variant bg-light-surface/75 backdrop-blur-sm flex items-center justify-between gap-4">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface">
                    NAM LONG STEEL
                  </span>
                  <span className="font-mono text-mono-code text-light-on-surface-variant tabular-nums truncate">
                    028 3822 xxxx · lienhe@nklamweb.com
                  </span>
                </div>
                <a
                  href="#sec-07"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(6);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-light-primary text-light-on-primary font-label text-label-sm uppercase tracking-widest rounded-sm hover:bg-marine-slate/90 transition-colors shrink-0"
                >
                  <span>{copy.drawerQuote}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
