const inboundFaqs = [
  {
    q: "自家製アイスやソフトクリームがあるお店でも併用できますか？",
    a: "はい。今の看板アイスやソフトクリームはそのままに、ヴィーガンの方や乳製品・卵を控える海外のお客様向けの「もう一つの選択肢」として並べてお使いいただけます。",
  },
  {
    q: "英語でのメニュー表記や、店頭POPはありますか？",
    a: "上の「日英表記見本」のコピーや、英語の11種案内ページ（soystories.cafe/flavors）をそのままご活用いただけます。印刷用の店頭POPは現在ご用意がありませんが、写真素材や英語テキストの提供は可能です（ご希望のPOP内容があればぜひ備考欄でお聞かせください）。",
  },
  {
    q: "五葷・アルコール・ナッツなどの原材料基準はどうなっていますか？",
    a: "動物性原料および五葷（ねぎ・にんにく等）は全11種とも不使用です。工房では卵・乳・小麦を持ち込まずナッツ類のみ扱っており、「ショコラ」にアーモンドを使用しています。また洋酒は不使用ですが、全11種ともバニラ香料にアルコールを含むためハラール対応ではありません。",
  },
  {
    q: "小さなお店ですが、注文頻度の決まりや廃棄ロスは出ませんか？",
    a: "注文頻度の決まりはなく、最小4L（個食カップは60個）から必要な時だけご注文いただけます。冷凍で長期保管でき廃棄ロスが出にくい仕様です。無料サンプルは原則翌日、本注文は通常5営業日前後で発送します。",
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
