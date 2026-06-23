import { useState, useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

type GalleryItem = { readonly src: string; readonly alt: string };

export default function GalleryCarousel({ gallery }: { gallery: readonly GalleryItem[] }) {
  const [slideIndex, setSlideIndex] = useState(0);

  const prevSlide = useCallback(
    () => setSlideIndex((i) => (i - 1 + gallery.length) % gallery.length),
    [gallery.length]
  );
  const nextSlide = useCallback(
    () => setSlideIndex((i) => (i + 1) % gallery.length),
    [gallery.length]
  );

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [prevSlide, nextSlide]);

  if (!gallery?.length) return null;

  return (
    <>
      <div className="relative mt-10 overflow-hidden rounded-2xl shadow-2xl bg-black aspect-[4/3] ring-2 ring-[#38BDF8]/40">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={slideIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            <img
              src={gallery[slideIndex].src}
              alt={gallery[slideIndex].alt}
              className="w-full h-full object-contain bg-[#001a4d] select-none pointer-events-none"
              draggable={false}
            />
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={prevSlide}
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white rounded-full min-w-[48px] min-h-[48px] flex items-center justify-center transition"
          aria-label="Previous gallery image"
        >
          <ChevronLeft className="h-6 w-6" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white rounded-full min-w-[48px] min-h-[48px] flex items-center justify-center transition"
          aria-label="Next gallery image"
        >
          <ChevronRight className="h-6 w-6" aria-hidden="true" />
        </button>

        <span className="absolute bottom-3 right-4 bg-black/70 text-white text-xs px-3 py-1 rounded-full">
          {slideIndex + 1} / {gallery.length}
        </span>
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {gallery.map((img, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setSlideIndex(i)}
            className={`snap-start shrink-0 w-28 h-20 rounded-lg overflow-hidden border-2 transition-all min-h-[48px] ${
              i === slideIndex
                ? "border-[#38BDF8] opacity-100 scale-105"
                : "border-transparent opacity-40 hover:opacity-70"
            }`}
            aria-label={`View: ${img.alt}`}
          >
            <img
              src={img.src}
              alt=""
              width={112}
              height={80}
              className="w-full h-full object-cover"
              aria-hidden="true"
            />
          </button>
        ))}
      </div>

      <p className="mt-3 text-center text-sm text-gray-300 italic" aria-live="polite">
        {gallery[slideIndex].alt}
      </p>
    </>
  );
}
