import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PhoneDock } from "@/components/chrome";
import { services } from "@/lib/content";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "サービス案内｜西村ガラス" },
      {
        name: "description",
        content: "ガラス交換、網戸の張替え、開閉調整、ペアガラス、サッシ交換、玄関ドアと風除室。大館市の西村ガラス。",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <main id="main" className="page-wrap py-12">
      <p className="text-sm font-bold tracking-widest text-navy">サービス</p>
      <h1 className="mt-2 text-4xl font-black">ガラスから玄関まで</h1>
      <p className="mt-4 max-w-2xl text-muted">
        カードを押すと、症状・対応内容・相談の進め方をまとめたページが開きます。金額は現地を見てからお伝えします。お見積りは無料です。
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <article key={service.slug} className="overflow-hidden rounded-3xl border border-line bg-surface">
            <img src={service.image} alt={service.imageAlt} className="h-56 w-full object-cover" />
            <div className="p-6">
              <p className="text-sm font-bold text-red">{service.trouble}</p>
              <h2 className="mt-1 text-2xl font-black">{service.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{service.lead}</p>
              <Link
                to="/services/$slug"
                params={{ slug: service.slug }}
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-navy px-4 text-sm font-black text-white"
              >
                詳しく見る
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
      <PhoneDock />
    </main>
  );
}
