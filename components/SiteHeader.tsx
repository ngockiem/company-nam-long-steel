"use client";

import { Menu } from "lucide-react";
import { CHAPTERS, type Lang } from "@/data/namLongData";

interface SiteHeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  activeChapterIdx: number;
  onGoToChapter: (idx: number) => void;
  onOpenDrawer: () => void;
}

export default function SiteHeader({
  lang,
  onChangeLang,
  activeChapterIdx,
  onGoToChapter,
  onOpenDrawer,
}: SiteHeaderProps) {
  const currentChapter = CHAPTERS[activeChapterIdx] ?? CHAPTERS[0];
  const badgeText = lang === "en" ? currentChapter.badgeEn : currentChapter.badgeVi;

  return (
    <header className="sticky top-0 shrink-0 z-40 flex items-center justify-between px-4 sm:px-5 lg:px-page-margin py-2.5 lg:py-4 bg-light-surface border-b border-light-outline-variant/60">
      <a
        href="#sec-01"
        onClick={(e) => {
          e.preventDefault();
          onGoToChapter(0);
        }}
        className="inline-flex items-center gap-3 sm:gap-gutter-md min-w-0 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
      >
        <svg
          width="32"
          height="24"
          viewBox="0 0 32 24"
          fill="none"
          aria-hidden="true"
          className="text-light-primary shrink-0 w-7 h-5 sm:w-8 sm:h-6"
        >
          <polygon points="0,0 12,0 22,12 12,24 0,24 10,12" fill="currentColor" />
          <polygon points="16,0 22,0 32,12 22,24 16,24 26,12" fill="#9E6B43" />
        </svg>
        <div className="flex flex-col min-w-0">
          <span className="font-headline text-sm sm:text-title-md tracking-widest uppercase text-light-on-surface leading-none whitespace-nowrap">
            NAM LONG
          </span>
          <span className="font-mono text-[10px] sm:text-mono-code uppercase text-light-on-surface-variant mt-0.5 whitespace-nowrap">
            STEEL
          </span>
        </div>
      </a>

      <div className="flex items-center gap-2 sm:gap-gutter-sm shrink-0">
        <div className="hidden md:inline-flex items-center gap-2 px-3 h-10 border border-light-outline-variant bg-light-surface/90 rounded-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-mill-scale" aria-hidden="true" />
          <span
            id="header-chapter-badge"
            className="font-mono text-mono-code uppercase tracking-widest text-light-on-surface tabular-nums whitespace-nowrap"
          >
            {badgeText}
          </span>
        </div>

        <div
          role="group"
          aria-label={lang === "en" ? "Select language" : "Chọn ngôn ngữ"}
          className="inline-flex items-center h-9 sm:h-10 border border-light-outline-variant rounded-sm bg-light-surface font-label text-label-sm tracking-widest"
        >
          <button
            id="lang-vi"
            type="button"
            onClick={() => onChangeLang("vi")}
            aria-pressed={lang === "vi"}
            className={`px-2.5 sm:px-3 h-full transition-colors cursor-pointer ${
              lang === "vi"
                ? "text-light-primary bg-light-surface-container font-semibold"
                : "text-light-on-surface-variant hover:text-light-primary"
            }`}
          >
            VI
          </button>
          <span className="w-px h-4 bg-light-outline-variant" aria-hidden="true" />
          <button
            id="lang-en"
            type="button"
            onClick={() => onChangeLang("en")}
            aria-pressed={lang === "en"}
            className={`px-2.5 sm:px-3 h-full transition-colors cursor-pointer ${
              lang === "en"
                ? "text-light-primary bg-light-surface-container font-semibold"
                : "text-light-on-surface-variant hover:text-light-primary"
            }`}
          >
            EN
          </button>
        </div>

        <button
          id="open-nav-drawer"
          type="button"
          onClick={onOpenDrawer}
          aria-label={lang === "en" ? "Open navigation menu" : "Mở danh mục điều hướng"}
          className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 border border-light-outline-variant bg-light-surface text-light-on-surface rounded-sm hover:border-light-primary hover:text-light-primary transition-colors duration-state-change cursor-pointer"
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
