import Image from "next/image";
import { WHOLESALE_FACTS } from "@/app/data/wholesaleFacts";

interface WholesaleMakerSectionProps {
  background?: "white" | "beige";
}

/** 作り手（お店と自社工房）の紹介。最初の画面のすぐ下に置く。 */
export default function WholesaleMakerSection({
  background = "white",
}: WholesaleMakerSectionProps) {
  return (
    <section
      id="store"
      className={`scroll-mt-14 py-12 sm:py-16 ${background === "beige" ? "bg-[#f7f3ec]" : "bg-bg-white"}`}
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-stone-200/80 bg-[#fdfbf7] p-5 sm:p-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-stone-200/80 bg-stone-100">
              <Image
                src="/images/store_actual.png"
                alt="福岡市のスイーツ店 SoyStories の外観"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover"
              />
              <span className="absolute bottom-2.5 left-2.5 rounded-lg bg-black/65 px-2.5 py-1 font-sans text-[11px] font-bold text-white backdrop-blur-xs">
                福岡市のスイーツ店「SoyStories」
              </span>
            </div>
          </div>

          <div className="md:col-span-7">
            <p className="text-brand font-sans text-xs font-bold tracking-wider">作っているお店</p>
            <h2 className="text-ink mt-1.5 font-serif text-xl leading-snug font-bold sm:text-2xl">
              海外からのお客様も訪れる
              <span className="inline-block">福岡の小さなスイーツ店です</span>
            </h2>

            <p className="text-ink-light mt-3 font-sans text-[13.5px] leading-[1.85] sm:text-[15px]">
              SoyStoriesは、株式会社ヒトコトが福岡市で営むお店です。米粉のワッフルやドーナツなど、乳・卵・小麦を使わないお菓子をそろえています。旅先で食べられるスイーツを探して、海外からヴィーガンの方も来店されます。
            </p>
            <p className="text-ink-light mt-2.5 font-sans text-[13.5px] leading-[1.85] sm:text-[15px]">
              アイスを作るのは、同じ福岡市内にあるアイス専門の自社工房。国産米粉を使い、氷っぽさのない、なめらかな口どけに仕上げています。味によって甘酒や白みそも使い、植物性でもしっかりとしたコク。乳脂肪を使わないため、後味は軽やかです。
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-brand rounded-full border border-stone-200/80 bg-white px-3 py-1 font-sans text-xs font-bold">
                Google {WHOLESALE_FACTS.googleRating}（{WHOLESALE_FACTS.googleReviewCount}）
              </span>
              <span className="text-brand rounded-full border border-stone-200/80 bg-white px-3 py-1 font-sans text-xs font-bold">
                ヴィーガン向けの飲食店検索サイト「HappyCow」 {WHOLESALE_FACTS.happyCowRating}
                （5点満点）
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
