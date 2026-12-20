"use client";

import { ArrowDown } from "lucide-react";
import { CHAPTERS, type Lang } from "@/data/namLongData";

interface StoryRailProps {
  lang: Lang;
  activeChapterIdx: number;
  onGoToChapter: (idx: number) => void;
}

export default function StoryRail({
  lang,
  activeChapterIdx,
  onGoToChapter,
}: StoryRailProps) {
  const isLast = activeChapterIdx === CHAPTERS.length - 1;

  return (
    <nav
      id="story-rail"
      aria-label={lang === "en" ? "Story progress" : "Tiến trình câu chuyện"}
      className="hidden lg:flex flex-col items-center gap-3 fixed left-6 top-1/2 -translate-y-1/2 z-30"
    >
      {CHAPTERS.map((ch, i) => {
        const isAct = i === activeChapterIdx;
        const title = lang === "en" ? ch.railTitleEn : ch.railTitleVi;
        return (
          <a
            key={ch.id}
            href={`#${ch.id}`}
            title={title}
            aria-current={isAct ? "step" : undefined}
            onClick={(e) => {
              e.preventDefault();
              onGoToChapter(i);
            }}
            className={
              isAct
                ? "w-3 h-3 rounded-full bg-light-primary ring-4 ring-light-primary/15 transition-all duration-300"
                : "w-1.5 h-1.5 rounded-full bg-light-outline-variant hover:bg-light-primary hover:scale-125 transition-all duration-300"
            }
          >
            <span className="sr-only">{title}</span>
          </a>
        );
      })}
      <button
        id="rail-next-btn"
        type="button"
        onClick={() => onGoToChapter((activeChapterIdx + 1) % CHAPTERS.length)}
        aria-label={
          isLast
            ? lang === "en"
              ? "Back to top"
              : "Về đầu trang"
            : lang === "en"
              ? "Scroll to next chapter"
              : "Cuộn tới chương tiếp theo"
        }
        className={`mt-1 inline-flex items-center justify-center w-6 h-8 overflow-visible text-light-primary/75 hover:text-light-primary transition-all duration-500 cursor-pointer ${
          isLast ? "rotate-180" : ""
        }`}
      >
        <ArrowDown className="w-3.5 h-3.5 animate-scroll-drop" aria-hidden="true" />
      </button>
    </nav>
  );
}
