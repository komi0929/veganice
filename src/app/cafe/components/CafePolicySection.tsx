import Image from "next/image";

const policyPillars = [
  {
    title: "氷っぽさのない、なめらかな口どけ",
    body: "国産米粉を使った独自製法。植物性のアイスで気になりやすいシャリシャリ感を抑え、なめらかに仕上げています。",
    image: "/images/gelato_spoon_moment.jpg",
    alt: "スプーンですくった、なめらかな口どけのアイス",
  },
  {
    title: "発酵素材のコクと、軽い後味",
    body: "味に合わせて甘酒や白みそを使い、コクを出しています。乳脂肪はゼロ。食後も重たさが残りにくく、お菓子や珈琲の風味を邪魔しません。",
    image: "/images/koji_amazake_ac.jpg",
    alt: "コクのもとになる米麹の甘酒",
  },
  {
    title: "乳・卵・小麦を持ち込まない専用工房",
    body: "福岡市内の自社工房で、アイスだけを作っています。小麦を使わない焼き菓子や、植物性のお菓子にも。なお、ナッツ類は工房内で使用しています。",
    image: "/images/cup_seal_houjicha_real.jpg",
    alt: "自社工房で作るほうじ茶のカップアイス",
  },
] as const;

export default function CafePolicySection() {
  return (
    <section id="policy" className="scroll-mt-14 bg-[#f7f3ec] py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-brand mb-1.5 font-sans text-xs font-bold tracking-wider">アイスの特長</p>
        <h2 className="text-ink font-serif text-2xl leading-snug font-bold sm:text-3xl">
          お菓子や珈琲の味を引き立てるアイス
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {policyPillars.map((item) => (
            <div
              key={item.title}
              className="flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white"
            >
              <div className="relative aspect-[16/10] w-full bg-stone-100">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-4 sm:p-5">
                <h3 className="text-ink font-serif text-base leading-snug font-bold">
                  {item.title}
                </h3>
                <p className="text-ink-light mt-1.5 font-sans text-xs leading-relaxed sm:text-[13px]">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
