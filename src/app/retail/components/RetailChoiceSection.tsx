import Image from "next/image";

const choices = [
  {
    title: "完成品をそのまま販売",
    image: "/images/gelato_cup_tower.jpg",
    alt: "SoyStoriesのシールを貼った完成品のカップアイス",
    imageClass: "object-[72%_center]",
    caption: "SoyStoriesのシールのカップ",
    body: "SoyStoriesのシールを貼った、直売店と同じカップをお届けします。準備の手間がなく、届いたその日から店頭に並べられます。",
    price: "税別300円",
    lot: "合計60個から（1味5個単位）",
    href: "#price",
    link: "価格・最小ロットを見る",
  },
  {
    title: "お店のシールで、御社の商品として販売",
    image: "/images/retail_seal_trio.jpg",
    alt: "農園のもも、茶舗のほうじ茶、洋菓子店のショコラのシールを貼ったカップアイスのイメージ",
    imageClass: "object-center",
    caption: "シールのデザイン例（イメージ画像）",
    body: "フタのシールを、お店オリジナルのデザインに。印刷したシールをお送りいただければ、工房で1個ずつ貼ってお届けします。",
    price: "税別286円",
    lot: "1味60個から",
    href: "#original",
    link: "オリジナルシールの流れを見る",
  },
] as const;

export default function RetailChoiceSection() {
  return (
    <section id="choice" className="bg-bg-white scroll-mt-14 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h2 className="text-ink font-serif text-[23px] leading-snug font-bold sm:text-3xl">
          仕入れ方は2通り
        </h2>
        <p className="text-ink mt-3 max-w-3xl font-sans text-[15px] leading-[1.9]">
          直売店と同じ完成品をそのまま並べる方法と、フタのシールだけをお店のデザインに替える方法があります。中身のアイスはどちらも同じです。
        </p>
        <div className="mt-7 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-10">
          {choices.map((choice) => (
            <div key={choice.title}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-stone-100">
                <Image
                  src={choice.image}
                  alt={choice.alt}
                  fill
                  sizes="(max-width: 768px) 92vw, 540px"
                  className={`object-cover ${choice.imageClass}`}
                />
              </div>
              <p className="text-ink-light mt-2 font-sans text-xs">{choice.caption}</p>
              <h3 className="text-ink mt-4 font-serif text-xl leading-snug font-bold sm:text-2xl">
                {choice.title}
              </h3>
              <p className="text-ink mt-2.5 font-sans text-[15px] leading-[1.9]">{choice.body}</p>
              <p className="text-ink mt-3 font-sans text-[15px] leading-relaxed">
                <span className="text-brand mr-3 text-xl font-bold">1個 {choice.price}</span>
                <span className="inline-block">{choice.lot}</span>
              </p>
              <a
                href={choice.href}
                className="text-brand mt-3 inline-block font-sans text-sm font-bold underline underline-offset-4"
              >
                {choice.link}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
