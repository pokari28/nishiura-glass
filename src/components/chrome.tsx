import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { shop } from "@/lib/content";

const links = [
  { to: "/", label: "ホーム" },
  { to: "/services", label: "サービス" },
  { to: "/gallery", label: "画像" },
  { to: "/company", label: "店舗案内" },
  { to: "/contact", label: "お問い合わせ" },
] as const;

function isCurrent(path: string, to: string) {
  if (to === "/") return path === "/";
  return path === to || path.startsWith(`${to}/`);
}

export function SiteHeader() {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 text-ink backdrop-blur">
      <div className="page-wrap flex items-center gap-4 py-3">
        <Link to="/" className="flex min-h-11 items-center gap-3" onClick={() => setOpen(false)}>
          <span className="logo-mark" aria-hidden="true" />
          <span>
            <span className="block text-lg font-black leading-none tracking-wide">{shop.name}</span>
            <span className="mt-1 block text-xs font-medium text-muted">{shop.tagline}</span>
          </span>
        </Link>
        <nav className="ml-auto hidden items-center gap-1 md:flex" aria-label="メイン">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={
                "rounded-full px-3 py-2 text-sm font-bold " +
                (isCurrent(path, link.to) ? "bg-soft text-navy" : "text-ink hover:bg-soft")
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <a
          href={shop.tel}
          className="ml-auto hidden min-h-11 items-center gap-2 rounded-full bg-red px-4 text-sm font-black text-white md:inline-flex"
        >
          <Phone className="size-4" aria-hidden="true" />
          {shop.phone}
        </a>
        <button
          type="button"
          className="ml-auto inline-flex size-11 items-center justify-center rounded-full bg-soft text-ink md:hidden"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
          <span className="sr-only">メニュー</span>
        </button>
      </div>
      {open ? (
        <nav id="site-menu" className="border-t border-line bg-surface px-4 py-3 md:hidden" aria-label="モバイル">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={
                "flex min-h-11 items-center rounded-xl px-3 text-base font-bold " +
                (isCurrent(path, link.to) ? "bg-soft text-navy" : "text-ink")
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-soft text-ink">
      <div className="page-wrap grid gap-8 py-12 md:grid-cols-3">
        <div>
          <p className="text-xl font-black">{shop.name}</p>
          <p className="mt-2 text-sm text-muted">
            {shop.years}。大館市を中心に、ガラス・サッシ・網戸・玄関を直しています。
          </p>
        </div>
        <div className="text-sm leading-7">
          <p>{shop.postal}</p>
          <p>{shop.address}</p>
          <p>
            受付 {shop.hours}（{shop.closed}）
          </p>
          <p>{shop.station}</p>
        </div>
        <div>
          <a
            href={shop.tel}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-red px-5 text-lg font-black text-white"
          >
            <Phone className="size-5" aria-hidden="true" />
            {shop.phone}
          </a>
          <p className="mt-3 text-sm text-muted">お見積り無料。まずはお気軽にお電話ください。</p>
        </div>
      </div>
      <div className="border-t border-line py-4 text-center text-xs text-muted">
        © {new Date().getFullYear()} {shop.name}
      </div>
    </footer>
  );
}

export function PhoneDock() {
  return (
    <div className="phone-dock">
      <a
        href={shop.tel}
        className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-red text-base font-black text-white"
      >
        <Phone className="size-5" aria-hidden="true" />
        電話する
      </a>
      <Link
        to="/contact"
        className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-navy text-base font-black text-white"
      >
        相談内容を書く
      </Link>
    </div>
  );
}
