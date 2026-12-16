import { createFileRoute, Link } from "@tanstack/react-router";
import { PhoneDock } from "@/components/chrome";
import { HeroSlider } from "@/components/slider";
import { services, shop } from "@/lib/content";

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
      <section className="page-wrap grid items-start gap-8 py-8 md:grid-cols-2 md:py-12">
        <div>
          <h1 className="text-3xl font-bold leading-snug md:text-4xl">ガラス1枚から、見ていきます。</h1>
          <p className="mt-4 text-base leading-7">
            大館市の西村ガラスです。割れた窓、破れた網戸、重くなった戸、結露。電話で症状を教えてください。現地を見てから、金額を伝えます。
          </p>
          <p className="mt-4 text-sm text-muted">
            受付 {shop.hours}（{shop.closed}）。お見積りは無料です。
          </p>
          <a href={shop.tel} className="mt-5 inline-flex min-h-12 items-center bg-red px-5 text-lg font-bold text-white">
            {shop.phone}
          </a>
        </div>
        <HeroSlider />
      </section>

      <section className="border-t border-line">
        <div className="page-wrap py-10">
          <h2 className="text-2xl font-bold">こんな症状</h2>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: service.slug }}
                  className="flex items-center gap-4 py-3"
                >
                  <img src={service.image} alt="" className="h-16 w-24 shrink-0 object-cover" />
                  <span>
                    <span className="block font-bold">{service.trouble}</span>
                    <span className="text-sm text-muted">{service.title}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-soft">
        <div className="page-wrap grid gap-8 py-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">頼み方</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5">
              <li>電話で、症状と住所を伝える。</li>
              <li>見に行って、直す内容と金額を聞く。</li>
              <li>それでよければ、日を決めて作業する。</li>
            </ol>
            <p className="mt-4 text-sm text-muted">下請けには出していません。作業の前に金額を伝えます。</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">場所</h2>
            <p className="mt-4">
              {shop.postal}
              <br />
              {shop.address}
            </p>
            <p className="mt-2 text-sm text-muted">{shop.station}</p>
            <Link to="/company" className="mt-4 inline-flex min-h-11 items-center font-bold text-navy">
              地図と店舗案内
            </Link>
          </div>
        </div>
      </section>
      <PhoneDock />
    </main>
  );
}
