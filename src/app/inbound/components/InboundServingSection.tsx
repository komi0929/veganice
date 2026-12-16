import Image from "next/image";
import Link from "next/link";

const usageCards = [
  {
    title: "グループ全員で頼める「パフェ・フロートの変更用」に",
    price: "添え・小鉢 約50ml＝約100円（税別・1Lで約20皿分）",
    caption:
      "1人だけドリンクで我慢していた海外のお客様も、アイスを植物性に替えるだけで看板パフェやラテフロートを一緒に楽しめます。",
    image: "/images/serving/serving_float.jpg",
    linkLabel: null,
    linkHref: null,
  },
  {
    title: "「日本の味」と喜ばれる、最中・お団子・焼き菓子添え",
    price: "1スクープ 約80ml＝約167円（税別・1Lで約12皿分）",
    caption:
      "抹茶・ほうじ茶や甘酒白みそのUMAMIバニラ、国産ももなど。あんこや焼き菓子に添えるひと玉や単品として海外客に好評です。",
    image: "/images/serving/serving_waffle_cup.jpg",
    linkLabel: null,
    linkHref: null,
  },
  {
    title: "指差しで選んで持ち帰れる、食べ歩き100mlカップ",
    price: "100mlカップ 300円（税別・60個〜／参考売価 600円）",
    caption:
      "盛り付け不要で観光地の混雑時もすぐお渡し可能。フタの丸シール支給でお店のロゴ入りカップ（開発費0円・税別286円〜）も作れます。",
    image: "/images/cup_seal_houjicha_real.jpg",
    linkLabel: "ロゴ入りカップ・OEM詳細 →",
    linkHref: "/oem/plan?src=inbound_serving",
  },
] as const;

export default function InboundServingSection() {
  return (
    <section id="serving" className="scroll-mt-14 bg-[#f7f3ec] py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-brand mb-1.5 font-sans text-xs font-bold tracking-wider">
          店頭での喜ばれ方・3つの出し方
        </p>
        <h2 className="text-ink font-serif text-2xl leading-snug font-bold sm:text-3xl">
          「Vegan / Dairy-free はありますか？」と聞かれた日も、笑顔でお出しできます。
        </h2>
        <p className="text-ink-light mt-2.5 font-sans text-xs leading-relaxed sm:text-sm">
          海外のご家族やグループに1人ヴィーガンや乳製品を控える方がいても、今のメニューを変えず同じテーブルでおもてなしできます。
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {usageCards.map((card) => (
            <div
              key={card.title}
              className="flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white"
            >
              <div className="relative aspect-[16/10] w-full bg-stone-100">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <h3 className="text-ink font-serif text-base font-bold">{card.title}</h3>
                <p className="text-brand mt-1 font-sans text-xs font-bold">{card.price}</p>
                <p className="text-ink-light mt-2 font-sans text-xs leading-relaxed sm:text-[13px]">
                  {card.caption}
                </p>
                {card.linkHref && card.linkLabel ? (
                  <Link
                    href={card.linkHref}
                    className="text-brand mt-auto pt-3 font-sans text-xs font-bold underline underline-offset-4"
                  >
                    {card.linkLabel}
                  </Link>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
