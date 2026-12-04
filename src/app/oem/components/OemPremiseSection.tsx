import Image from "next/image";
import Link from "next/link";

const QUALITY_POINTS: ReadonlyArray<{
  tag: string;
  title: string;
  body: string;
  image: string;
  imagePosition?: string;
  alt: string;
  extraLink?: { href: string; label: string };
}> = [
  {
    tag: "インバウンド・アレルギー対応",
    title: "海外ゲストにもアレルギーの方にも、同じデザートを",
    body: "卵・乳・小麦を持ち込まない専用工房製（持ち込みはナッツ類のみ）。ヴィーガン・GFを求める海外のお客様が増えるホテル・旅館・観光地で選ばれており、そのまま客室や店頭で案内できる英語解説ページも活用いただけます。",
    image: "/images/serving/serving_monaka.jpg",
    imagePosition: "object-[center_72%]",
    alt: "ホテル・旅館の食後デザートや海外のお客様対応にも選ばれる植物性クラフトアイス提供例",
    extraLink: { href: "/flavors", label: "英語フレーバー・原材料案内を見る ↗" },
  },
  {
    tag: "妥協のないおいしさ",
    title: "米粉の独自製法と発酵のコクで、一般のお客様からも高評価",
    body: "国産米粉で氷っぽさのない滑らかな口どけを実現し、甘酒・白みそでコクをプラス。乳脂肪ゼロで食後も重くならず、福岡の直営店ではGoogle ★4.7（270件以上）・HappyCow ★5.0の評価をいただいています。",
    image: "/images/gelato_spoon_moment.jpg",
    alt: "米粉製法によるなめらかなクラフトアイス",
  },
  {
    tag: "安価・小ロット・スピーディー",
    title: "実店舗がない方や宿・農園でも、初期0円〜・最短約1か月",
    body: "数千個の在庫リスクや定期発注ノルマは不要。丸シール支給なら初期開発費0円（60個〜・税別286円/個）、こだわりの素材からの専用レシピ開発も税別3万円（2Lバルク6L〜／カップ60個〜）で素早く形にできます。",
    image: "/images/koji_amazake_ac.jpg",
    alt: "小ロットからスピーディーに製造できるクラフトアイス素材",
  },
];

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
          宿泊施設・飲食店・農園・ブランド企画に選ばれる3つの強み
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
                  className={`object-cover ${item.imagePosition ?? ""}`}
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
                {item.extraLink && (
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
