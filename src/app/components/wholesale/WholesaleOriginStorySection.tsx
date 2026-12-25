import Image from "next/image";
import { WHOLESALE_FACTS } from "@/app/data/wholesaleFacts";

interface WholesaleOriginStorySectionProps {
  variant?: "dessert" | "cafe" | "hotel" | "oem" | "inbound";
  fontTone?: "serif" | "sans";
  /** お店の紹介を別の区画で済ませたページでは、エピソードと代表の言葉だけを出す */
  episodeOnly?: boolean;
}

const EYEBROW = "福岡市のスイーツ店 SoyStories のはじまり";

const VARIANT_COPY = {
  dessert: {
    eyebrow: EYEBROW,
    headingLines: ["「全部食べれるなんて夢みたい！」", "その一言が、私たちの原点。"],
    subHeading: "お店のデザートに加える、アイスの一品。",
    closingLine:
      "食に制限がある方も、ご家族やご友人も。同じ一皿を囲めるデザートとしてお使いください。",
  },
  cafe: {
    eyebrow: EYEBROW,
    headingLines: ["「全部食べれるなんて夢みたい！」", "小さなお店でいただいた一言。"],
    subHeading: "お菓子やドリンクに添える、アイスの一品。",
    closingLine:
      "ドーナツや焼き菓子、パフェにもよく合います。同じテーブルで「おいしいね」と言い合える一皿にお使いください。",
  },
  inbound: {
    eyebrow: EYEBROW,
    headingLines: ["「同じテーブルで、みんなと同じスイーツを」", "小さなお店を始めた理由。"],
    subHeading: "海外からのお客様をもてなす、アイスの一品。",
    closingLine:
      "海外からの旅行者も、ご一緒のご家族やご友人も。同じテーブルで、同じ甘味を楽しめます。",
  },
  hotel: {
    eyebrow: EYEBROW,
    headingLines: ["「同じテーブルで、みんなと同じデザートを」", "小さなお店を始めた理由。"],
    subHeading: "お宿の料理に合わせる、アイスの一品。",
    closingLine:
      "ご宿泊のお食事にも、ご婚礼の席にも。おひとりだけ別メニューにせず、皆様に同じデザートをお出しできます。",
  },
  oem: {
    eyebrow: EYEBROW,
    headingLines: ["専用工房をつくり、", "小ロットのOEMをお引き受けする理由。"],
    subHeading: "お店で磨いた製法を、貴店だけの味に。",
    closingLine:
      "農家様が育てた果物や、お店こだわりの茶葉。素材の風味を生かし、同じテーブルで楽しめるアイスをお作りします。",
  },
} as const;

