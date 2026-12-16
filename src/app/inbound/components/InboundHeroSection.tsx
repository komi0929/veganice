import Image from "next/image";
import { WHOLESALE_FACTS } from "@/app/data/wholesaleFacts";

const summaryPoints = [
  "抹茶・ほうじ茶・甘酒バニラなど全11種（乳・卵・小麦・白砂糖不使用）",
  "英語メニュー表記のコピー＆英語11種案内ページをそのまま利用OK",
  "最小4Lから味自由・都度注文（1皿 約100円〜／100mlカップも対応）",
] as const;

export default function InboundHeroSection() {
  return (
    <section className="bg-bg-white border-b border-stone-200/70 pt-14 pb-10 sm:pt-20 sm:pb-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 px-5 md:grid-cols-12 md:gap-12 md:px-8">
        <div className="md:col-span-7">
          <p className="text-brand font-sans text-xs font-bold tracking-wide">
            海外のお客様が訪れる甘味処・抹茶カフェ・喫茶店へ
          </p>

          <h1 className="text-ink mt-2.5 font-serif text-[clamp(21px,6.3vw,26px)] leading-[1.38] font-bold tracking-tight sm:mt-3.5 sm:text-4xl sm:leading-[1.36] lg:text-[40px]">
            <span className="block">海外のヴィーガンのお客様にも、</span>
            <span className="block">
              <span className="bg-[linear-gradient(transparent_68%,#e6efe8_68%)]">
                日本の甘味を喜んでもらえる
              </span>
              一品を。
            </span>
          </h1>

          <p className="text-ink-light mt-3 font-sans text-[13.5px] leading-[1.75] sm:text-[15px]">
            「せっかく日本に来たのに、乳製品が入っていて抹茶やパフェを食べられない」という海外旅行者は少なくありません。今の看板メニューや自家製アイスはそのままに、海外のお客様から絶賛されている植物性クラフトアイスを一品足していただけます。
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
              商品代0円・冷凍便着払い（関西 ¥1,335／中部 ¥1,465／関東 ¥1,735／九州 ¥1,215
              ほか）・原則翌日発送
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
            <div className="mt-2.5 px-2 py-1 text-center">
              <p className="text-brand font-sans text-xs font-bold">
                世界のヴィーガン検索サイト HappyCow {WHOLESALE_FACTS.happyCowRating}満点 ・ Google{" "}
                {WHOLESALE_FACTS.googleRating}
              </p>
              <p className="text-ink mt-1 font-serif text-xs font-bold">
                「アメリカに帰ったら、この抹茶アイスを夢に見ると思う！」
              </p>
              <p className="text-ink-muted mt-0.5 font-sans text-[11px]">
                福岡の直営店に来店された海外旅行者のGoogle口コミ（
                {WHOLESALE_FACTS.googleReviewCount}）より
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
