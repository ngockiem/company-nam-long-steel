"use client";

import Image, { type ImageProps } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

// Tracks image URLs that have already decoded in this session so switching
// tabs/cards/projects renders cached images at full opacity immediately.
export const decodedSrcCache = new Set<string>();

function getSrcKey(src: ImageProps["src"]): string {
  if (typeof src === "string") return src;
  if ("default" in src) return src.default.src;
  return src.src;
}

export default function FadeImage({
  className = "",
  alt,
  priority,
  loading,
  src,
  ...props
}: Omit<ImageProps, "onLoad">) {
  const srcKey = getSrcKey(src);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loadedKey, setLoadedKey] = useState<string | null>(() =>
    priority || decodedSrcCache.has(srcKey) ? srcKey : null
  );

  const isLoaded =
    Boolean(priority) || decodedSrcCache.has(srcKey) || loadedKey === srcKey;

  const markLoaded = useCallback(() => {
    decodedSrcCache.add(srcKey);
    setLoadedKey(srcKey);
  }, [srcKey]);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      markLoaded();
    }
  }, [srcKey, markLoaded]);

  const setRef = useCallback(
    (node: HTMLImageElement | null) => {
      imgRef.current = node;
      if (node && node.complete && node.naturalWidth > 0) {
        decodedSrcCache.add(srcKey);
        setLoadedKey(srcKey);
      }
    },
    [srcKey]
  );

  const hasCustomOpacity = /\bopacity-\d+\b/.test(className);
  const opacityClass = isLoaded
    ? hasCustomOpacity
      ? ""
      : "opacity-100"
    : "opacity-0";

  return (
    <Image
      {...props}
      ref={setRef}
      src={src}
      alt={alt}
      priority={priority}
      loading={priority ? undefined : loading}
      referrerPolicy="no-referrer"
      onLoad={markLoaded}
      onError={markLoaded}
      className={`${className} transition-opacity duration-200 ease-out ${opacityClass}`}
    />
  );
}
