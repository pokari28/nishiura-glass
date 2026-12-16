import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { PhoneDock } from "@/components/chrome";
import { services, shop } from "@/lib/content";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "お問い合わせ｜西村ガラス" },
      {
        name: "description",
        content: "西村ガラスへのご相談はお電話が確実です。0186-42-2183。受付8:00〜17:00、日曜定休。",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(services[0].title);
  const [message, setMessage] = useState("");
  const [ready, setReady] = useState("");
  const [copied, setCopied] = useState(false);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const text = [
      "西村ガラス ご相談",
      `お名前: ${name}`,
      `電話番号: ${phone}`,
      `ご相談: ${topic}`,
      message ? `内容: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    setReady(text);
    setCopied(false);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(ready);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main id="main" className="page-wrap py-12">
      <p className="text-sm font-bold tracking-widest text-navy">お問い合わせ</p>
      <h1 className="mt-2 text-4xl font-black">電話が一番確実です</h1>
      <p className="mt-4 max-w-2xl text-muted">
        公開のメール窓口はないため、この欄は送信されません。話したい内容を整理してから、{shop.phone}{" "}
        へお電話ください。受付は {shop.hours}、{shop.closed}です。
      </p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <form onSubmit={onSubmit} className="rounded-3xl border border-line bg-surface p-6">
          <label className="block text-sm font-bold">
            お名前
            <input
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-line bg-paper px-4 py-3"
              autoComplete="name"
            />
          </label>
          <label className="mt-4 block text-sm font-bold">
            お電話番号
            <input
              required
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-line bg-paper px-4 py-3"
              inputMode="tel"
              autoComplete="tel"
            />
          </label>
          <label className="mt-4 block text-sm font-bold">
            ご相談の種類
            <select
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-line bg-paper px-4 py-3"
            >
              {services.map((service) => (
                <option key={service.slug}>{service.title}</option>
              ))}
              <option>まだ分からない</option>
            </select>
          </label>
          <label className="mt-4 block text-sm font-bold">
            症状や希望（任意）
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              rows={5}
              className="mt-2 w-full rounded-2xl border border-line bg-paper px-4 py-3"
              placeholder="例: リビングのガラスが割れた。明日見てもらえるか。"
            />
          </label>
          <button
            type="submit"
            className="mt-5 inline-flex min-h-12 items-center rounded-full bg-navy px-5 font-black text-white"
          >
            相談メモをまとめる
          </button>
        </form>
        <aside className="rounded-3xl border border-line bg-soft p-6 text-ink">
          <p className="text-sm text-muted">{shop.address}</p>
          <a href={shop.tel} className="mt-3 block text-3xl font-black text-navy">
            {shop.phone}
          </a>
          <p className="mt-2 text-sm text-muted">
            受付 {shop.hours}（{shop.closed}）
          </p>
          {ready ? (
            <div className="mt-6 rounded-2xl bg-white p-4 text-ink">
              <p className="text-sm font-bold">電話で伝える内容</p>
              <pre className="mt-2 whitespace-pre-wrap font-sans text-sm leading-6">{ready}</pre>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href={shop.tel} className="inline-flex min-h-11 items-center rounded-full bg-red px-4 text-sm font-black text-white">
                  この内容で電話する
                </a>
                <button
                  type="button"
                  onClick={copy}
                  className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm font-bold"
                >
                  {copied ? "コピーしました" : "文章をコピー"}
                </button>
              </div>
            </div>
          ) : (
            <p className="mt-6 text-sm leading-6 text-muted">
              左の欄は下書きです。送信ボタンではなく、お電話の前のメモとして使ってください。
            </p>
          )}
        </aside>
      </div>
      <PhoneDock />
    </main>
  );
}
