const TIMELINE_STEPS = [
  {
    title: "ご相談",
    body: "まずはフォームからご連絡ください。通常2〜3営業日以内に、メールでお返事します。",
  },
  {
    title: "お電話で打ち合わせ",
    body: "使い方や数量、ご希望の時期をお聞きして、お見積りをお出しします。",
  },
  {
    title: "ご発注・準備",
    body: "プラン①は、天面シールのご手配を。プラン②は、お送りする試作品を食べて味を決めていきます。",
  },
  {
    title: "製造・お届け",
    body: "全国へ冷凍便でお届け。2回目からは専用ページで注文できます。",
  },
] as const;

export default function OemTimelineSection() {
  return (
    <section id="timeline" className="bg-bg-white scroll-mt-16 py-14 sm:py-20">
      <span id="specs" className="-mt-16 block pt-16" aria-hidden="true" />
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-ink font-serif text-2xl leading-snug font-bold tracking-[-0.02em] sm:text-3xl">
          お届けまでの流れ
        </h2>
        <p className="text-ink-light mt-2 text-sm">ご相談から初回のお届けまで、最短で約1か月。</p>

        <ol className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {TIMELINE_STEPS.map((item, index) => (
            <li key={item.title} className="flex gap-3.5 lg:flex-col">
              <span
                className="bg-brand flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white tabular-nums"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-ink text-base leading-8 font-bold">{item.title}</h3>
                <p className="text-ink-light mt-0.5 text-sm leading-[1.75]">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
