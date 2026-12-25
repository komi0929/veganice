import Image from "next/image";
import Link from "next/link";

const usageCards = [
  {
    title: "お茶や珈琲に、もう一品",
    price: "約50ml＝原価 約100円（税別・1Lで約20皿）",
    caption:
      "お飲み物だけのご注文にも、抹茶やバニラの一皿をおすすめできます（写真はアフォガート風の盛り付け例）。",
    image: "/images/serving/serving_affogato.jpg",
    imagePosition: "object-center",
    linkLabel: null,
    linkHref: null,
  },
  {
    title: "パフェやフロートのアイスを変更",
    price: "約80ml＝原価 約167円（税別・1Lで約12皿）",
    caption:
      "メニューに「ヴィーガンアイスに変更できます」と一言添えてください。グループにヴィーガンの方が1人いても、ご案内しやすくなります。",
    image: "/images/serving/serving_float.jpg",
    imagePosition: "object-[center_32%]",
    linkLabel: null,
    linkHref: null,
  },
  {
    title: "持ち帰りや食べ歩きに、100mlカップ",
    price: "1個 300円（税別・60個〜／参考売価 600円）",
    caption:
      "盛り付けなしで、そのままお渡しできるカップ。お店でご用意いただいたシールを弊社で貼れば、オリジナル商品として販売できます（1味60個から）。シールをお持ちいただく分、1個 税別286円と割安です。",
    image: "/images/cup_seal_houjicha_real.jpg",
    imagePosition: "object-center",
    linkLabel: "オリジナル天面シールのカップを見る",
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
          いつものメニューに、
          <span className="inline-block">もう一品。</span>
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
