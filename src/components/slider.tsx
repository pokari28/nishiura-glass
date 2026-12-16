import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Pause, Phone, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { shop, slides } from "@/lib/content";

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
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const slide = slides[index];

  function step(delta: number) {
    setIndex((current) => (current + delta + slides.length) % slides.length);
  }

  return (
    <section
      className="hero"
      aria-roledescription="カルーセル"
      aria-label="西村ガラスの写真"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}
    >
      {slides.map((item, itemIndex) => (
        <div key={item.src} className="hero-slide" hidden={itemIndex !== index}>
          <img src={item.src} alt={item.alt} />
          <div className="hero-shade" />
        </div>
      ))}
      <div className="page-wrap relative flex flex-col justify-end pb-20 pt-10 md:pb-24">
        <div className="hero-card">
          <p className="text-sm font-bold tracking-widest text-navy">{slide.kicker}</p>
          <h1 className="mt-2 max-w-xl text-4xl font-black leading-tight text-ink md:text-5xl">{slide.title}</h1>
          <p className="mt-3 max-w-lg text-base text-ink">{slide.body}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={shop.tel}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-red px-5 text-base font-black text-white"
            >
              <Phone className="size-5" aria-hidden="true" />
              {shop.phone}
            </a>
            <Link
              to="/services"
              className="inline-flex min-h-12 items-center rounded-full border border-line bg-surface px-5 text-base font-black text-navy"
            >
              サービスを見る
            </Link>
          </div>
          <p className="mt-3 text-sm text-muted">
            受付 {shop.hours}（{shop.closed}）・お見積り無料
          </p>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-5">
        <div className="page-wrap flex items-center gap-2">
          <button
            type="button"
            className="hero-control inline-flex size-11 items-center justify-center rounded-full"
            onClick={() => step(-1)}
            aria-label="前の写真"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="flex gap-2" role="tablist" aria-label="スライド">
            {slides.map((item, itemIndex) => (
              <button
                key={item.src}
                type="button"
                role="tab"
                aria-selected={itemIndex === index}
                aria-label={`${itemIndex + 1}枚目 ${item.kicker}`}
                className={
                  "h-3 rounded-full " + (itemIndex === index ? "w-8 bg-navy" : "w-3 bg-navy/30")
                }
                onClick={() => setIndex(itemIndex)}
              />
            ))}
          </div>
          <button
            type="button"
            className="hero-control inline-flex size-11 items-center justify-center rounded-full"
            onClick={() => step(1)}
            aria-label="次の写真"
          >
            <ChevronRight className="size-5" />
          </button>
          <button
            type="button"
            className="hero-control ml-auto inline-flex size-11 items-center justify-center rounded-full"
            onClick={() => setPaused((value) => !value)}
            aria-pressed={paused}
            aria-label={paused ? "スライドを再生" : "スライドを停止"}
          >
            {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
          </button>
        </div>
      </div>
    </section>
  );
}
