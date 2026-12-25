import Image from "next/image";

const VALUE_ITEMS = [
  {
    title: "氷っぽさのない、なめらかな口どけ",
    body: "国産米粉を使った独自製法。シャリシャリ感のない、きめ細かな舌ざわりです。",
    imageSrc: "/images/gelato_spoon_moment.jpg",
    imageAlt: "国産米粉を使った独自製法で作る、なめらかなSoyStoriesのクラフトアイス",
  },
  {
    title: "発酵素材のコクと、軽やかな後味",
    body: "味に合わせて甘酒や白みそを使い、コクを出しています。乳脂肪はゼロ。しっかりしたお食事の後でも重くなりません。",
    imageSrc: "/images/koji_amazake_ac.jpg",
    imageAlt: "国産米と米麹甘酒の発酵素材",
  },
  {
    title: "乳・卵・小麦を持ち込まない専用工房",
    body: "福岡市の自社工房で手づくり。全11種、乳・卵・小麦・白砂糖不使用です。ヴィーガンのお客様にも、同じ一皿をお出しできます。※工房ではナッツ類を扱っています。",
    imageSrc: "/images/gelato_cup_tower.jpg",
    imageAlt: "専用工房で作るSoyStoriesの100mlカップのクラフトアイス",
  },
] as const;

export default function CoreValueSection() {
  return (
    <section id="benefits" className="bg-bg-white scroll-mt-20 py-14 md:py-18">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <p className="text-brand mb-1.5 font-sans text-xs font-bold tracking-wider">
          選ばれる3つの理由
        </p>
        <h2 className="text-ink font-serif text-2xl leading-snug font-bold sm:text-3xl">
          口どけ、コク、後味。素材と製法のこだわり
        </h2>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
          {VALUE_ITEMS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-[#fafaf8]"
            >
              <div className="relative aspect-[16/10] w-full bg-stone-100">
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-5">
                <h3 className="text-ink font-serif text-base leading-snug font-bold sm:text-lg">
                  {item.title}
                </h3>
                <p className="text-ink-light mt-2 font-sans text-xs leading-relaxed sm:text-sm">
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
