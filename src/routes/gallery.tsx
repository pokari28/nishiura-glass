import { createFileRoute } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useState } from "react";
import { PhoneDock } from "@/components/chrome";
import { gallery, type GalleryItem } from "@/lib/content";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "画像｜西村ガラス" },
      {
        name: "description",
        content: "西村ガラスの作業イメージ、サービス案内、チラシの絵をまとめて見られます。",
      },
    ],
  }),
  component: GalleryPage,
});

const groups = ["写真", "サービス", "ご案内"] as const;

function GalleryPage() {
  const [active, setActive] = useState<(typeof groups)[number] | "すべて">("すべて");
  const [open, setOpen] = useState<GalleryItem | null>(null);
  const items = gallery.filter((item) => active === "すべて" || item.group === active);

  return (
    <main id="main" className="page-wrap py-12">
      <p className="text-sm font-bold tracking-widest text-navy">画像の保管</p>
      <h1 className="mt-2 text-4xl font-black">写真と案内の絵</h1>
      <p className="mt-4 max-w-2xl text-muted">
        トップのスライド用に足した写真と、これまで作った案内の絵をここに置いています。写真の人物や住宅は作業のイメージで、特定のお客様の施工写真ではありません。
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        {(["すべて", ...groups] as const).map((group) => (
          <button
            key={group}
            type="button"
            onClick={() => setActive(group)}
            className={
              "min-h-11 rounded-full px-4 text-sm font-bold " +
              (active === group ? "bg-navy text-white" : "bg-surface text-ink border border-line")
            }
          >
            {group}
          </button>
        ))}
      </div>
      <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
        {items.map((item) => (
          <li key={item.src}>
            <button
              type="button"
              className="block w-full overflow-hidden rounded-2xl border border-line bg-surface text-left"
              onClick={() => setOpen(item)}
            >
              <img src={item.src} alt={item.alt} className="aspect-[4/3] w-full object-cover" />
              <span className="block px-3 py-3 text-sm font-bold">{item.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={open.caption}
          onClick={() => setOpen(null)}
        >
          <div className="max-h-full w-full max-w-4xl" onClick={(event) => event.stopPropagation()}>
            <img src={open.src} alt={open.alt} className="lightbox-photo rounded-2xl" />
            <div className="mt-3 flex items-center justify-between text-white">
              <p className="font-bold">{open.caption}</p>
              <button
                type="button"
                className="inline-flex size-11 items-center justify-center rounded-full bg-white text-ink"
                onClick={() => setOpen(null)}
                aria-label="閉じる"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
      <PhoneDock />
    </main>
  );
}
