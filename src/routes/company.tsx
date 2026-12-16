import { createFileRoute } from "@tanstack/react-router";
import { PhoneDock } from "@/components/chrome";
import { mapEmbed, mapsLink, shop } from "@/lib/content";

export const Route = createFileRoute("/company")({
  head: () => ({
    meta: [
      { title: "店舗案内｜西村ガラス" },
      {
        name: "description",
        content: "西村ガラスは秋田県大館市字谷地町15-3。受付8:00〜17:00、日曜定休。電話0186-42-2183。",
      },
    ],
  }),
  component: CompanyPage,
});

function CompanyPage() {
  return (
    <main id="main" className="page-wrap py-12">
      <p className="text-sm font-bold tracking-widest text-navy">店舗案内</p>
      <h1 className="mt-2 text-4xl font-black">{shop.name}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        {shop.kana}。{shop.years}の、地域に密着したガラス屋です。ガラス、サッシ、網戸、玄関ドア、風除室を、自社の職人が対応します。
      </p>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <dl className="rounded-3xl border border-line bg-surface p-6 text-base">
          <Row label="店名" value={shop.name} />
          <Row label="所在地" value={`${shop.postal} ${shop.address}`} />
          <Row label="電話" value={shop.phone} href={shop.tel} />
          <Row label="受付" value={`${shop.hours}（${shop.closed}）`} />
          <Row label="アクセス" value={shop.station} />
          <Row label="対応" value="大館市を中心に。近隣はお電話でご相談ください。" />
          <Row label="見積り" value="無料。作業前に内容と金額をお伝えします。" />
        </dl>
        <div className="overflow-hidden rounded-3xl border border-line bg-surface">
          <iframe title="西村ガラスの地図" src={mapEmbed} className="h-80 w-full border-0" loading="lazy" />
          <div className="flex items-center justify-between gap-3 p-4">
            <p className="text-sm text-muted">{shop.address}</p>
            <a href={mapsLink} className="shrink-0 text-sm font-bold text-navy" target="_blank" rel="noreferrer">
              地図アプリで開く
            </a>
          </div>
        </div>
      </div>
      <section className="mt-12 grid gap-4 md:grid-cols-3">
        <article className="rounded-3xl bg-soft p-6">
          <h2 className="text-xl font-black">地域で続ける</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            大館の家の窓と玄関を、長く見てきています。ガラス1枚の急ぎも、これからのリフォームも同じ窓口です。
          </p>
        </article>
        <article className="rounded-3xl bg-soft p-6">
          <h2 className="text-xl font-black">自社で仕上げる</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            下請けに出さず、職人が最後まで責任を持ちます。直しきれない内容は、その場で隠さずお伝えします。
          </p>
        </article>
        <article className="rounded-3xl bg-soft p-6">
          <h2 className="text-xl font-black">金額は先に</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            お見積りは無料です。追加が必要になりそうなときは、作業の前に確認します。
          </p>
        </article>
      </section>
      <PhoneDock />
    </main>
  );
}

function Row({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div className="grid grid-cols-2 gap-3 border-b border-line py-3 last:border-b-0 sm:grid-cols-[7rem_1fr]">
      <dt className="font-bold text-muted">{label}</dt>
      <dd>
        {href ? (
          <a href={href} className="font-black text-navy">
            {value}
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}
