import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface MediaSlide {
  image: string;
  alt: string;
  caption?: string;
  subtitle?: string;
  position?: string;
}

interface MediaCarouselProps {
  slides: MediaSlide[];
  autoplayMs?: number;
  className?: string;
  slidesPerView?: "single" | "multi";
}

export function MediaCarousel({
  slides,
  autoplayMs = 4500,
  className = "",
  slidesPerView = "multi",
}: MediaCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    dragFree: false,
  });
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!emblaApi || paused || autoplayMs <= 0) return;
    const id = setInterval(() => emblaApi.scrollNext(), autoplayMs);
    return () => clearInterval(id);
  }, [emblaApi, paused, autoplayMs]);

  const itemClass =
    slidesPerView === "single"
      ? "min-w-0 shrink-0 grow-0 basis-full pl-0"
      : "min-w-0 shrink-0 grow-0 basis-full sm:basis-1/2 lg:basis-1/3 pl-4";

  return (
    <div
      className={`relative group/carousel ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="overflow-hidden rounded-2xl" ref={emblaRef}>
        <div className={`flex ${slidesPerView === "multi" ? "-ml-4" : ""}`}>
          {slides.map((s, i) => (
            <div key={i} className={itemClass}>
              <div className="relative overflow-hidden rounded-2xl border border-border bg-brand-navy shadow-card aspect-[4/3] group">
                <img
                  src={s.image}
                  alt={s.alt}
                  className={`h-full w-full object-cover ${s.position || "object-center"} transition-transform duration-700 group-hover:scale-105`}
                  loading="lazy"
                />
                {(s.caption || s.subtitle) && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-brand-navy/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 text-white">
                      {s.subtitle && (
                        <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-orange">
                          {s.subtitle}
                        </div>
                      )}
                      {s.caption && (
                        <div className="mt-1 font-display font-bold text-sm sm:text-base leading-snug">
                          {s.caption}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <button
        type="button"
        onClick={() => emblaApi?.scrollPrev()}
        aria-label="Image précédente"
        className="absolute left-3 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-brand-navy shadow-elevated backdrop-blur transition-all hover:bg-brand-red hover:text-white hover:scale-105 opacity-90 sm:opacity-0 sm:group-hover/carousel:opacity-100"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => emblaApi?.scrollNext()}
        aria-label="Image suivante"
        className="absolute right-3 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-brand-navy shadow-elevated backdrop-blur transition-all hover:bg-brand-red hover:text-white hover:scale-105 opacity-90 sm:opacity-0 sm:group-hover/carousel:opacity-100"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dots */}
      <div className="mt-5 flex justify-center gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => emblaApi?.scrollTo(idx)}
            aria-label={`Diapositive ${idx + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === selected
                ? "w-8 bg-brand-red"
                : "w-2 bg-brand-navy/20 hover:bg-brand-navy/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
