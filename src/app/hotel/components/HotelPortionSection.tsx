import Image from "next/image";
import Link from "next/link";

const usageCards = [
  {
    title: "会席・コースのデザートに",
    price: "小鉢 約50ml＝約100円（税別・1Lで約20人分）",
    caption:
      "ヴィーガンのお客様だけ別の品に替えることなく、皆様に同じデザートをお出しいただけます。抹茶・ほうじ茶・ももなど、和の味もそろえています（写真はアフォガート風の盛り付け例）。",
    image: "/images/serving/serving_affogato.jpg",
    objectPosition: "object-center",
    linkLabel: null,
    linkHref: null,
  },
  {
    title: "お部屋出し・湯上がりに",
    price: "100mlカップ 300円（税別・60個〜）",
    caption:
      "盛り付けのいらない個食カップ。ルームサービスや湯上がり処でも、そのままお出しいただけます。",
    image: "/images/cup_seal_houjicha_real.jpg",
    objectPosition: "object-center",
    linkLabel: "100mlカップの詳細を見る",
    linkHref: "/wholesale",
  },
  {
    title: "売店に、お宿オリジナルのカップを",
    price: "オリジナル天面シールのカップ 286円（税別・1味60個〜）",
    caption:
      "お宿でご用意いただいたシールを弊社で貼り、お届けします。シールをご用意いただく分、通常のカップより割安です。地元の果物やお茶を使った味の開発もご相談ください。",
    image: "/images/gelato_cup_tower.jpg",
    objectPosition: "object-cover",
    linkLabel: "オリジナルカップ・味の開発を見る",
    linkHref: "/oem/plan?src=hotel_portion",
  },
] as const;

export default function HotelPortionSection() {
  return (
    <section id="portion" className="bg-bg-white scroll-mt-14 py-12 sm:py-16">
      <span id="banquet" className="-mt-16 block pt-16" aria-hidden="true" />
      <span id="usage" className="-mt-16 block pt-16" aria-hidden="true" />
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-brand mb-1.5 font-sans text-xs font-bold tracking-wider">
          お宿での使い方
        </p>
        <h2 className="text-ink font-serif text-2xl leading-snug font-bold sm:text-3xl">
          夕食のデザートから、お部屋出し、売店のお土産まで。
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {usageCards.map((card) => (
            <div
              key={card.title}
              className="flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-[#fafaf8]"
            >
              <div className="relative aspect-[16/10] w-full bg-stone-100">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className={`object-cover ${card.objectPosition}`}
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
