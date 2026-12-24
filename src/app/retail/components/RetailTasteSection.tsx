import Image from "next/image";

const points = [
  {
    title: "氷っぽさのない、なめらかな口どけ",
    body: "植物性のアイスは、どうしてもシャリシャリしがち。国産の米粉を使った独自の製法で、なめらかな口どけに仕上げました。",
    image: "/images/gelato_spoon_moment.jpg",
    alt: "スプーンですくった、なめらかなアイス",
    quote:
      "豆乳アイス特有のしゃりしゃり感がなく、びっくりしました。普通のアイスと変わらない満足感がありました。",
    who: "試食されたドーナツ店の方",
  },
  {
    title: "甘酒と白みそで引き出したコク",
    body: "牛乳なしでは物足りなくなりやすい、バニラや抹茶。豆乳をベースに、甘酒と白みそを合わせて深みを出しました。いちばん人気の「UMAMIバニラ」も、この作り方です。",
    image: "/images/koji_amazake_ac.jpg",
    alt: "コクを出すために使う甘酒と米",
    quote: "UMAMIバニラの濃厚な美味しさに驚きました。抹茶もマンゴーも香り良かったです。",
    who: "試食されたヴィーガンスイーツ店の方",
  },
  {
    title: "濃厚なのに、後味はすっきり",
    body: "乳脂肪を含まないので、食べ終わりは軽やか。甘みには、白砂糖ではなく、きび糖や甜菜糖などを使っています。",
    image: "/images/hero_white_cups_real.jpg",
    alt: "ベリー、抹茶、ショコラなどのカップアイス",
    quote:
      "生地が柔らかく滑らかで、乳製品を使ってないとは思えません。とても美味しくいただきました。",
    who: "試食された古民家のお店の方（ご自身でもアイスを手作り）",
  },
] as const;

export default function RetailTasteSection() {
  return (
    <section id="taste" className="bg-bg-white scroll-mt-14 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h2 className="text-ink font-serif text-[23px] leading-snug font-bold sm:text-3xl">
          乳製品を使わなくても、
          <span className="inline-block">しっかり濃厚</span>
        </h2>
        <p className="text-ink mt-3.5 max-w-3xl font-sans text-[15px] leading-[1.95]">
          味や食感は、無料サンプルを食べていただいたお店の方からもご好評をいただいています。アンケートでは、29店中17店が「滑らかな口どけ」を良かった点に挙げてくださいました。
        </p>
        <div className="mt-8 grid grid-cols-1 gap-11 md:grid-cols-3 md:gap-8">
          {points.map((point) => (
            <div key={point.title}>
              <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-stone-100">
                <Image
                  src={point.image}
                  alt={point.alt}
                  fill
                  sizes="(max-width: 768px) 92vw, 350px"
                  className="object-cover object-[center_60%]"
                />
              </div>
              <h3 className="text-ink mt-4 font-serif text-lg leading-snug font-bold sm:text-xl">
                {point.title}
              </h3>
              <p className="text-ink mt-2 font-sans text-[15px] leading-[1.9]">{point.body}</p>
              <blockquote className="border-brand mt-4 border-t pt-3 font-sans">
                <p className="text-brand text-[15px] leading-[1.85] font-bold">「{point.quote}」</p>
                <footer className="text-ink-light mt-1.5 text-xs">{point.who}</footer>
              </blockquote>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
