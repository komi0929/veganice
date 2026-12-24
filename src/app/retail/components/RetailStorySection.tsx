import Image from "next/image";

const menu = [
  { label: "米粉ワッフルと豆乳ソフト", image: "/images/retail_store_waffle.jpg" },
  { label: "米粉のドーナツ", image: "/images/retail_store_donuts.jpg" },
  { label: "米粉のどら焼き", image: "/images/retail_store_dorayaki.jpg" },
] as const;

const customers = [
  {
    title: "アレルギーのあるお子さんのご家族",
    body: "乳・卵・小麦を使わないアイスは、なかなか見つからないもの。お子さんへのお土産に買って帰られる方もいらっしゃいます。",
  },
  {
    title: "海外から来られた方",
    body: "肉や魚のほか、乳製品や卵もとらないヴィーガンの方が、旅先で食べられるスイーツを探して来店されます。",
  },
  {
    title: "ふだんは普通のアイスを食べる方",
    body: "ヴィーガンではないお客様からも、味で選んでいただいています。下の口コミもぜひご覧ください。",
  },
] as const;

export default function RetailStorySection() {
  return (
    <>
      <section id="story" className="scroll-mt-14 bg-[#f7f3ec] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="text-ink font-serif text-[23px] leading-normal font-bold sm:text-3xl sm:leading-normal">
            福岡の小さなスイーツ店から
            <span className="inline-block">生まれたアイスです</span>
          </h2>
          <p className="text-ink mt-3.5 max-w-3xl font-sans text-[15px] leading-[1.95] sm:text-base sm:leading-[1.95]">
            お店があるのは、福岡市の中心部。米粉のワッフルやドーナツ、豆乳ソフトなど、乳・卵・小麦を使わないお菓子をそろえています。
          </p>
          <div className="mt-7 grid grid-cols-3 gap-2.5 md:grid-cols-12 md:gap-4">
            <div className="relative col-span-3 aspect-[3/2] overflow-hidden rounded-xl bg-stone-100 md:col-span-6 md:row-span-1 md:aspect-auto">
              <Image
                src="/images/retail_store_counter.jpg"
                alt="福岡市にあるスイーツ店 SoyStories の店内"
                fill
                sizes="(max-width: 768px) 92vw, 560px"
                className="object-cover"
              />
            </div>
            {menu.map((item) => (
              <figure key={item.label} className="md:col-span-2">
                <div className="relative aspect-square overflow-hidden rounded-lg bg-stone-100 md:aspect-[3/5]">
                  <Image
                    src={item.image}
                    alt={item.label}
                    fill
                    sizes="(max-width: 768px) 30vw, 180px"
                    className="object-cover object-[60%_center]"
                  />
                </div>
                <figcaption className="text-ink-light mt-1.5 font-sans text-xs leading-snug">
                  {item.label}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 gap-7 md:mt-20 md:grid-cols-12 md:items-center md:gap-12">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-stone-100 md:order-last md:col-span-5">
              <Image
                src="/images/child_first_icecream.jpg"
                alt="アイスを食べるお子さんとご家族"
                fill
                sizes="(max-width: 768px) 92vw, 460px"
                className="object-cover object-[center_45%]"
              />
            </div>
            <div className="md:col-span-7">
              <h3 className="text-ink font-serif text-xl leading-normal font-bold sm:text-2xl sm:leading-normal">
                「はじめて子どもにアイスを
                <span className="inline-block">食べさせることができた」</span>
              </h3>
              <div className="text-ink mt-4 space-y-4 font-sans text-[15px] leading-[1.95] sm:text-base sm:leading-[1.95]">
                <p>
                  食物アレルギーのあるお子さんを育てるお母さんが、そう言って涙を流されたことがありました。
                </p>
                <p>
                  SoyStoriesは、もともと別の会社のお店でした。閉店の話が出ていたところを、アレルギーのある子どもたちにとってなくてはならない店だと聞き、2023年5月に私たち株式会社ヒトコトが引き継ぎました。
                </p>
                <p>
                  そして2026年、同じ福岡市内にアイス専門の自社工房を構えました。ここで作ったアイスは、お店で直売するほか、全国の飲食店にもお届けしています。
                </p>
              </div>
              <div className="mt-6 flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full">
                  <Image
                    src="/images/owner_story.jpg"
                    alt="株式会社ヒトコト 代表 小南 優作"
                    fill
                    sizes="64px"
                    className="object-cover object-[center_15%]"
                  />
                </div>
                <p className="text-ink-light font-sans text-sm leading-relaxed">
                  SoyStories 運営　株式会社ヒトコト
                  <span className="block">代表　小南 優作</span>
                </p>
              </div>
            </div>
          </div>
          <p className="text-ink-light mt-8 border-t border-stone-300 pt-4 font-sans text-sm leading-[1.85]">
            工房には乳・卵・小麦を持ち込みません。ナッツは使用しているため、ナッツアレルギーの方への販売は「よくある質問」をご確認ください。
          </p>
        </div>
      </section>

      <section id="store" className="bg-bg-white scroll-mt-14 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="text-ink font-serif text-[23px] leading-snug font-bold sm:text-3xl">
            食事に制限のある方も、
            <span className="inline-block">ない方も楽しめます</span>
          </h2>
          <p className="text-ink mt-3.5 max-w-3xl font-sans text-[15px] leading-[1.95]">
            これまでアイスを選べなかったお客様にも、いつものお客様にも。1つの商品で、どちらにもおすすめいただけます。直売店では、こんな方に選ばれています。
          </p>
          <dl className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {customers.map((customer) => (
              <div key={customer.title} className="border-t border-stone-300 pt-4">
                <dt className="text-ink font-sans text-base font-bold">{customer.title}</dt>
                <dd className="text-ink mt-1.5 font-sans text-[15px] leading-[1.9]">
                  {customer.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
