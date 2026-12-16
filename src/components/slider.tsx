import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { slides } from "@/lib/content";

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) setPaused(true);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const slide = slides[index];

  function step(delta: number) {
    setIndex((current) => (current + delta + slides.length) % slides.length);
  }

  return (
    <figure
      aria-roledescription="カルーセル"
      aria-label="よくある症状"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}
    >
      <div className="relative aspect-video overflow-hidden bg-line">
        {slides.map((item, itemIndex) => (
          <img
            key={item.src}
            src={item.src}
            alt={item.alt}
            className="absolute inset-0 h-full w-full object-cover"
            hidden={itemIndex !== index}
          />
        ))}
      </div>
      <figcaption className="mt-2 flex flex-wrap items-center gap-2 text-sm">
        <button type="button" className="inline-flex size-9 items-center justify-center border border-line bg-surface" onClick={() => step(-1)} aria-label="前の写真">
          <ChevronLeft className="size-4" />
        </button>
        <button type="button" className="inline-flex size-9 items-center justify-center border border-line bg-surface" onClick={() => step(1)} aria-label="次の写真">
          <ChevronRight className="size-4" />
        </button>
        <span className="font-bold">{slide.title}</span>
        <span className="text-muted">{slide.body}</span>
        <button
          type="button"
          className="ml-auto inline-flex size-9 items-center justify-center border border-line bg-surface"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          aria-label={paused ? "スライドを再生" : "スライドを停止"}
        >
          {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
        </button>
      </figcaption>
    </figure>
  );
}
