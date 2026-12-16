import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";
import { PhoneDock } from "@/components/chrome";
import { HeroSlider } from "@/components/slider";
import { reasons, services, shop, steps } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "西村ガラス｜大館市のガラス・サッシ・網戸・玄関" },
      {
        name: "description",
        content:
          "大館市字谷地町の西村ガラス。ガラス交換、網戸、開閉調整、ペアガラス、サッシ、玄関ドア、風除室。受付8:00〜17:00、日曜定休。0186-42-2183。",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <main id="main">
      <HeroSlider />

      <section className="page-wrap py-16">
        <div className="max-w-2xl">
          <p className="text-sm font-bold tracking-widest text-navy">お困りごと</p>
          <h2 className="mt-2 text-3xl font-black leading-tight md:text-4xl">ボタンを押すと、詳しい説明へ進みます。</h2>
          <p className="mt-3 text-muted">
            どれに近いか選んでください。ガラス1枚から、玄関まわりのリフォームまで対応します。
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Link
              key={service.slug}
              to="/services/$slug"
              params={{ slug: service.slug }}
              className="group overflow-hidden rounded-3xl border border-line bg-surface shadow-sm transition hover:-translate-y-0.5 hover:border-navy"
            >
              <img src={service.image} alt="" className="h-40 w-full object-cover" />
              <span className="flex min-h-28 flex-col p-5">
              <span className="text-sm font-black text-navy">0{index + 1}</span>
              <span className="mt-2 text-xl font-black">{service.trouble}</span>
              <span className="mt-2 text-sm text-muted">{service.title}</span>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-navy">
                詳しく見る
                <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
              </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-soft">
        <div className="page-wrap py-16">
          <h2 className="text-3xl font-black">西村ガラスがお受けしている理由</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-5">
            {reasons.map((reason) => (
              <article key={reason.title} className="rounded-3xl bg-surface p-5">
                <h3 className="text-lg font-black text-navy">{reason.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{reason.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-wrap py-16">
        <h2 className="text-3xl font-black">ご依頼の流れ</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-5">
          {steps.map((step) => (
            <li key={step.n} className="rounded-3xl border border-line bg-surface p-5">
              <span className="text-sm font-black text-red">{step.n}</span>
              <h3 className="mt-2 text-lg font-black">{step.title}</h3>
              <p className="mt-2 text-sm text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-soft">
        <div className="page-wrap grid items-center gap-8 py-16 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold tracking-widest text-navy">店舗</p>
            <h2 className="mt-2 text-3xl font-black">{shop.name}</h2>
            <p className="mt-4 text-muted">
              {shop.years}。大館市を中心に、自社の職人が窓と玄関を見ています。下請けに出さず、お見積りは無料です。
            </p>
            <dl className="mt-6 space-y-2 text-sm">
              <div className="flex gap-3">
                <dt className="w-20 font-bold">所在地</dt>
                <dd>
                  {shop.postal}
                  <br />
                  {shop.address}
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-20 font-bold">受付</dt>
                <dd>
                  {shop.hours}（{shop.closed}）
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-20 font-bold">電話</dt>
                <dd>
                  <a className="font-black text-navy" href={shop.tel}>
                    {shop.phone}
                  </a>
                </dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/company"
                className="inline-flex min-h-12 items-center rounded-full bg-navy px-5 font-black text-white"
              >
                店舗案内
              </Link>
              <Link
                to="/gallery"
                className="inline-flex min-h-12 items-center rounded-full border border-line bg-surface px-5 font-black"
              >
                画像を見る
              </Link>
            </div>
          </div>
          <img
            src="/images/archive/banner-header.jpg"
            alt="西村ガラス 0186-42-2183 受付8時から17時 日曜定休"
            className="w-full rounded-3xl border border-line bg-surface"
          />
        </div>
      </section>

      <section className="page-wrap py-14 text-center">
        <h2 className="text-2xl font-black">まずはお電話ください</h2>
        <p className="mt-2 text-muted">お見積りだけでも大丈夫です。</p>
        <a
          href={shop.tel}
          className="mt-5 inline-flex min-h-14 items-center gap-2 rounded-full bg-red px-6 text-xl font-black text-white"
        >
          <Phone className="size-5" aria-hidden="true" />
          {shop.phone}
        </a>
      </section>
      <PhoneDock />
    </main>
  );
}
