import Image from "next/image";
import { WHOLESALE_FACTS } from "@/app/data/wholesaleFacts";
import { CtaButton } from "./ui";

const summaryPoints = [
  "全11種、乳・卵・小麦・白砂糖不使用",
  "業務用バルク 1L ¥2,000・2L ¥4,000（税別）／最小4Lから",
  "100mlカップ 1個 ¥300（税別）／60個から",
] as const;

export default function DessertHeroSection() {
  return (
    <section className="bg-bg-white w-full border-b border-gray-200/70 pt-16 pb-10 sm:pt-20 sm:pb-14">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 px-5 md:grid-cols-12 md:gap-12 md:px-8">
        {/* テキスト */}
        <div className="md:col-span-7">
          <p className="text-brand text-xs font-bold tracking-wide">
            レストラン・定食・カフェ・菓子店向け｜業務用アイスの卸売
          </p>

          <h1 className="text-ink mt-2.5 font-bold tracking-tight sm:mt-3.5">
            <span className="block text-[15px] leading-[1.6] sm:text-xl sm:leading-[1.6]">
              福岡市のスイーツ店「SoyStories」が自社工房で作る
            </span>
            <span className="mt-1 block text-[23px] leading-[1.38] sm:text-4xl sm:leading-[1.36] lg:text-[40px]">
              <span className="bg-[linear-gradient(transparent_62%,#f9d9e3_62%)]">
                食後にも軽やかな、
              </span>
            </span>
            <span className="mt-1 block text-[23px] leading-[1.38] sm:text-4xl sm:leading-[1.36] lg:text-[40px]">
              植物性クラフトアイス。
            </span>
          </h1>

          <p className="text-ink-light mt-3 text-[13.5px] leading-[1.7] sm:text-[15px]">
            国産豆乳と米粉で作る、なめらかな口どけのヴィーガンアイスです。コクはしっかり、乳脂肪はゼロ。お食事の後でも重くなりません。コースや定食のデザートに、カフェのフロートに、焼き菓子の添えにどうぞ。
          </p>

          <ul className="mt-3.5 space-y-1.5 sm:mt-4">
            {summaryPoints.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <span
                  className="bg-brand inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
                  aria-hidden="true"
                >
                  ✓
                </span>
                <span className="text-ink text-[13px] font-bold sm:text-[14.5px]">{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-col items-center sm:mt-6 md:items-start">
            <CtaButton href="#contact-form" />
          </div>
        </div>

        {/* 写真 */}
        <div className="md:col-span-5">
          <div className="overflow-hidden rounded-3xl border border-gray-200/80 bg-[#f7f3ec] p-2.5 sm:p-3">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-stone-100">
              <Image
                src="/images/hero_craft_gelato.jpg"
                alt="SoyStoriesの業務用植物性クラフトアイス"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 768px) 92vw, 420px"
              />
            </div>
            <div className="text-ink-muted mt-2 px-2 py-1 text-center text-xs leading-relaxed">
              <p>
                福岡市のスイーツ店「SoyStories」の評価
                <strong className="text-ink block">
                  Googleマップ {WHOLESALE_FACTS.googleRating}（{WHOLESALE_FACTS.googleReviewCount}
                  ）・HappyCow {WHOLESALE_FACTS.happyCowRating}
                </strong>
              </p>
              <p className="mt-1 text-[11px]">
                ※アイス以外のメニューも含めたお店全体の評価です。HappyCowは、ヴィーガン対応のお店を探せる世界的な口コミサイト。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
