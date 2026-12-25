const inboundFaqs = [
  {
    q: "自家製アイスやソフトクリームがあるお店でも併用できますか？",
    a: "はい、併用できます。今の看板アイスはそのままに、ヴィーガンの方や乳製品を控える海外のお客様への「もう一つの選択肢」としてお使いください。",
  },
  {
    q: "英語でのメニュー表記や、店頭POPはありますか？",
    a: "このページの英語メニュー文と、11種の味と成分をまとめた英語ページを、そのままお使いください。印刷用POPは今のところご用意がありませんが、写真素材や英語文はお渡しできます。ご希望のPOPがあれば、ぜひ備考欄でお聞かせください。",
  },
  {
    q: "五葷・アルコール・ナッツなどの基準はどうなっていますか？",
    a: "動物性原料と五葷（ねぎ・にんにく等）は、全11種とも不使用。乳・卵・小麦は工房に持ち込んでいません。ナッツ類は工房で使用しており、「ショコラ」にはアーモンドが入っています。洋酒は不使用ですが、全11種ともバニラ香料にアルコールを含むため、ハラール対応ではありません。",
  },
  {
    q: "小さなお店ですが、毎月の注文数に決まりはありますか？",
    a: "決まりはありません。合計4L（100mlカップは60個）から、必要な時だけご注文ください。発送は通常5営業日前後です。",
  },
];

export default function InboundFAQSection() {
  return (
    <section id="faq" className="bg-bg-white scroll-mt-14 py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-6">
        <p className="text-brand mb-1.5 font-sans text-xs font-bold tracking-wider">よくある質問</p>
        <h2 className="text-ink font-serif text-2xl leading-snug font-bold sm:text-3xl">
          導入前によくいただくご質問
        </h2>

        <div className="mt-6 space-y-2.5">
          {inboundFaqs.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-2xl border border-stone-200/80 bg-[#fafaf8]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                <span className="text-ink flex gap-2.5 font-sans text-sm leading-snug font-bold sm:text-[15px]">
                  <span className="text-brand shrink-0">Q.</span>
                  <span>{faq.q}</span>
                </span>
                <span
                  className="text-brand shrink-0 font-sans text-lg leading-none transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                >
                  ＋
                </span>
              </summary>
              <p className="text-ink-light px-5 pb-4 pl-11 font-sans text-xs leading-[1.8] sm:text-sm">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
