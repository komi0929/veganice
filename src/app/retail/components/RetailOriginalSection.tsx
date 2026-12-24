import Image from "next/image";

const steps = [
  {
    title: "味を決める",
    body: "まずは無料サンプルでご試食を。11種類の中からお選びいただけます。",
    image: "/images/gelato_circle_lineup.jpg",
    alt: "上から見た、いろいろな味のカップアイス",
  },
  {
    title: "シールを送る",
    body: "丸型の冷凍用シールを印刷し、弊社へお送りください。印刷会社にそのまま渡せるひな形もご用意しています。",
    image: "/images/retail_seal_sheets.jpg",
    alt: "農園、茶舗、洋菓子店の丸いシールのイメージ",
  },
  {
    title: "お店のシールで届く",
    body: "工房でシールを貼り、冷凍便でお届けします。あとは店頭に並べるだけです。",
    image: "/images/retail_seal_finished.jpg",
    alt: "茶舗のシールを貼ったほうじ茶のカップアイスのイメージ",
  },
] as const;

export default function RetailOriginalSection() {
  return (
    <section id="original" className="scroll-mt-14 bg-[#f7f3ec] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h2 className="text-ink font-serif text-[23px] leading-snug font-bold sm:text-3xl">
          オリジナルシールで販売するまで
        </h2>
        <p className="text-ink mt-3 max-w-2xl font-sans text-[15px] leading-[1.9]">
          お店のシールで販売される場合の流れです。ご用意いただくのは、フタに貼るシールだけ。原材料やアレルゲンの表示ラベルは、弊社で作成して貼付します。
        </p>
        <ol className="mt-8 grid grid-cols-1 gap-9 md:grid-cols-3 md:gap-7">
          {steps.map((step, index) => (
            <li key={step.title}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-stone-100">
                <Image
                  src={step.image}
                  alt={step.alt}
                  fill
                  sizes="(max-width: 768px) 92vw, 360px"
                  className="object-cover"
                />
              </div>
              <h3 className="text-ink mt-4 flex items-baseline gap-2.5 font-serif text-xl font-bold">
                <span className="text-brand text-2xl">{index + 1}</span>
                {step.title}
              </h3>
              <p className="text-ink mt-1.5 font-sans text-[15px] leading-[1.85]">{step.body}</p>
            </li>
          ))}
        </ol>
        <p className="text-ink mt-9 font-sans text-[15px] leading-[1.9]">
          納期は、初回がご相談から最短約1か月、2回目以降は通常5営業日前後です。
        </p>
        <div className="mt-8 border-t border-stone-300 pt-7 md:grid md:grid-cols-12 md:gap-8">
          <h3 className="text-ink font-serif text-lg leading-snug font-bold md:col-span-4">
            お店のお茶や果物を使った、
            <span className="inline-block">新しい味の開発も</span>
          </h3>
          <p className="text-ink mt-2.5 font-sans text-[15px] leading-[1.9] md:col-span-8 md:mt-0">
            開発費は税別30,000円（試作2回まで）です。素材と試作品の送料は、別途ご負担をお願いしております。完成後の卸価格は税別286円、1味60個から承ります。
          </p>
        </div>
      </div>
    </section>
  );
}
