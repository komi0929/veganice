import Image from "next/image";
import Link from "next/link";

const QUALITY_POINTS: ReadonlyArray<{
  title: string;
  body: string;
  image: string;
  imagePosition?: string;
  alt: string;
  extraLink?: { href: string; label: string };
}> = [
  {
    title: "植物性とは思えないコクと口どけ",
    body: "国産米粉の独自製法で氷っぽさをなくし、甘酒と白みそで深いコクを引き出しました。乳脂肪ゼロで食後はすっきり軽やかです。",
    image: "/images/gelato_spoon_moment.jpg",
    alt: "国産米粉製法によるなめらかなヴィーガンアイス",
  },
  {
    title: "乳・卵・小麦を持ち込まない専用工房",
    body: "福岡の専用工房で手づくりし、白砂糖も不使用。アレルギーのお子さまや海外のお客様にも安心してお出しいただけます。",
    image: "/images/serving/serving_monaka.jpg",
    imagePosition: "object-[center_72%]",
    alt: "食後デザートや海外のお客様対応にも選ばれるヴィーガンアイス提供例",
    extraLink: { href: "/flavors", label: "店頭・客室で使える英語フレーバー案内を見る" },
  },
  {
    title: "普段アイスを食べる方からも高評価",
    body: "福岡の直営店では食事制限のないお客様からも「普通のアイスより好き」と支持され、Google ★4.7・HappyCow ★5.0の評価をいただいています。",
    image: "/images/koji_amazake_ac.jpg",
    alt: "国産米と米麹甘酒の発酵素材",
  },
];

export default function OemPremiseSection() {
  return (
    <section id="about-oem" className="bg-bg-white scroll-mt-16 py-14 sm:py-20">
      <span id="premise" className="-mt-16 block pt-16" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-brand text-xs font-bold tracking-wider">おいしさと安心の理由</p>
        <h2 className="text-ink mt-2 font-serif text-2xl leading-snug font-bold sm:text-3xl">
          「ヴィーガン用」ではなく、誰もが笑顔になるおいしさを。
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {QUALITY_POINTS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-[#fafaf8]"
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
                  {item.title}
                </h3>
                <p className="text-ink-light mt-2 text-xs leading-relaxed sm:text-sm">
                  {item.body}
                </p>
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
