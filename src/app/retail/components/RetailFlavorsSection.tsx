import WholesaleFlavorGrid, {
  type WholesaleFlavorGroup,
} from "@/app/components/wholesale/WholesaleFlavorGrid";

const retailFlavorGroups: WholesaleFlavorGroup[] = [
  {
    title: "バニラ・ショコラ・お茶（6種）",
    subtitle: "豆乳やアーモンドミルクで仕上げた、コクのある味わい",
    items: [
      {
        displayName: "UMAMIバニラ",
        image: "/images/flavors/umami_vanilla.png",
        note: "甘酒と白みそのコクが広がる",
        badge: "人気 1位",
      },
      {
        displayName: "抹茶",
        image: "/images/flavors/matcha.png",
        note: "ほろ苦く香り高い",
        badge: "人気 2位",
      },
      {
        displayName: "ショコラ",
        image: "/images/flavors/chocolate.png",
        note: "生チョコのような濃厚さ",
        badge: "人気 3位",
      },
      {
        displayName: "バニラココナッツ",
        image: "/images/flavors/vanilla_coconut.png",
        note: "ココナッツがふわっと香る",
      },
      {
        displayName: "ほうじ茶",
        image: "/images/flavors/houjicha.png",
        note: "焙煎の香ばしさ",
      },
      {
        displayName: "アールグレイ",
        image: "/images/flavors/earl_gray.png",
        note: "ベルガモットの華やかな香り",
      },
    ],
  },
  {
    title: "フルーツ（5種）",
    subtitle: "豆乳不使用の、フルーティーな味わい",
    items: [
      {
        displayName: "マンゴー",
        image: "/images/flavors/mango.png",
        note: "完熟マンゴーの濃い甘み",
      },
      {
        displayName: "ミックスベリー",
        image: "/images/flavors/berry_mix.png",
        note: "苺と木苺の甘酸っぱさ",
      },
      {
        displayName: "もも",
        image: "/images/flavors/peach.png",
        note: "国産白桃のやさしい甘み",
      },
      {
        displayName: "りんご",
        image: "/images/flavors/apple.png",
        note: "国産りんごのさわやかさ",
      },
      {
        displayName: "ドラゴンフルーツ",
        image: "/images/flavors/dragon_fruit.png",
        note: "パインとココナッツの南国風味",
      },
    ],
  },
];

export default function RetailFlavorsSection() {
  return (
    <section id="flavors" className="scroll-mt-14 bg-[#f7f3ec] py-12 sm:py-18">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-ink font-serif text-2xl leading-snug font-bold sm:text-3xl">
          選べる11種類の味
        </h2>
        <p className="text-ink-light mt-2.5 mb-6 font-sans text-sm leading-relaxed">
          それぞれの味をタップすると、原材料・アレルゲン・栄養成分をご覧いただけます。
        </p>
        <WholesaleFlavorGrid groups={retailFlavorGroups} />
      </div>
    </section>
  );
}
