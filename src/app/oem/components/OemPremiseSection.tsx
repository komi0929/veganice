import type React from "react";
import Image from "next/image";

const QUALITY_POINTS: ReadonlyArray<{
  title: string;
  titleNode?: React.ReactNode;
  body: string;
  image: string;
  imagePosition?: string;
  alt: string;
}> = [
  {
    title: "氷っぽさのない、なめらかな口どけ",
    body: "国産豆乳に、国産米粉を使った独自の製法。植物性アイスにありがちなシャリシャリ感のない、なめらかな口あたりです。",
    image: "/images/gelato_spoon_moment.jpg",
    alt: "国産米粉製法によるなめらかなヴィーガンアイス",
  },
  {
    title: "発酵素材のコクと、軽い後味",
    body: "味に合わせて甘酒や白みそを使い、コクを出しています。乳脂肪はゼロ。お食事の後にも、さっぱりと召し上がれます。",
    image: "/images/koji_amazake_ac.jpg",
    alt: "国産米と米麹甘酒の発酵素材",
  },
  {
    title: "乳・卵・小麦を持ち込まない専用工房",
    titleNode: (
      <>
        乳・卵・小麦を持ち込まない<span className="whitespace-nowrap">専用工房</span>
      </>
    ),
    body: "乳・卵・小麦は原材料に使わず、工房にも持ち込みません。ヴィーガンのお客様にもお出しできます。なお、ナッツ類は工房で扱っています。",
    image: "/images/serving/serving_monaka.jpg",
    imagePosition: "object-[center_72%]",
    alt: "ヴィーガンアイスと最中の盛り付け例",
  },
];

export default function OemPremiseSection() {
  return (
    <section id="about-oem" className="bg-bg-white scroll-mt-16 py-14 sm:py-20">
      <span id="premise" className="-mt-16 block pt-16" aria-hidden="true" />
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-ink max-w-3xl font-serif text-2xl leading-snug font-bold tracking-[-0.02em] sm:text-3xl">
          なめらかで、後味の軽い<span className="whitespace-nowrap">ヴィーガンアイス</span>
        </h2>
        <p className="text-ink-light mt-3 max-w-3xl text-sm leading-[1.85] sm:text-base">
          福岡市で営むスイーツ店「SoyStories」と、同じ市内にある自社アイス工房。お店で出しているヴィーガンアイスも、貴店にお届けするアイスも、この工房で作っています。
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {QUALITY_POINTS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-[#fafaf8]"
            >
              <div className="relative aspect-[16/10] w-full bg-stone-100">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className={`object-cover ${item.imagePosition ?? ""}`}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-ink font-serif text-base leading-snug font-bold sm:text-lg">
                  {item.titleNode ?? item.title}
                </h3>
                <p className="text-ink-light mt-2 text-xs leading-[1.75] sm:text-sm">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
