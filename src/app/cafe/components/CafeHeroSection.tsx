import Image from "next/image";
import { WHOLESALE_FACTS } from "@/app/data/wholesaleFacts";

const summaryPoints = [
  "全11種 乳・卵・小麦・白砂糖不使用",
  "業務用 1L 2,000円・2L 4,000円（税別）｜合計4Lから、味は自由",
  "100mlカップ 1個300円（税別）｜60個から",
] as const;

export default function CafeHeroSection() {
  return (
    <section className="bg-bg-white border-b border-stone-200/70 pt-14 pb-10 sm:pt-20 sm:pb-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 px-5 md:grid-cols-12 md:gap-12 md:px-8">
        <div className="md:col-span-7">
          <p className="text-brand font-sans text-xs font-bold tracking-wide">
            カフェ・ベーカリー・焼き菓子店向け｜業務用ヴィーガンアイス
          </p>

          <h1 className="text-ink mt-2.5 font-serif text-[23px] leading-[1.38] font-bold tracking-tight sm:mt-3.5 sm:text-4xl sm:leading-[1.36] lg:text-[40px]">
            <span className="block">焼き菓子やドーナツ、カフェの一皿に、</span>
            <span className="block">
              <span className="bg-[linear-gradient(transparent_68%,#f9d9e3_68%)]">
                乳・卵・小麦を使わない
              </span>
              アイスを。
            </span>
          </h1>

          <p className="text-ink-light mt-3 font-sans text-[13.5px] leading-[1.7] sm:text-[15px]">
            福岡市のスイーツ店「SoyStories」が、市内の自社工房で作るアイスです。国産の豆乳と米粉を使い、氷っぽさのないなめらかな口どけに。乳脂肪ゼロで後味が軽く、タルトやワッフル、珈琲にもよく合います。
          </p>

          <ul className="mt-3.5 space-y-1.5 sm:mt-4">
            {summaryPoints.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <span
                  className="bg-brand inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full font-sans text-[10px] font-bold text-white"
                  aria-hidden="true"
                >
                  ✓
                </span>
                <span className="text-ink font-sans text-[13px] font-bold sm:text-[14.5px]">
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
              {WHOLESALE_FACTS.ctaCaption}
            </p>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="overflow-hidden rounded-3xl border border-stone-200/80 bg-[#f7f3ec] p-2.5 sm:p-3">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-stone-100">
              <Image
                src="/images/soystories_icecream02358icecream.jpg"
                alt="SoyStoriesの100mlカップアイス"
                fill
                priority
                sizes="(max-width: 768px) 92vw, 420px"
                className="object-cover object-center"
              />
            </div>
            <p className="text-ink-muted mt-2 px-2 py-1 text-center font-sans text-xs leading-relaxed">
              福岡市のお店「SoyStories」の評価
              <strong className="text-ink block">
                Google {WHOLESALE_FACTS.googleRating}（{WHOLESALE_FACTS.googleReviewCount}）・
                HappyCow {WHOLESALE_FACTS.happyCowRating}
              </strong>
              <span className="mt-1 block text-[11px]">
                アイス以外のメニューも含めた、お店全体の評価です。HappyCowは、ヴィーガン対応のお店を探せる世界的な口コミサイト。
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
