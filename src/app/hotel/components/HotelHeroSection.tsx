import Image from "next/image";
import { WHOLESALE_FACTS } from "@/app/data/wholesaleFacts";

const summaryPoints = [
  "乳・卵・小麦・白砂糖不使用（専用工房製）",
  "業務用バルク 1L ¥2,000・2L ¥4,000（税別・最小4L〜／1皿約100円〜）",
  "個食100mlカップ ¥300（税別・60個〜）・屋号ロゴOEMも対応",
] as const;

export default function HotelHeroSection() {
  return (
    <section className="bg-bg-white border-b border-stone-200/70 pt-14 pb-10 sm:pt-20 sm:pb-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 px-5 md:grid-cols-12 md:gap-12 md:px-8">
        <div className="md:col-span-7">
          <p className="text-brand font-sans text-xs font-bold tracking-wide">
            ホテル・旅館・婚礼会場向け｜業務用クラフトアイス
          </p>

          <h1 className="text-ink mt-2.5 font-serif text-[24px] leading-[1.38] font-bold tracking-tight sm:mt-3.5 sm:text-4xl sm:leading-[1.36] lg:text-[42px]">
            <span className="block">海外のヴィーガンのお客様にも、</span>
            <span className="block">
              <span className="bg-[linear-gradient(transparent_68%,#e6efe8_68%)]">
                みんなと同じデザート
              </span>
              を。
            </span>
          </h1>

          <p className="text-ink-light mt-3 font-sans text-[13.5px] leading-[1.7] sm:text-[15px]">
            夕食の最後が果物だけになりがちな日に。乳・卵・小麦・白砂糖を使わず、品数の多い会席やコースの後でもさっぱり召し上がれる植物性クラフトアイスです。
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
              商品代0円・冷凍便送料のみ着払い（税込1,215〜2,205円）・原則翌日発送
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
            <p className="text-ink-muted mt-2 px-2 py-1 text-center font-sans text-xs">
              福岡の直営店：
              <strong className="text-ink ml-1">
                HappyCow {WHOLESALE_FACTS.happyCowRating} ・ Google {WHOLESALE_FACTS.googleRating}（
                {WHOLESALE_FACTS.googleReviewCount}）
              </strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
