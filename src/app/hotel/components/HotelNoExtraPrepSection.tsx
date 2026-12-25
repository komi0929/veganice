import Image from "next/image";

const hotelReasons = [
  {
    title: "氷っぽさのない、なめらかな口どけ",
    body: "国産米粉を使った独自の製法。冷凍庫から出し入れしても、なめらかさが続きます。",
    image: "/images/gelato_spoon_moment.jpg",
    alt: "米粉製法によるなめらかなクラフトアイス実物",
  },
  {
    title: "コクがあって、後味は軽やか",
    body: "コクの決め手は、甘酒や白みそ（味により異なります）。乳脂肪を使わないので、品数の多いお食事の後にも。",
    image: "/images/koji_amazake_ac.jpg",
    alt: "国産米と米麹甘酒の発酵素材",
  },
  {
    title: "乳・卵・小麦を持ち込まない工房",
    body: "作っているのは、アイス専門の自社工房。白砂糖は使わず、北海道産てんさい糖と奄美産きび砂糖で甘みをつけています。",
    image: "/images/hero_craft_gelato.jpg",
    alt: "乳・卵・小麦を持ち込まない専用工房で作るクラフトアイス全種",
  },
] as const;

export default function HotelNoExtraPrepSection() {
  return (
    <section id="no-extra-prep" className="scroll-mt-14 bg-[#f7f3ec] py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-brand mb-1.5 font-sans text-xs font-bold tracking-wider">アイスの特長</p>
        <h2 className="text-ink font-serif text-2xl leading-snug font-bold sm:text-3xl">
          お食事の後に、
          <span className="inline-block">なめらかで後味の軽いアイスを。</span>
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {hotelReasons.map((item) => (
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