export default function WholesaleOriginStorySection({
  variant = "cafe",
  fontTone = "serif",
  episodeOnly = false,
}: WholesaleOriginStorySectionProps) {
  const copy = VARIANT_COPY[variant];
  const headingFont = fontTone === "sans" ? "font-sans" : "font-serif";

  return (
    <section
      id="story"
      className="scroll-mt-16 border-t border-stone-200/70 bg-[#fdfbf7] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        {/* ── 1. お店の紹介と専用工房設立の背景 ── */}
        {episodeOnly ? null : (
          <>
            <div>
              <p className="text-brand mb-2.5 inline-flex items-center gap-2 font-sans text-xs font-bold tracking-wider">
                <span className="bg-brand inline-block h-px w-5" aria-hidden="true" />
                {copy.eyebrow}
              </p>
              <h2
                className={`text-ink ${headingFont} text-2xl leading-snug font-bold sm:text-3xl md:text-4xl`}
              >
                {copy.headingLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>

              <div className="mt-10 grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
                <div className="space-y-3 md:col-span-5">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-stone-200/80 bg-stone-100 shadow-xs">
                    <Image
                      src="/images/store_actual.png"
                      alt="福岡市のスイーツ店 SoyStories"
                      fill
                      sizes="(max-width: 768px) 100vw, 420px"
                      className="object-cover"
                    />
                    <span className="absolute bottom-2.5 left-2.5 rounded-lg bg-black/65 px-2.5 py-1 font-sans text-[11px] font-bold text-white backdrop-blur-xs">
                      福岡市のスイーツ店「SoyStories」
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-stone-200/80 bg-stone-100">
                      <Image
                        src="/images/craft_moment.jpg"
                        alt="SoyStories の店内"
                        fill
                        sizes="(max-width: 768px) 48vw, 200px"
                        className="object-cover object-[center_35%]"
                      />
                    </div>
                    <div className="flex flex-col justify-center rounded-xl border border-stone-200/80 bg-white px-3.5 py-2.5">
                      <p className={`text-brand ${headingFont} text-lg leading-tight font-bold`}>
                        Google {WHOLESALE_FACTS.googleRating}
                      </p>
                      <p className="text-ink-muted mt-0.5 font-sans text-[11px] leading-snug">
                        口コミ {WHOLESALE_FACTS.googleReviewCount} ／ HappyCow※{" "}
                        {WHOLESALE_FACTS.happyCowRating}
                      </p>
                    </div>
                  </div>
                  <p className="text-ink-muted font-sans text-[11px] leading-relaxed">
                    点数はアイス以外も含むお店全体の評価。※ヴィーガン対応のお店を探せる世界的な口コミサイト
                  </p>
                </div>

                <div className="space-y-4 md:col-span-7">
                  <h3
                    className={`text-ink ${headingFont} text-lg leading-relaxed font-bold sm:text-2xl`}
                  >
                    {copy.subHeading}
                  </h3>
                  <div className="text-ink-light space-y-3.5 font-sans text-sm leading-[1.9] sm:text-[15px]">
                    <p>
                      アレルギーのある方もヴィーガンの方も、気兼ねなく選べる場所をつくりたい。その想いで、福岡市に小さなスイーツ店SoyStories（ソイストーリーズ）を開きました。
                    </p>
                    <p>
                      乳・卵・小麦・白砂糖を使わないアイスは、ヴィーガンではないお客様からも
                      <strong className="text-ink">
                        「こっちのほうが美味しい！」「普通のアイスより好き！」
                      </strong>
                      と好評です。全国のお店へ届けるため、同じ市内に専用工房を立ち上げました。
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <hr className="my-14 border-stone-200/80 sm:my-18" />
          </>
        )}

        {/* ── 2. 子どもの写真エピソード（「はじめて子どもにアイスを食べさせることができた」） ── */}
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
          <div className="space-y-4 md:order-1 md:col-span-7">
            <p className="text-brand font-sans text-xs font-bold tracking-widest">
              お店で出会ったお客様
            </p>
            <h3 className={`text-ink ${headingFont} text-2xl leading-snug font-bold sm:text-3xl`}>
              「はじめて子どもにアイスを
              <br />
              食べさせることができた」
            </h3>
            <p className="text-brand font-sans text-base font-bold sm:text-lg">
              そう言って涙されたお母さんがいました。
            </p>
            <div className="text-ink-light space-y-3.5 font-sans text-sm leading-[1.9] sm:text-[15px]">
              <p>
                乳・卵・小麦のアレルギーがあるお子さんとご家族にとって、みんなと同じものを食べられるのは、とても大きなことです。
              </p>
              <p>{copy.closingLine}</p>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-stone-200/80 shadow-sm sm:aspect-square md:order-2 md:col-span-5">
            <Image
              src="/images/child_first_icecream.jpg"
              alt="アイスを食べる子どもの様子"
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover object-[center_45%]"
            />
            {episodeOnly ? (
              <span className="absolute bottom-2.5 left-2.5 rounded-lg bg-black/65 px-2.5 py-1 font-sans text-[11px] font-bold text-white">
                アイスを食べるお子さんとご家族
              </span>
            ) : null}
          </div>
        </div>

        {/* ── 3. 代表メッセージ ── */}
        <div className="mt-12 flex flex-col items-center gap-6 rounded-3xl border border-stone-200/80 bg-white p-6 shadow-2xs sm:flex-row sm:p-8">
          <div className="ring-brand/20 relative h-20 w-20 shrink-0 overflow-hidden rounded-full ring-2 sm:h-24 sm:w-24">
            <Image
              src="/images/owner_story.jpg"
              alt="株式会社ヒトコト 代表 小南 優作"
              fill
              sizes="96px"
              className="object-cover object-[center_15%]"
            />
          </div>
          <blockquote className="text-center sm:text-left">
            <p className={`text-ink ${headingFont} text-sm leading-relaxed font-bold sm:text-base`}>
              「食に制限がある方もない方も、同じデザートを笑顔で囲む。お店で見てきたその光景を、全国のお店と一緒に広げていきたいと思っています。まずはご試食サンプルで、貴店のお料理やお菓子との相性をお確かめください。」
            </p>
            <footer className="text-ink-muted mt-2 font-sans text-xs font-medium">
              株式会社ヒトコト（スイーツ店 SoyStories） 代表　小南 優作
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
