import Image from "next/image";
import { WHOLESALE_FACTS } from "@/app/data/wholesaleFacts";

const CURATED_REVIEWS = [
  {
    quote: "食事制限はないけれど、今まで食べたアイスの中で一番バランスが良くて美味しかった。",
    who: "Cristina Paulo さん",
    tag: "ヴィーガンではないお客様・夕食後に来店",
  },
  {
    quote: "今まで食べた中で最高。世界中で食べたどんな乳製品よりも美味しい。",
    who: "Shannon Barkley-Nakajima さん",
    tag: "海外から来店のお客様",
  },
  {
    quote: "豆乳で作られているなんて全く気づかない。絶品すぎて2回も食べてしまいました。",
    who: "Poonam Parekh さん",
    tag: "グルテンを控えているお客様・再来店",
  },
] as const;

export default function OemYakuinProofSection() {
  return (
    <section
      id="story"
      className="scroll-mt-16 border-y border-stone-200/70 bg-[#f7f3ec] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-brand text-xs font-bold tracking-wider">直営店の実績と想い</p>
            <h2 className="text-ink mt-2 font-serif text-2xl leading-snug font-bold sm:text-3xl">
              制限がある方もない方も、同じテーブルで同じデザートを。
            </h2>
          </div>
          <a
            href={WHOLESALE_FACTS.googleMapsReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand text-xs font-bold underline underline-offset-4 hover:opacity-80"
          >
            Googleマップで全{WHOLESALE_FACTS.googleReviewCount}を見る
          </a>
        </div>

        {/* Googleマップに届いたお客様の声（3選・文字中心でスッキリ読みやすく） */}
        <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
          {CURATED_REVIEWS.map((review) => (
            <figure
              key={review.who}
              className="flex flex-col justify-between rounded-2xl border border-stone-200/80 bg-white p-5"
            >
              <blockquote className="text-ink text-xs leading-[1.8] font-bold sm:text-sm">
                <span className="mb-1.5 block text-amber-500" aria-label="星5つ">
                  ★★★★★
                </span>
                「{review.quote}」
              </blockquote>
              <figcaption className="text-ink-muted mt-3 border-t border-stone-100 pt-2.5 text-[11px]">
                {review.who}（{review.tag}）
              </figcaption>
            </figure>
          ))}
        </div>

        {/* 直営店の写真と代表メッセージ（入れ子を減らした1段構成） */}
        <div className="mt-6 grid grid-cols-1 items-center gap-6 rounded-2xl border border-stone-200/80 bg-white p-5 sm:p-7 md:grid-cols-12">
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
                「はじめて子どもにアイスを食べさせることができた」というお母さんの笑顔が私たちの原点です。福岡の小さなお店で磨いたこの味を、あなたの素材や想いと一緒にお届けします。
              </p>
              <p className="text-ink-muted mt-1.5 text-xs">
                株式会社ヒトコト（SoyStories）代表 小南優作
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
