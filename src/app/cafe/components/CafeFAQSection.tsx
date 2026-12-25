import { WHOLESALE_FACTS } from "@/app/data/wholesaleFacts";

interface CafeFAQItem {
  q: string;
  a: string;
}

const cafeFaqs: CafeFAQItem[] = [
  {
    q: "メニュー表にはどう書けばいいですか？",
    a: "「植物性クラフトアイス（乳・卵・小麦・白砂糖不使用）」といった書き方がおすすめです。全原材料と栄養成分は、このページの味のカードをタップするとご覧になれます。",
  },
  {
    q: "牛乳の代わりに何を使っていますか？アルコールは入っていますか？",
    a: "抹茶・ほうじ茶・バニラ2種・アールグレイは豆乳、ショコラはアーモンドミルク、フルーツ系5種は果実とココナッツがベースです。定番11種は、香り付けのバニラ香料にアルコールを含みます。そのほか気になる原材料は、お申し込みフォームからお尋ねください。",
  },
  {
    q: "持ち帰り用のカップや、店のオリジナル商品も作れますか？",
    a: "はい。SoyStoriesのシールを貼った100mlカップは税別300円、60個から。貴店オリジナルの天面シールを貼るカップも、開発費0円、1つの味につき60個から作れます。貴店の素材を使った味づくりもご相談ください。",
  },
  {
    q: "冷凍庫から出し入れしても、シャリシャリになりませんか？",
    a: "国産米粉を使った独自製法で、出し入れしてもなめらかな口どけが続きます。",
  },
  {
    q: "アレルゲン管理はどうなっていますか？",
    a: `${WHOLESALE_FACTS.allergen}。「ショコラ」はアーモンドを含みます。乳・卵・小麦を持ち込まない専用工房のため、${WHOLESALE_FACTS.allergenAssurance}。`,
  },
  {
    q: "注文してから何日で届きますか？",
    a: `ご注文後、${WHOLESALE_FACTS.leadTime}へ発送します。無料サンプル6個は、原則お申し込みの翌日に発送。`,
  },
];

export default function CafeFAQSection() {
  return (
    <section id="faq" className="bg-bg-white scroll-mt-14 py-12 sm:py-18">
      <div className="mx-auto max-w-3xl px-6">
        <p className="text-brand mb-2 inline-flex items-center gap-2 font-sans text-xs font-bold tracking-wider">
          <span className="bg-brand inline-block h-px w-5" aria-hidden="true" />
          よくあるご質問
        </p>
        <h2 className="text-ink font-serif text-2xl leading-snug font-bold sm:text-3xl">
          仕入れの前に気になること
        </h2>

        <div className="mt-6 space-y-2.5">
          {cafeFaqs.map((faq) => (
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
