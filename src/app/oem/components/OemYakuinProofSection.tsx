import Image from "next/image";
import WholesaleReviewsSlider from "@/app/components/wholesale/WholesaleReviewsSlider";

export default function OemYakuinProofSection() {
  return (
    <div id="story" className="scroll-mt-16">
      {/* 実物のGoogleマップ口コミスクリーンショット（厳選9件スライダー） */}
      <WholesaleReviewsSlider
        eyebrow="福岡の直営店 SoyStories"
        heading="直営店で選ばれている味です"
        lead="食事制限のある方にも、ない方にも、おいしいと言っていただいています。"
        variant="light"
      />

      {/* 直営店の原点エピソード */}
      <section className="border-b border-stone-200/70 bg-[#f7f3ec] pb-16 sm:pb-22">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-stone-200/90 bg-white p-5 sm:p-7 md:grid-cols-12">
            <div className="grid grid-cols-2 gap-2.5 md:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-stone-100">
                <Image
                  src="/images/store_actual.png"
                  alt="福岡の直営店 SoyStories"
                  fill
                  sizes="(max-width: 768px) 45vw, 200px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-stone-100">
                <Image
                  src="/images/child_first_icecream.jpg"
                  alt="初めてアイスを食べるお子さまとご家族の笑顔"
                  fill
                  sizes="(max-width: 768px) 45vw, 200px"
                  className="object-cover object-[center_45%]"
                />
              </div>
            </div>

            <div className="flex items-start gap-4 md:col-span-7">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-stone-100">
                <Image
                  src="/images/owner_story.jpg"
                  alt="株式会社ヒトコト 代表 小南優作"
                  fill
                  sizes="56px"
                  className="object-cover object-[center_15%]"
                />
              </div>
              <div className="text-xs leading-[1.8] sm:text-sm">
                <p className="text-ink">
                  「はじめて子どもにアイスを食べさせることができた」というお母さんの笑顔が私たちの原点です。制限がある方もない方も、同じテーブルで笑顔になれる味をお届けします。
                </p>
                <p className="text-ink-muted mt-1.5 text-xs">
                  株式会社ヒトコト（SoyStories）代表 小南優作
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
