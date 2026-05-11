import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export interface HeroSlide {
  src: string;
  alt: string;
}

interface HeroSlideshowProps {
  slides: HeroSlide[];
  intervalMs?: number;
  className?: string;
}

export function HeroSlideshow({
  slides,
  intervalMs = 7000,
  className = "",
}: HeroSlideshowProps) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduce || slides.length <= 1) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % slides.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs, slides.length, reduce]);

  return (
    <div
      className={`relative w-full h-full overflow-hidden ${className}`}
      aria-roledescription="carousel"
    >
      <AnimatePresence initial={false}>
        <motion.img
          key={active}
          src={slides[active].src}
          alt={slides[active].alt}
          loading={active === 0 ? "eager" : "lazy"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover animate-ken-burns will-change-transform"
        />
      </AnimatePresence>

      {/* Pre-load remaining frames so crossfades are instant */}
      <div className="hidden" aria-hidden="true">
        {slides.map((s) => (
          <img key={s.src} src={s.src} alt="" />
        ))}
      </div>

      {/* Position dots — placed above the parent's bottom-fade overlay */}
      {slides.length > 1 && (
        <div className="absolute bottom-32 sm:bottom-36 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === active}
              onClick={() => setActive(i)}
              className={`h-2 rounded-full transition-all touch-manipulation ${
                i === active
                  ? "w-8 bg-amber-300"
                  : "w-2 bg-white/60 hover:bg-white/90"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
