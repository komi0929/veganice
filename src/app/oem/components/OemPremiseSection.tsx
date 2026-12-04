import Image from "next/image";
import Link from "next/link";

const QUALITY_POINTS = [
  {
    tag: "インバウンド・アレルギー対応",
    title: "海外のお客様にもアレルギーの方にも、同じデザートを",
    body: "卵・乳・小麦を持ち込まない専用工房製（持ち込みはナッツ類のみ）。ヴィーガン・グルテンフリーを求める海外ゲストが増えるホテル・旅館・観光地でも選ばれており、英語のフレーバー案内ページも活用いただけます。",
    image: "/images/hero_craft_gelato.jpg",
    alt: "海外のお客様やアレルギー対応にも選ばれる植物性クラフトアイス",
    extraLink: { href: "/flavors", label: "英語フレーバー案内を見る ↗" },
  },
  {
    tag: "妥協のないおいしさ",
    title: "米粉の独自製法と発酵のコクで、一般のお客様からも高評価",
    body: "国産米粉で氷っぽさのない滑らかな口どけを実現し、甘酒・白みそでコクをプラス。乳脂肪ゼロで食後も重くならず、福岡の直営店ではGoogle ★4.7・HappyCow ★5.0の評価をいただいています。",
    image: "/images/gelato_spoon_moment.jpg",
    alt: "米粉製法によるなめらかなクラフトアイス",
  },
  {
    tag: "低コスト・スピーディー",
    title: "実店舗がない方や宿・農園でも、初期0円〜・最短約1か月",
    body: "数千個単位の在庫リスクは不要。丸シール支給なら初期開発費0円（60個〜）、こだわりの素材からの専用レシピ開発も税別3万円（6L／60個〜）で、定期縛りなくスピーディーに形にできます。",
    image: "/images/koji_amazake_ac.jpg",
    alt: "小ロットからスピーディーに製造できるクラフトアイス素材",
  },
] as const;

export default function OemPremiseSection() {
  return (
    <section id="about-oem" className="scroll-mt-16 bg-[#f7f3ec] py-12 sm:py-16">
      <span id="premise" className="-mt-16 block pt-16" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-brand mb-2 inline-flex items-center gap-2 text-xs font-bold tracking-wide">
          <span className="bg-brand inline-block h-px w-5" aria-hidden="true" />
          お問い合わせが増えている理由
        </p>
        <h2 className="text-ink text-2xl leading-snug font-bold tracking-tight sm:text-3xl">
          宿泊施設・飲食店・農園・ブランド開発に選ばれる3つの強み
        </h2>

        <ol className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {QUALITY_POINTS.map((item, idx) => (
            <li
              key={item.tag}
              className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-2xs"
            >
              <div className="relative aspect-[16/10] w-full bg-gray-100">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <p className="text-brand text-xs font-bold">
                  0{idx + 1}　{item.tag}
                </p>
                <h3 className="text-ink mt-1 text-sm leading-snug font-bold sm:text-base">
                  {item.title}
                </h3>
                <p className="text-ink-light mt-2 text-xs leading-relaxed">{item.body}</p>
                {"extraLink" in item && item.extraLink && (
                  <Link
                    href={item.extraLink.href}
                    target="_blank"
                    className="text-brand mt-auto pt-2.5 text-xs font-bold underline underline-offset-4 hover:opacity-80"
                  >
                    {item.extraLink.label}
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
