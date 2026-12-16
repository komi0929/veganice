import Image from "next/image";
import Link from "next/link";

const usageCards = [
  {
    title: "パフェ・フロートの変更用に",
    price: "約50ml＝約100円（税別・1Lで約20皿分）",
    caption:
      "アイスを替えるだけで、1人だけ我慢していた海外のお客様もみんなと同じパフェやフロートを楽しめます。",
    image: "/images/serving/serving_float.jpg",
    linkLabel: null,
    linkHref: null,
  },
  {
    title: "最中・お団子・焼き菓子添えに",
    price: "約80ml＝約167円（税別・1Lで約12皿分）",
    caption:
      "抹茶・ほうじ茶・甘酒バニラ・国産ももなど、「日本ならではの味」として海外のお客様に好評です。",
    image: "/images/serving/serving_waffle_cup.jpg",
    linkLabel: null,
    linkHref: null,
  },
  {
    title: "食べ歩き・持ち帰りの100mlカップ",
    price: "1個 300円（税別・60個〜／参考売価 600円）",
    caption:
      "盛り付け不要ですぐお渡し可能。シール支給でお店のロゴ入りカップ（開発費0円・税別286円〜）も作れます。",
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
          お店での出し方
        </p>
        <h2 className="text-ink font-serif text-2xl leading-snug font-bold sm:text-3xl">
          「Vegan はありますか？」に、その場で応えられる3つの形。
        </h2>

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
