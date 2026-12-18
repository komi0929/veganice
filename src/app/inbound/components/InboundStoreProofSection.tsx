import Image from "next/image";
import { WHOLESALE_FACTS } from "@/app/data/wholesaleFacts";

export default function InboundStoreProofSection() {
  return (
    <section id="store" className="bg-bg-white scroll-mt-14 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-stone-200/80 bg-[#fdfbf7] p-5 sm:p-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-stone-200/80 bg-stone-100">
              <Image
                src="/images/store_actual.png"
                alt="福岡の実店舗 SoyStories の外観"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover"
              />
              <span className="absolute bottom-2.5 left-2.5 rounded-lg bg-black/65 px-2.5 py-1 font-sans text-[11px] font-bold text-white backdrop-blur-xs">
                福岡の直営店「SoyStories」
              </span>
            </div>
          </div>

          <div className="md:col-span-7">
            <p className="text-brand font-sans text-xs font-bold tracking-wider">
              福岡の実店舗から生まれたアイス
            </p>
            <h2 className="text-ink mt-1.5 font-serif text-xl leading-snug font-bold sm:text-2xl">
              私たち自身も、毎日海外のお客様を迎える
              <span className="whitespace-nowrap">実店舗です。</span>
            </h2>

            <p className="text-ink-light mt-3 font-sans text-[13.5px] leading-[1.85] sm:text-[15px]">
              福岡の直営店には、欧米やアジアから毎日たくさんの海外旅行者が訪れます。ヴィーガンの方も、一緒のご友人やご家族も、同じテーブルで「おいしい！」と笑顔になる光景を見てきました。
            </p>
            <p className="text-ink-light mt-2.5 font-sans text-[13.5px] leading-[1.85] sm:text-[15px]">
              乳・卵・小麦・白砂糖を使わず、国産米粉でなめらかに仕上げた味だからこそ、海外のお客様に喜ばれ、お店の売上にもつながります。
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-brand rounded-full border border-stone-200/80 bg-white px-3 py-1 font-sans text-xs font-bold">
                Google {WHOLESALE_FACTS.googleRating}（{WHOLESALE_FACTS.googleReviewCount}）
              </span>
              <span className="text-brand rounded-full border border-stone-200/80 bg-white px-3 py-1 font-sans text-xs font-bold">
                HappyCow {WHOLESALE_FACTS.happyCowRating}満点
              </span>
              <span className="text-ink-light rounded-full border border-stone-200/80 bg-white px-3 py-1 font-sans text-xs font-medium">
                福岡市公式ヴィーガンガイド掲載
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
