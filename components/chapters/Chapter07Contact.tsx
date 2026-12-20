"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUp, Check, ChevronDown } from "lucide-react";
import FadeImage from "@/components/FadeImage";
import {
  CAT_OPTS,
  CONTACT_COPY,
  CONTACT_SLIDES,
  GLOBAL_COPY,
  type Lang,
} from "@/data/namLongData";

interface Chapter07ContactProps {
  lang: Lang;
  isActive: boolean;
  preselectedCatIdx: number | null;
  onGoToTop: () => void;
}

export default function Chapter07Contact({
  lang,
  isActive,
  preselectedCatIdx,
  onGoToTop,
}: Chapter07ContactProps) {
  const [formTab, setFormTab] = useState<"rfq" | "contact">("rfq");
  const [catIdx, setCatIdx] = useState<number>(0);
  const [catOpen, setCatOpen] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);

  const [rfqCompany, setRfqCompany] = useState("");
  const [rfqEmail, setRfqEmail] = useState("");
  const [rfqVolume, setRfqVolume] = useState("");
  const [ctName, setCtName] = useState("");
  const [ctEmail, setCtEmail] = useState("");
  const [ctMessage, setCtMessage] = useState("");

  const catWrapRef = useRef<HTMLDivElement | null>(null);
  const ct = CONTACT_COPY[lang];
  const g = GLOBAL_COPY[lang];
  const options = CAT_OPTS[lang];

  useEffect(() => {
    if (preselectedCatIdx !== null) {
      setFormTab("rfq");
      setCatIdx(preselectedCatIdx);
      setSubmittedMsg(null);
    }
  }, [preselectedCatIdx]);

  useEffect(() => {
    if (!isActive) return;
    const id = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % CONTACT_SLIDES.length);
    }, 5500);
    return () => clearInterval(id);
  }, [isActive]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (catWrapRef.current && !catWrapRef.current.contains(e.target as Node)) {
        setCatOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCatOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const handleTabSwitch = (tab: "rfq" | "contact") => {
    setFormTab(tab);
    setSubmittedMsg(null);
    setCatOpen(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setCatOpen(false);
    setSubmittedMsg(formTab === "rfq" ? ct.sentRfq : ct.sentContact);
  };

  const currentSlide = CONTACT_SLIDES[slideIdx];
  const currentSlideLabel = lang === "en" ? currentSlide.labelEn : currentSlide.labelVi;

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

      {/* Desktop Right 3-Image Slideshow */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[50%] h-full z-10">
        <div className="relative w-full h-full bg-light-surface-container overflow-hidden">
          {CONTACT_SLIDES.map((s, i) => (
            <div
              key={s.src}
              className={`absolute inset-0 transition-opacity duration-700 ${
                i === slideIdx ? "opacity-100 z-[1]" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <FadeImage
                src={s.src}
                alt={lang === "en" ? s.altEn : s.altVi}
                fill
                loading={isActive ? "eager" : undefined}
                sizes="50vw"
                className="steel-img-tone object-cover object-center"
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-marine-slate/5 mix-blend-multiply pointer-events-none z-[2]" />
          <div className="absolute bottom-6 left-6 bg-light-surface/95 backdrop-blur-sm border border-light-outline-variant px-gutter-md py-gutter-sm flex items-center gap-gutter-md z-20">
            <span className="w-2 h-2 bg-mill-scale rounded-sm" />
            <span className="font-mono text-mono-code uppercase tracking-widest text-light-on-surface">
              {currentSlideLabel}
            </span>
            <div
              className="flex items-center gap-1.5 pl-2 border-l border-light-outline-variant"
              role="tablist"
              aria-label={lang === "en" ? "Select facility photo" : "Chọn ảnh địa điểm"}
            >
              {CONTACT_SLIDES.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  role="tab"
                  aria-selected={i === slideIdx}
                  aria-label={lang === "en" ? s.labelEn : s.labelVi}
                  onClick={() => setSlideIdx(i)}
                  className={`h-1.5 rounded-sm transition-all cursor-pointer ${
                    i === slideIdx
                      ? "w-4 bg-light-primary"
                      : "w-1.5 bg-light-outline-variant hover:bg-light-primary/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Left Column Form & Offices */}
      <div className="relative z-20 flex-1 flex flex-col justify-center lg:justify-start lg:flex-row lg:items-center px-5 lg:px-0 py-3 lg:py-0 gap-3 lg:gap-0 lg:pointer-events-none">
        <div className="w-full lg:w-[44%] lg:pl-20 lg:pointer-events-auto flex flex-col gap-2.5 lg:gap-gutter-md">
          <div className="inline-flex items-center gap-3 self-start">
            <span className="w-6 h-0.5 bg-mill-scale" aria-hidden="true" />
            <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
              {ct.eyebrow}
            </span>
          </div>

          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
            {ct.headline}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 lg:gap-gutter-md bg-light-surface border border-light-outline-variant border-t-2 border-t-light-primary p-3 lg:p-gutter-lg rounded-sm"
          >
            <div className="flex items-center justify-between border-b border-light-outline-variant/70">
              <div
                role="tablist"
                aria-label={lang === "en" ? "Select form type" : "Chọn loại biểu mẫu"}
                className="flex items-center gap-gutter-lg -mb-px"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={formTab === "rfq"}
                  onClick={() => handleTabSwitch("rfq")}
                  className={`pb-1.5 lg:pb-gutter-sm border-b-2 font-label text-label-sm uppercase tracking-widest transition-colors cursor-pointer ${
                    formTab === "rfq"
                      ? "border-light-primary text-light-primary"
                      : "border-transparent text-light-on-surface-variant hover:text-light-primary"
                  }`}
                >
                  {ct.tabRfq}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={formTab === "contact"}
                  onClick={() => handleTabSwitch("contact")}
                  className={`pb-1.5 lg:pb-gutter-sm border-b-2 font-label text-label-sm uppercase tracking-widest transition-colors cursor-pointer ${
                    formTab === "contact"
                      ? "border-light-primary text-light-primary"
                      : "border-transparent text-light-on-surface-variant hover:text-light-primary"
                  }`}
                >
                  {ct.tabContact}
                </button>
              </div>
              <span className="pb-1.5 lg:pb-gutter-sm font-mono text-mono-code text-light-secondary tabular-nums">
                {ct.formSla}
              </span>
            </div>

            {formTab === "rfq" ? (
              <div role="tabpanel" className="flex flex-col gap-3 lg:gap-gutter-sm">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-gutter-sm">
                  <div className="flex flex-col gap-1 lg:gap-1.5">
                    <label
                      htmlFor="rfq-company"
                      className="font-label text-[10px] leading-none lg:text-[11px] uppercase tracking-wider text-light-on-surface-variant"
                    >
                      {ct.lblCompany}
                    </label>
                    <input
                      id="rfq-company"
                      type="text"
                      required
                      value={rfqCompany}
                      onChange={(e) => setRfqCompany(e.target.value)}
                      placeholder={ct.phCompany}
                      className="w-full px-2.5 py-1.5 lg:px-3 lg:py-2 bg-light-surface border border-light-outline-variant/85 rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/50 hover:border-light-primary/50 focus:border-light-primary focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-1 lg:gap-1.5">
                    <label
                      htmlFor="rfq-email"
                      className="font-label text-[10px] leading-none lg:text-[11px] uppercase tracking-wider text-light-on-surface-variant"
                    >
                      {ct.lblEmail}
                    </label>
                    <input
                      id="rfq-email"
                      type="email"
                      required
                      value={rfqEmail}
                      onChange={(e) => setRfqEmail(e.target.value)}
                      placeholder="lienhe@nklamweb.com"
                      className="w-full px-2.5 py-1.5 lg:px-3 lg:py-2 bg-light-surface border border-light-outline-variant/85 rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/50 hover:border-light-primary/50 focus:border-light-primary focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-gutter-sm">
                  <div className="flex flex-col gap-1 lg:gap-1.5">
                    <label
                      htmlFor="rfq-category-btn"
                      id="lbl-category"
                      className="font-label text-[10px] leading-none lg:text-[11px] uppercase tracking-wider text-light-on-surface-variant"
                    >
                      {ct.lblCategory}
                    </label>
                    <div ref={catWrapRef} className="relative">
                      <button
                        id="rfq-category-btn"
                        type="button"
                        role="combobox"
                        aria-haspopup="listbox"
                        aria-expanded={catOpen}
                        aria-controls="rfq-category-menu"
                        onClick={() => setCatOpen((prev) => !prev)}
                        className={`w-full px-2.5 py-1.5 lg:px-3 lg:py-2 bg-light-surface border rounded-sm font-body text-body-md text-light-on-surface flex items-center justify-between gap-2 text-left transition-all hover:border-light-primary/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary cursor-pointer ${
                          catOpen
                            ? "border-light-primary ring-2 ring-light-primary/15"
                            : "border-light-outline-variant/85"
                        }`}
                      >
                        <span className="truncate">{options[catIdx]}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-light-primary shrink-0 transition-transform duration-300 ${
                            catOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence>
                        {catOpen && (
                          <motion.ul
                            id="rfq-category-menu"
                            role="listbox"
                            aria-labelledby="lbl-category"
                            initial={{ opacity: 0, y: -6, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -4, scale: 0.98 }}
                            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            className="absolute left-0 right-0 top-full mt-1 z-30 bg-light-surface border border-light-primary/40 rounded-sm shadow-[0_12px_28px_rgba(17,21,26,0.14)] divide-y divide-light-outline-variant/50 overflow-hidden"
                          >
                            {options.map((opt, idx) => {
                              const active = idx === catIdx;
                              return (
                                <li
                                  key={opt}
                                  role="option"
                                  aria-selected={active}
                                  onClick={() => {
                                    setCatIdx(idx);
                                    setCatOpen(false);
                                  }}
                                  className={`cursor-pointer px-2.5 py-2 flex items-center justify-between gap-2 font-body text-body-md border-l-2 transition-colors ${
                                    active
                                      ? "bg-light-surface-container/85 text-light-primary font-medium border-light-primary"
                                      : "text-light-on-surface border-transparent hover:bg-light-surface-container/50"
                                  }`}
                                >
                                  <span className="truncate">{opt}</span>
                                  <Check
                                    className={`w-4 h-4 text-light-primary shrink-0 ${
                                      active ? "opacity-100" : "opacity-0"
                                    }`}
                                    aria-hidden="true"
                                  />
                                </li>
                              );
                            })}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 lg:gap-1.5">
                    <label
                      htmlFor="rfq-volume"
                      className="font-label text-[10px] leading-none lg:text-[11px] uppercase tracking-wider text-light-on-surface-variant"
                    >
                      {ct.lblVolume}
                    </label>
                    <input
                      id="rfq-volume"
                      type="text"
                      value={rfqVolume}
                      onChange={(e) => setRfqVolume(e.target.value)}
                      placeholder="500 MT"
                      className="w-full px-2.5 py-1.5 lg:px-3 lg:py-2 bg-light-surface border border-light-outline-variant/85 rounded-sm font-mono text-body-md tabular-nums text-light-on-surface placeholder:text-light-on-surface-variant/50 hover:border-light-primary/50 focus:border-light-primary focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div role="tabpanel" className="flex flex-col gap-3 lg:gap-gutter-sm">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-gutter-sm">
                  <div className="flex flex-col gap-1 lg:gap-1.5">
                    <label
                      htmlFor="ct-name"
                      className="font-label text-[10px] leading-none lg:text-[11px] uppercase tracking-wider text-light-on-surface-variant"
                    >
                      {ct.lblCtName}
                    </label>
                    <input
                      id="ct-name"
                      type="text"
                      required
                      value={ctName}
                      onChange={(e) => setCtName(e.target.value)}
                      placeholder={ct.phCtName}
                      className="w-full px-2.5 py-1.5 lg:px-3 lg:py-2 bg-light-surface border border-light-outline-variant/85 rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/50 hover:border-light-primary/50 focus:border-light-primary focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-1 lg:gap-1.5">
                    <label
                      htmlFor="ct-email"
                      className="font-label text-[10px] leading-none lg:text-[11px] uppercase tracking-wider text-light-on-surface-variant"
                    >
                      {ct.lblCtEmail}
                    </label>
                    <input
                      id="ct-email"
                      type="email"
                      required
                      value={ctEmail}
                      onChange={(e) => setCtEmail(e.target.value)}
                      placeholder="lienhe@nklamweb.com"
                      className="w-full px-2.5 py-1.5 lg:px-3 lg:py-2 bg-light-surface border border-light-outline-variant/85 rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/50 hover:border-light-primary/50 focus:border-light-primary focus:outline-none transition-colors"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1 lg:gap-1.5">
                  <label
                    htmlFor="ct-message"
                    className="font-label text-[10px] leading-none lg:text-[11px] uppercase tracking-wider text-light-on-surface-variant"
                  >
                    {ct.lblCtMessage}
                  </label>
                  <textarea
                    id="ct-message"
                    rows={2}
                    required
                    value={ctMessage}
                    onChange={(e) => setCtMessage(e.target.value)}
                    placeholder={ct.phCtMessage}
                    className="w-full px-2.5 py-1.5 lg:px-3 lg:py-2 bg-light-surface border border-light-outline-variant/85 rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/50 hover:border-light-primary/50 focus:border-light-primary focus:outline-none transition-colors resize-none"
                  />
                </div>
              </div>
            )}

            {submittedMsg && (
              <div
                role="status"
                className="p-gutter-sm bg-light-primary-container text-light-on-primary-container border border-light-primary font-body text-label-sm"
              >
                {submittedMsg}
              </div>
            )}

            <div className="pt-0.5 lg:pt-1 flex items-center justify-between gap-gutter-md">
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-gutter-xl py-2 lg:py-2.5 bg-light-primary text-light-on-primary font-label text-label-sm uppercase tracking-widest rounded-sm hover:bg-marine-slate/90 transition-colors duration-state-change cursor-pointer"
              >
                <span>{formTab === "rfq" ? ct.submitRfq : ct.submitContact}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </form>

          {/* 1-Column Offices & International Contact */}
          <div className="flex flex-col gap-1.5 lg:gap-gutter-md border-t border-light-outline-variant pt-2 lg:pt-gutter-md">
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-[10px] leading-tight tracking-wider lg:text-mono-code text-light-primary">
                {ct.addrOfficeTitle}
              </span>
              <span className="font-body text-[10px] leading-snug lg:text-label-sm text-light-on-surface-variant">
                {ct.addrOfficeText}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-[10px] leading-tight tracking-wider lg:text-mono-code text-light-primary">
                {ct.addrPlantTitle}
              </span>
              <span className="font-body text-[10px] leading-snug lg:text-label-sm text-light-on-surface-variant">
                {ct.addrPlantText}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-[10px] leading-tight tracking-wider lg:text-mono-code text-light-primary">
                {ct.addrIntlTitle}
              </span>
              <span className="font-mono text-[10px] leading-snug lg:text-label-sm text-light-on-surface-variant tabular-nums">
                {ct.addrIntlText}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Unified Company Footer */}
      <footer className="relative z-20 w-full lg:w-[44%] flex flex-wrap items-end justify-between gap-2 lg:gap-gutter-md px-5 lg:pl-20 lg:pr-0 pb-3 lg:pb-gutter-lg pt-1">
        <div className="flex flex-col gap-gutter-xs max-w-sm">
          <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface">
            {g.companyName}
          </span>
          <span className="font-mono text-mono-code text-light-on-surface-variant tabular-nums">
            {g.companyLoc}
          </span>
        </div>
        <button
          type="button"
          onClick={onGoToTop}
          className="inline-flex items-center gap-1 lg:gap-1.5 font-label text-[10px] leading-none lg:text-label-sm uppercase tracking-wider lg:tracking-widest text-light-primary hover:text-light-secondary transition-colors shrink-0 cursor-pointer"
        >
          <span>{g.backToTop}</span>
          <ArrowUp className="w-3.5 h-3.5 lg:w-4 lg:h-4" aria-hidden="true" />
        </button>
      </footer>
    </div>
  );
}
