import Image from "next/image";

const inboundReasons = [
  {
    title: "氷っぽくない、なめらかな口どけ",
    body: "国産米粉を使った独自製法。冷凍庫で出し入れしてもシャリシャリになりません。",
    image: "/images/gelato_spoon_moment.jpg",
    alt: "米粉製法によるなめらかなクラフトアイス実物",
  },
  {
    title: "甘味や焼き菓子と合う、軽い後味",
    body: "乳脂肪はゼロ。UMAMIバニラや抹茶には甘酒と白みそを使い、コクがあるのに後味はすっきり。",
    image: "/images/koji_amazake_ac.jpg",
    alt: "国産米と米麹甘酒の発酵素材",
  },
  {
    title: "乳・卵・小麦を持ち込まない工房",
    body: "福岡の専用工房で製造。てんさい糖・きび砂糖を使い、白砂糖・乳化剤・安定剤・着色料も不使用です。",
    image: "/images/hero_craft_gelato.jpg",
    alt: "乳・卵・小麦を持ち込まない専用工房で作るクラフトアイス全種",
  },
] as const;

export default function InboundReasonsSection() {
  return (
    <section id="reasons" className="bg-bg-white scroll-mt-14 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-brand mb-1.5 font-sans text-xs font-bold tracking-wider">
          海外のお客様にも同行の方にも好評な理由
        </p>
        <h2 className="text-ink font-serif text-2xl leading-snug font-bold sm:text-3xl">
          ヴィーガンの方はもちろん、一緒に来店されたご友人やご家族にも
          <span className="whitespace-nowrap">喜ばれる味です。</span>
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {inboundReasons.map((item) => (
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
