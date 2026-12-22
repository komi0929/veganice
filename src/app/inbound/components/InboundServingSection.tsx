import Image from "next/image";
import Link from "next/link";

const usageCards = [
  {
    title: "食後やドリンクにもう1品（単価アップ）",
    price: "約50ml＝原価 約100円（税別・1Lで約20皿）",
    caption: "お茶や珈琲だけで帰っていた海外客にも、抹茶やバニラの一皿を追加注文してもらえます。",
    image: "/images/serving/serving_affogato.jpg",
    imagePosition: "object-center",
    linkLabel: null,
    linkHref: null,
  },
  {
    title: "フロート・パフェ変更で来店を逃さない",
    price: "約80ml＝原価 約167円（税別・1Lで約12皿）",
    caption:
      "「ヴィーガンアイスに変更できます」の一言で、1人だけ我慢していたグループ客の来店を逃しません。",
    image: "/images/serving/serving_float.jpg",
    imagePosition: "object-[center_32%]",
    linkLabel: null,
    linkHref: null,
  },
  {
    title: "レジ横・食べ歩きは100mlカップで即提供",
    price: "1個 300円（税別・60個〜／参考売価 600円）",
    caption:
      "盛り付けの手間なくすぐお渡し可能。貴店オリジナルの天面シールを貼るカップ（開発費0円・税別286円）も作れます。",
    image: "/images/cup_seal_houjicha_real.jpg",
    imagePosition: "object-center",
    linkLabel: "オリジナル天面シールのカップを見る →",
    linkHref: "/oem/plan?src=inbound_serving",
  },
] as const;

export default function InboundServingSection() {
  return (
    <section id="serving" className="scroll-mt-14 bg-[#f7f3ec] py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-brand mb-1.5 font-sans text-xs font-bold tracking-wider">
          導入メリットと出し方
        </p>
        <h2 className="text-ink font-serif text-2xl leading-snug font-bold sm:text-3xl">
          いつものメニューに足すだけで、客数と単価が伸びます。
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
                  className={`object-cover ${card.imagePosition}`}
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
