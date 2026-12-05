import type React from "react";
import Image from "next/image";
import Link from "next/link";

const QUALITY_POINTS: ReadonlyArray<{
  title: string;
  titleNode?: React.ReactNode;
  body: string;
  image: string;
  imagePosition?: string;
  alt: string;
  extraLink?: { href: string; label: string };
}> = [
  {
    title: "氷っぽさのない、なめらかな舌触り",
    body: "国産米粉を使った独自製法でシャリシャリ感をなくし、甘酒と白みそで深いコクを引き出しました。乳脂肪ゼロのため食後はすっきり軽やかです。",
    image: "/images/gelato_spoon_moment.jpg",
    alt: "国産米粉製法によるなめらかなヴィーガンアイス",
  },
  {
    title: "乳・卵・小麦を持ち込まない専用工房",
    titleNode: (
      <>
        乳・卵・小麦を持ち込まない<span className="whitespace-nowrap">専用工房</span>
      </>
    ),
    body: "福岡の専用工房で製造し、白砂糖も不使用です。アレルギーをお持ちの方や海外からのゲストにも安心してお出しいただけます。",
    image: "/images/serving/serving_monaka.jpg",
    imagePosition: "object-[center_72%]",
    alt: "食後デザートや海外のお客様対応にも選ばれるヴィーガンアイス提供例",
    extraLink: { href: "/flavors", label: "店頭・客室で使える英語案内ページを見る" },
  },
  {
    title: "食事制限のない方からも選ばれるおいしさ",
    titleNode: (
      <>
        食事制限のない方からも選ばれる<span className="whitespace-nowrap">おいしさ</span>
      </>
    ),
    body: "福岡の直営店には普段乳製品のアイスを食べるお客様も多く来店され、Google口コミ270件以上で★4.7、海外グルメサイトHappyCowで★5.0の評価をいただいています。",
    image: "/images/koji_amazake_ac.jpg",
    alt: "国産米と米麹甘酒の発酵素材",
  },
];

export default function OemPremiseSection() {
  return (
    <section id="about-oem" className="bg-bg-white scroll-mt-16 py-16 sm:py-22">
      <span id="premise" className="-mt-16 block pt-16" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-ink max-w-3xl font-serif text-2xl leading-snug font-bold tracking-[-0.02em] sm:text-3xl">
          乳・卵・小麦を使わずに、濃厚なコクとなめらかな口どけを実現しました。
        </h2>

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
                {item.extraLink && (
                  <Link
                    href={item.extraLink.href}
                    target="_blank"
                    className="text-brand mt-auto pt-3 text-xs font-bold underline underline-offset-4 hover:opacity-80"
                  >
                    {item.extraLink.label}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
