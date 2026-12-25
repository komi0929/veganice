import Image from "next/image";
import { WHOLESALE_FACTS } from "@/app/data/wholesaleFacts";

const summaryPoints = [
  "抹茶・ほうじ茶・もも・バニラなど全11種",
  "1L 税別2,000円、合計4Lから。1皿（約50ml）の原価は約100円",
  "そのまま使える英語のメニュー文つき",
] as const;

export default function InboundHeroSection() {
  return (
    <section className="bg-bg-white border-b border-stone-200/70 pt-14 pb-10 sm:pt-20 sm:pb-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 px-5 md:grid-cols-12 md:gap-12 md:px-8">
        <div className="md:col-span-7">
          <p className="text-brand font-sans text-xs font-bold tracking-wide">
            海外のお客様が多い甘味処・抹茶カフェ・喫茶店向け
          </p>

          <h1 className="text-ink mt-2.5 font-serif text-[clamp(22px,6.4vw,28px)] leading-[1.36] font-bold tracking-tight sm:mt-3.5 sm:text-4xl sm:leading-[1.34] lg:text-[42px]">
            <span className="block">海外のお客様にもう一品、</span>
            <span className="block">
              <span className="bg-[linear-gradient(transparent_68%,#e6efe8_68%)]">
                喜ばれるヴィーガンアイス
              </span>
              を。
            </span>
          </h1>

          <p className="text-ink-light mt-3 font-sans text-[13.5px] leading-[1.75] sm:text-[15px]">
            福岡市のスイーツ店「SoyStories（ソイストーリーズ）」が、自社工房で作る業務用アイス。動物性の材料は使わず、国産米粉でなめらかに仕上げました。乳脂肪ゼロで、後味は軽やか。今のメニューはそのままに、ヴィーガンのお客様にも出せる一品が増えます。
          </p>

          <ul className="mt-3.5 space-y-1.5 sm:mt-4">
            {summaryPoints.map((point) => (
              <li key={point} className="flex items-start gap-2 sm:items-center">
                <span
                  className="bg-brand mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full font-sans text-[10px] font-bold text-white sm:mt-0"
                  aria-hidden="true"
                >
                  ✓
                </span>
                <span className="text-ink font-sans text-[12.5px] leading-snug font-bold sm:text-[14.5px]">
                  {point}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-col items-center sm:mt-6 md:items-start">
            <a
              href="#contact-form"
              className="bg-cta hover:bg-cta-hover inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 font-sans text-[15px] font-bold text-white shadow-[0_6px_20px_rgba(212,112,143,0.3)] transition-colors sm:w-auto sm:px-10 sm:py-4 sm:text-base"
            >
              {WHOLESALE_FACTS.ctaLabel}
              <span aria-hidden="true">→</span>
            </a>
            <p className="text-ink-muted mt-2 text-center font-sans text-[11.5px] sm:text-xs md:text-left">
              商品代0円・冷凍便着払い（関西 ¥1,335／中部 ¥1,465／関東 ¥1,735
              ほか）・原則翌営業日発送（※年内は12/31まで、年明けは1/3より発送）
            </p>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="overflow-hidden rounded-3xl border border-stone-200/80 bg-[#f7f3ec] p-2.5 sm:p-3">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-stone-100">
              <Image
                src="/images/serving/serving_monaka.jpg"
                alt="和の黒皿に盛り付けた抹茶とほうじ茶のクラフトアイス最中"
                fill
                priority
                sizes="(max-width: 768px) 92vw, 420px"
                className="object-cover object-[center_72%]"
              />
            </div>
            <div className="mt-2 px-2 py-1 text-center">
              <p className="text-brand font-sans text-xs font-bold">
                抹茶とほうじ茶のアイス最中（盛り付け例）
                <br />
                SoyStoriesの評価　Google {WHOLESALE_FACTS.googleRating}（
                {WHOLESALE_FACTS.googleReviewCount}）
              </p>
              <p className="text-ink-muted mt-0.5 font-sans text-[11px]">
                ※アイス以外のメニューも含む、お店全体の評価
              </p>
              <p className="text-ink mt-0.5 font-sans text-[11.5px] font-bold">
                「今まで食べた抹茶の中で最高の味！」海外から来店されたお客様の口コミ
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
