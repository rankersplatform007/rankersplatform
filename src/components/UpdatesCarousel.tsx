"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Pause,
  Play,
  Sparkles,
  UploadCloud,
} from "lucide-react";
import type { ContentItem } from "@/lib/contentTypes";

interface UpdatesCarouselProps {
  updates: ContentItem[];
  onOpenPdf?: (item: ContentItem) => void;
  onOpenScholarship?: () => void;
}

export function UpdatesCarousel({
  updates,
  onOpenPdf,
  onOpenScholarship,
}: UpdatesCarouselProps) {
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const syncVisible = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };
    syncVisible();
    window.addEventListener("resize", syncVisible);
    return () => window.removeEventListener("resize", syncVisible);
  }, []);

  const total = updates.length;
  const maxStart = Math.max(0, total - visibleCount);
  const clampedStart = Math.min(startIndex, maxStart);

  useEffect(() => {
    if (!autoPlay || isHovered || maxStart <= 0) return;
    const timer = window.setInterval(() => {
      setStartIndex((prev) => (prev >= maxStart ? 0 : prev + 1));
    }, 3500);
    return () => window.clearInterval(timer);
  }, [autoPlay, isHovered, maxStart, clampedStart]);

  const handlePrev = () => {
    if (total <= visibleCount) return;
    setStartIndex((prev) => (prev <= 0 ? maxStart : prev - 1));
  };

  const handleNext = () => {
    if (total <= visibleCount) return;
    setStartIndex((prev) => (prev >= maxStart ? 0 : prev + 1));
  };

  const cardWidthPercent = 100 / Math.max(1, visibleCount);
  const translatePercent = clampedStart * cardWidthPercent;

  const renderCardInner = (item: ContentItem) => (
    <>
      {/* 16:9 Thumbnail Frame */}
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#0A1630] via-[#13295B] to-[#0B84D8] border border-[#E6EAF2]">
        {item.thumbnailUrl ? (
          <img
            src={item.thumbnailUrl}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full p-4 flex flex-col justify-between text-white">
            <span className="inline-flex w-fit items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FDC010] text-[#0A1630] text-[10px] font-extrabold">
              <Sparkles className="w-3 h-3" /> {item.tag}
            </span>
            <div>
              <p className="text-sm sm:text-base font-extrabold leading-snug line-clamp-2">
                {item.title}
              </p>
              <p className="text-[11px] text-[#B9C4DD] mt-1">Ranker&apos;s Platform Notice</p>
            </div>
          </div>
        )}

        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
          <span className="px-2.5 py-0.5 rounded-full bg-[#0A1630]/85 backdrop-blur-xs text-white border border-white/20 text-[10px] font-extrabold tracking-wide uppercase">
            {item.tag}
          </span>
          {item.badgeText && (
            <span className="px-2 py-0.5 rounded-full bg-[#F7931E] text-white text-[10px] font-extrabold tracking-wide uppercase shadow-xs">
              {item.badgeText}
            </span>
          )}
        </div>

        {item.fileUrl && (
          <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 text-[#0A1630] text-[10px] font-extrabold shadow-xs">
            <FileText className="w-3 h-3 text-[#0B84D8]" /> Open PDF
          </span>
        )}
      </div>

      {/* Title & Subtitle */}
      <div className="pt-2.5 px-1 space-y-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-extrabold text-[#0B1530] leading-snug line-clamp-2 group-hover:text-[#0B84D8] transition-colors">
            {item.title}
          </h3>
          <ArrowUpRight className="w-4 h-4 text-[#8A94AB] group-hover:text-[#0B84D8] shrink-0 mt-0.5 transition-colors" />
        </div>
        {item.subtitle && (
          <p className="text-xs text-[#46516B] line-clamp-1">{item.subtitle}</p>
        )}
      </div>
    </>
  );

  return (
    <section
      id="updates"
      aria-label="Latest Updates"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="bg-white border-b border-[#E6EAF2] py-5 sm:py-6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        {/* Top Row: Heading + Next/Prev Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF4FF] border border-[#0B84D8]/20 text-[#0B84D8] text-[11px] font-extrabold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#F7931E] animate-pulse" />
              Latest Updates
            </span>
            <h2 className="text-sm sm:text-base font-extrabold text-[#0B1530]">
              Recent Batches, Exam PDFs &amp; Announcements
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/admin?section=updates"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E6EAF2] hover:border-[#0B84D8] text-[11px] font-bold text-[#46516B] hover:text-[#0B84D8] transition-colors"
            >
              <UploadCloud className="w-3.5 h-3.5" /> Manage Updates
            </Link>

            <div className="flex items-center gap-1.5">
              {maxStart > 0 && (
                <button
                  type="button"
                  onClick={() => setAutoPlay((v) => !v)}
                  aria-label={autoPlay ? "Pause auto slide" : "Play auto slide"}
                  title={autoPlay ? "Pause auto-sliding" : "Resume auto-sliding"}
                  className="w-9 h-9 rounded-full border border-[#E6EAF2] bg-[#F6F8FC] hover:border-[#0B84D8] text-[#0B1530] flex items-center justify-center transition-colors cursor-pointer"
                >
                  {autoPlay ? (
                    <Pause className="w-3.5 h-3.5 text-[#0B84D8]" />
                  ) : (
                    <Play className="w-3.5 h-3.5 text-[#F7931E]" />
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous update"
                disabled={total <= visibleCount}
                className="w-9 h-9 rounded-full border border-[#E6EAF2] bg-[#F6F8FC] hover:bg-[#0A1630] hover:text-white hover:border-[#0A1630] disabled:opacity-40 flex items-center justify-center text-[#0B1530] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next update"
                disabled={total <= visibleCount}
                className="inline-flex items-center gap-1 h-9 px-3.5 rounded-full bg-[#0A1630] hover:bg-[#0B84D8] disabled:opacity-40 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Multi-Thumbnail Sliding Track */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translate3d(-${translatePercent}%, 0, 0)`,
            }}
          >
            {updates.map((item) => {
              const isScholarship = item.actionHref === "/#scholarship";
              const isPdfOnly = Boolean(item.fileUrl) && item.actionHref !== "/neet-paper";

              return (
                <div
                  key={item.id}
                  style={{ flex: `0 0 ${cardWidthPercent}%` }}
                  className="pr-3.5 sm:pr-4 last:pr-0 min-w-0"
                >
                  {isPdfOnly && onOpenPdf ? (
                    <button
                      type="button"
                      onClick={() => onOpenPdf(item)}
                      className="w-full text-left group block cursor-pointer"
                    >
                      {renderCardInner(item)}
                    </button>
                  ) : isScholarship && onOpenScholarship ? (
                    <button
                      type="button"
                      onClick={onOpenScholarship}
                      className="w-full text-left group block cursor-pointer"
                    >
                      {renderCardInner(item)}
                    </button>
                  ) : (
                    <Link
                      href={item.actionHref || "/neet-paper"}
                      className="w-full text-left group block"
                    >
                      {renderCardInner(item)}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Slide Dots */}
        {maxStart > 0 && (
          <div className="flex items-center justify-between pt-0.5">
            <div className="flex items-center gap-1.5">
              {Array.from({ length: maxStart + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Go to update slide ${idx + 1}`}
                  onClick={() => setStartIndex(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === clampedStart
                      ? "w-6 bg-[#0B84D8]"
                      : "w-2 bg-[#D6DEEC] hover:bg-[#8A94AB]"
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] font-semibold text-[#8A94AB]">
              Showing {clampedStart + 1}–{Math.min(clampedStart + visibleCount, total)} of {total} updates
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
