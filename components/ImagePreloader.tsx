"use client";

import { useEffect } from "react";
import { getImageProps } from "next/image";
import { decodedSrcCache } from "@/components/FadeImage";
import {
  ABOUT_SLIDES,
  CAPABILITIES,
  CONTACT_SLIDES,
  POSTS,
  PRODUCTS,
  PROJECTS,
} from "@/data/namLongData";

interface PreloadSpec {
  src: string;
  sizes: string;
}

const CHAPTER_IMAGE_GROUPS: PreloadSpec[][] = [
  // 0: Home (priority images already loaded)
  [],
  // 1: About
  ABOUT_SLIDES.map((s) => ({ src: s.src, sizes: "(min-width: 1024px) 50vw, 100vw" })),
  // 2: Products
  PRODUCTS.flatMap((p) =>
    p.images.map((im) => ({ src: im.src, sizes: "(min-width: 1024px) 25vw, 100vw" }))
  ),
  // 3: Capabilities
  CAPABILITIES.flatMap((c) => [
    { src: c.heroImg, sizes: "(min-width: 1024px) 30vw, 100vw" },
    { src: c.metricBg, sizes: "(min-width: 1024px) 30vw, 33vw" },
    { src: c.t1Img, sizes: "(min-width: 1024px) 22vw, 18vw" },
    { src: c.t3Img, sizes: "(min-width: 1024px) 22vw, 18vw" },
    { src: c.t4Img, sizes: "(min-width: 1024px) 22vw, 18vw" },
    { src: c.t5Img, sizes: "(min-width: 1024px) 22vw, 18vw" },
  ]),
  // 4: Projects (Domestic + International)
  [...PROJECTS.domestic, ...PROJECTS.international].flatMap((p) => [
    { src: p.heroImg, sizes: "(min-width: 1024px) 50vw, 100vw" },
    ...p.details.map((d) => ({ src: d.img, sizes: "14vw" })),
  ]),
  // 5: News & Careers
  POSTS.map((p) => ({ src: p.img, sizes: "(min-width: 1024px) 50vw, 100vw" })),
  // 6: Contact
  CONTACT_SLIDES.map((s) => ({ src: s.src, sizes: "50vw" })),
];

const prewarmedKeys = new Set<string>();

function preloadNextImage(spec: PreloadSpec): Promise<void> {
  const cacheKey = `${spec.src}|${spec.sizes}`;
  if (prewarmedKeys.has(cacheKey)) {
    return Promise.resolve();
  }
  prewarmedKeys.add(cacheKey);

  return new Promise((resolve) => {
    try {
      const { props } = getImageProps({
        src: spec.src,
        alt: "",
        fill: true,
        sizes: spec.sizes,
      });

      const img = new window.Image();
      img.decoding = "async";
      img.referrerPolicy = "no-referrer";

      const done = () => {
        decodedSrcCache.add(spec.src);
        resolve();
      };

      img.onload = done;
      img.onerror = () => resolve();

      if (props.sizes) img.sizes = props.sizes;
      if (props.srcSet) img.srcset = props.srcSet;
      img.src = props.src;

      if (img.complete && img.naturalWidth > 0) {
        done();
      }
    } catch {
      resolve();
    }
  });
}

async function runQueue(specs: PreloadSpec[], concurrency: number, signal: { cancelled: boolean }) {
  const queue = specs.filter((s) => !prewarmedKeys.has(`${s.src}|${s.sizes}`));
  if (queue.length === 0) return;

  let cursor = 0;
  const workers = Array.from({ length: Math.min(concurrency, queue.length) }, async () => {
    while (!signal.cancelled && cursor < queue.length) {
      const idx = cursor++;
      await preloadNextImage(queue[idx]);
    }
  });
  await Promise.all(workers);
}

interface ImagePreloaderProps {
  activeChapterIdx: number;
}

export default function ImagePreloader({ activeChapterIdx }: ImagePreloaderProps) {
  // High-priority prewarm for current chapter and immediate neighbors
  useEffect(() => {
    const signal = { cancelled: false };
    const immediateSpecs: PreloadSpec[] = [
      ...(CHAPTER_IMAGE_GROUPS[activeChapterIdx] ?? []),
      ...(CHAPTER_IMAGE_GROUPS[activeChapterIdx + 1] ?? []),
      ...(CHAPTER_IMAGE_GROUPS[activeChapterIdx - 1] ?? []),
    ];

    void runQueue(immediateSpecs, 4, signal);

    return () => {
      signal.cancelled = true;
    };
  }, [activeChapterIdx]);

  // Background idle prewarm for all remaining chapters so any random jump/click is instant
  useEffect(() => {
    const signal = { cancelled: false };
    const allSpecs = CHAPTER_IMAGE_GROUPS.flat();

    let idleHandle: number | null = null;
    const timer = window.setTimeout(() => {
      const start = () => {
        if (!signal.cancelled) {
          void runQueue(allSpecs, 3, signal);
        }
      };

      if ("requestIdleCallback" in window) {
        idleHandle = window.requestIdleCallback(start, { timeout: 1500 });
      } else {
        start();
      }
    }, 500);

    return () => {
      signal.cancelled = true;
      window.clearTimeout(timer);
      if (idleHandle !== null && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleHandle);
      }
    };
  }, []);

  return null;
}
