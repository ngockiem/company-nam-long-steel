"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import DemoNotice from "@/components/DemoNotice";
import ImagePreloader from "@/components/ImagePreloader";
import NavDrawer from "@/components/NavDrawer";
import SiteHeader from "@/components/SiteHeader";
import StoryRail from "@/components/StoryRail";
import Chapter01Home from "@/components/chapters/Chapter01Home";
import Chapter02About from "@/components/chapters/Chapter02About";
import Chapter03Products from "@/components/chapters/Chapter03Products";
import Chapter04Capabilities from "@/components/chapters/Chapter04Capabilities";
import Chapter05Projects from "@/components/chapters/Chapter05Projects";
import Chapter06News from "@/components/chapters/Chapter06News";
import Chapter07Contact from "@/components/chapters/Chapter07Contact";
import { CHAPTERS, type Lang } from "@/data/namLongData";

export default function ScrollytellingApp() {
  const searchParams = useSearchParams();
  const [lang, setLang] = useState<Lang>("vi");
  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(0);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [preselectedRfqCat, setPreselectedRfqCat] = useState<number | null>(null);

  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const activeIdxRef = useRef(0);
  const drawerOpenRef = useRef(false);
  const transitioningRef = useRef(false);
  const lockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wheelAccRef = useRef(0);
  const wheelResetRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartYRef = useRef(0);
  const touchTargetRef = useRef<EventTarget | null>(null);

  activeIdxRef.current = activeChapterIdx;
  drawerOpenRef.current = drawerOpen;

  const handleChangeLang = useCallback((nextLang: Lang) => {
    setLang(nextLang);
    if (typeof document !== "undefined") {
      document.documentElement.lang = nextLang;
    }
  }, []);

  const goToChapter = useCallback((targetIdx: number, force = false) => {
    const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, targetIdx));
    if (clamped === activeIdxRef.current && !force) return;
    if (transitioningRef.current && !force) return;

    transitioningRef.current = true;
    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    lockTimerRef.current = setTimeout(() => {
      transitioningRef.current = false;
    }, 720);

    setActiveChapterIdx(clamped);
    const sec = sectionRefs.current[clamped];
    if (sec) sec.scrollTop = 0;
  }, []);

  // Optional initial ?chapter=sec-03 or #sec-03 support
  useEffect(() => {
    const param = searchParams.get("chapter");
    const hash = typeof window !== "undefined" ? window.location.hash.replace("#", "") : "";
    const target = param || hash;
    if (target) {
      const idx = CHAPTERS.findIndex((c) => c.id === target);
      if (idx !== -1) {
        goToChapter(idx, true);
      }
    }
  }, [searchParams, goToChapter]);

  // Scrollytelling Wheel / Touch / Keyboard Engine
  useEffect(() => {
    const canInnerScroll = (target: EventTarget | null, deltaY: number) => {
      const el = target instanceof Element ? target : null;
      const postBody = el ? el.closest("#post-scroll-body") : null;
      if (postBody && postBody.scrollHeight > postBody.clientHeight + 2) {
        if (deltaY > 0 && postBody.scrollTop + postBody.clientHeight < postBody.scrollHeight - 2) {
          return true;
        }
        if (deltaY < 0 && postBody.scrollTop > 2) return true;
      }

      const activeSec = sectionRefs.current[activeIdxRef.current];
      if (activeSec && activeSec.scrollHeight > activeSec.clientHeight + 4) {
        if (
          deltaY > 0 &&
          activeSec.scrollTop + activeSec.clientHeight < activeSec.scrollHeight - 4
        ) {
          return true;
        }
        if (deltaY < 0 && activeSec.scrollTop > 4) return true;
      }
      return false;
    };

    const onWheel = (e: WheelEvent) => {
      if (drawerOpenRef.current) return;
      if (canInnerScroll(e.target, e.deltaY)) return;
      e.preventDefault();
      if (transitioningRef.current) return;

      wheelAccRef.current += e.deltaY;
      if (wheelResetRef.current) clearTimeout(wheelResetRef.current);
      wheelResetRef.current = setTimeout(() => {
        wheelAccRef.current = 0;
      }, 160);

      if (wheelAccRef.current >= 28) {
        wheelAccRef.current = 0;
        if (activeIdxRef.current < CHAPTERS.length - 1) {
          goToChapter(activeIdxRef.current + 1);
        }
      } else if (wheelAccRef.current <= -28) {
        wheelAccRef.current = 0;
        if (activeIdxRef.current > 0) {
          goToChapter(activeIdxRef.current - 1);
        }
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches && e.touches.length === 1) {
        touchStartYRef.current = e.touches[0].clientY;
        touchTargetRef.current = e.target;
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (drawerOpenRef.current) return;
      if (!e.changedTouches || !e.changedTouches.length) return;
      const deltaY = touchStartYRef.current - e.changedTouches[0].clientY;
      if (Math.abs(deltaY) < 48) return;
      if (canInnerScroll(touchTargetRef.current, deltaY)) return;
      if (deltaY > 0 && activeIdxRef.current < CHAPTERS.length - 1) {
        goToChapter(activeIdxRef.current + 1);
      } else if (deltaY < 0 && activeIdxRef.current > 0) {
        goToChapter(activeIdxRef.current - 1);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (drawerOpenRef.current) return;
      const tag =
        e.target instanceof HTMLElement ? e.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        if (activeIdxRef.current < CHAPTERS.length - 1) {
          e.preventDefault();
          goToChapter(activeIdxRef.current + 1);
        }
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        if (activeIdxRef.current > 0) {
          e.preventDefault();
          goToChapter(activeIdxRef.current - 1);
        }
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [goToChapter]);

  const handleRequestQuote = useCallback(
    (categoryIdx: number) => {
      setPreselectedRfqCat(categoryIdx);
      goToChapter(6, true);
    },
    [goToChapter]
  );

  return (
    <div className="flex flex-col h-full w-full overflow-hidden">
      <DemoNotice />

      <SiteHeader
        lang={lang}
        onChangeLang={handleChangeLang}
        activeChapterIdx={activeChapterIdx}
        onGoToChapter={(idx) => goToChapter(idx, true)}
        onOpenDrawer={() => setDrawerOpen(true)}
      />

      <StoryRail
        lang={lang}
        activeChapterIdx={activeChapterIdx}
        onGoToChapter={(idx) => goToChapter(idx, true)}
      />

      <main
        id="scrollytelling-root"
        className="relative flex-1 min-h-0 w-full overflow-hidden"
      >
        {CHAPTERS.map((ch, idx) => {
          const isActive = idx === activeChapterIdx;
          const isPrev = idx < activeChapterIdx;
          return (
            <motion.section
              key={ch.id}
              id={ch.id}
              ref={(el) => {
                sectionRefs.current[idx] = el;
              }}
              aria-hidden={!isActive}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                y: isActive ? 0 : isPrev ? -28 : 28,
                scale: isActive ? 1 : 0.978,
              }}
              transition={{
                duration: 0.68,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                pointerEvents: isActive ? "auto" : "none",
                visibility: isActive ? "visible" : "hidden",
                zIndex: isActive ? 10 : 1,
              }}
              className="absolute inset-0 w-full h-full overflow-y-auto overflow-x-hidden no-scrollbar"
            >
              {idx === 0 && (
                <Chapter01Home lang={lang} onGoToChapter={(i) => goToChapter(i, true)} />
              )}
              {idx === 1 && <Chapter02About lang={lang} isActive={isActive} />}
              {idx === 2 && (
                <Chapter03Products
                  lang={lang}
                  isActive={isActive}
                  onRequestQuote={handleRequestQuote}
                />
              )}
              {idx === 3 && <Chapter04Capabilities lang={lang} isActive={isActive} />}
              {idx === 4 && <Chapter05Projects lang={lang} isActive={isActive} />}
              {idx === 5 && (
                <Chapter06News
                  lang={lang}
                  isActive={isActive}
                  onGoToContact={() => goToChapter(6, true)}
                />
              )}
              {idx === 6 && (
                <Chapter07Contact
                  lang={lang}
                  isActive={isActive}
                  preselectedCatIdx={preselectedRfqCat}
                  onGoToTop={() => goToChapter(0, true)}
                />
              )}
            </motion.section>
          );
        })}
      </main>

      <NavDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lang={lang}
        activeChapterIdx={activeChapterIdx}
        onSelectChapter={(idx) => goToChapter(idx, true)}
      />

      <ImagePreloader activeChapterIdx={activeChapterIdx} />
    </div>
  );
}
