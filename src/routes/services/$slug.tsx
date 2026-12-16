import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { PhoneDock } from "@/components/chrome";
import { getService, services, shop, steps } from "@/lib/content";

export const Route = createFileRoute("/services/$slug")({
  head: ({ params }) => {
    const service = getService(params.slug);
    const title = service ? `${service.title}｜西村ガラス` : "サービス｜西村ガラス";
    return {
      meta: [
        { title },
        { name: "description", content: service?.lead ?? "西村ガラスのサービス案内" },
      ],
    };
  },
  component: ServiceDetail,
});

function ServiceDetail() {
  const { slug } = Route.useParams();
  const service = getService(slug);

  if (!service) {
    return (
      <main id="main" className="page-wrap py-20">
        <h1 className="text-3xl font-black">ページが見つかりません</h1>
        <p className="mt-3 text-muted">サービス一覧から選び直してください。</p>
        <Link to="/services" className="mt-6 inline-flex min-h-11 items-center font-bold text-navy">
          サービス一覧へ
        </Link>
      </main>
    );
  }

  const others = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <main id="main">
      <div className="bg-soft text-ink">
        <div className="page-wrap py-10">
          <p className="text-sm text-muted">
            <Link to="/" className="text-navy underline-offset-2 hover:underline">
              ホーム
            </Link>
            <span> / </span>
            <Link to="/services" className="text-navy underline-offset-2 hover:underline">
              サービス
            </Link>
            <span> / {service.title}</span>
          </p>
          <p className="mt-6 text-sm font-bold text-navy">{service.trouble}</p>
          <h1 className="mt-2 text-4xl font-black text-ink md:text-5xl">{service.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{service.lead}</p>
        </div>
      </div>
      <div className="page-wrap grid gap-10 py-12 lg:grid-cols-[1.4fr_0.8fr]">
        <div>
          <div className={service.more ? "grid gap-3 sm:grid-cols-2" : ""}>
            <img src={service.image} alt={service.imageAlt} className="h-72 w-full rounded-3xl object-cover sm:h-80" />
            {service.more?.map((photo) => (
              <img key={photo.src} src={photo.src} alt={photo.alt} className="h-72 w-full rounded-3xl object-cover sm:h-80" />
            ))}
          </div>
          <p className="mt-8 text-lg">{service.summary}</p>
          <h2 className="mt-10 text-2xl font-black">こんなときに</h2>
          <ul className="mt-4 space-y-3">
            {service.when.map((item) => (
              <li key={item} className="rounded-2xl border border-line bg-surface px-4 py-3">
                {item}
              </li>
            ))}
          </ul>
          <h2 className="mt-10 text-2xl font-black">対応していること</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-ink">
            {service.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-6 rounded-2xl bg-soft px-4 py-4 text-sm leading-6">{service.note}</p>
          <h2 className="mt-10 text-2xl font-black">進め方</h2>
          <ol className="mt-4 grid gap-3 sm:grid-cols-5">
            {steps.map((step) => (
              <li key={step.n} className="rounded-2xl border border-line bg-surface p-3">
                <span className="text-xs font-black text-red">{step.n}</span>
                <p className="mt-1 text-sm font-bold">{step.title}</p>
              </li>
            ))}
          </ol>
        </div>
        <aside className="h-max rounded-3xl border border-line bg-surface p-6 text-ink lg:sticky lg:top-24">
          <p className="text-sm text-muted">お見積り無料</p>
          <p className="mt-2 text-2xl font-black">この症状で相談する</p>
          <p className="mt-3 text-sm leading-6 text-muted">
            「{service.title}の件」と伝えてください。受付は {shop.hours}、{shop.closed}です。
          </p>
          <a
            href={shop.tel}
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-red font-black"
          >
            <Phone className="size-5" aria-hidden="true" />
            {shop.phone}
          </a>
          <Link
            to="/contact"
            className="mt-3 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-white font-black text-navy"
          >
            相談メモを書く
          </Link>
        </aside>
      </div>
      <section className="page-wrap pb-16">
        <h2 className="text-xl font-black">ほかのサービス</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {others.map((item) => (
            <Link
              key={item.slug}
              to="/services/$slug"
              params={{ slug: item.slug }}
              className="rounded-2xl border border-line bg-surface p-4 font-bold hover:border-navy"
            >
              {item.title}
              <span className="mt-1 block text-sm font-medium text-muted">{item.trouble}</span>
            </Link>
          ))}
        </div>
      </section>
      <PhoneDock />
    </main>
  );
}
