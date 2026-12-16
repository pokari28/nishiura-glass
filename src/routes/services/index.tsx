import { createFileRoute, Link } from "@tanstack/react-router";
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
    <main id="main" className="page-wrap py-10">
      <h1 className="text-3xl font-bold">できること</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
        金額は現地を見てから伝えます。お見積りは無料です。
      </p>
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {services.map((service) => (
          <li key={service.slug}>
            <Link
              to="/services/$slug"
              params={{ slug: service.slug }}
              className="grid gap-4 py-4 sm:grid-cols-[10rem_1fr] sm:items-center"
            >
              <img src={service.image} alt="" className="h-28 w-full object-cover" />
              <span>
                <span className="block text-lg font-bold">{service.title}</span>
                <span className="mt-1 block text-sm text-muted">{service.lead}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <PhoneDock />
    </main>
  );
}
