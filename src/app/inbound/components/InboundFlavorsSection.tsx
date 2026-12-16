import Image from "next/image";
import WholesaleFlavorGrid, {
  type WholesaleFlavorGroup,
} from "@/app/components/wholesale/WholesaleFlavorGrid";
import ShippingRatesDetails from "@/app/components/ShippingRatesDetails";
import HotelMenuCardCopyButton from "@/app/hotel/components/HotelMenuCardCopyButton";

const inboundFlavorGroups: WholesaleFlavorGroup[] = [
  {
    title: "和甘味・お茶に合う5種",
    subtitle: "海外のお客様にも「日本の味」として喜ばれる和素材・国産果実",
    items: [
      {
        displayName: "UMAMIバニラ",
        image: "/images/flavors/umami_vanilla.png",
        note: "甘酒と白みそのコク",
        badge: "人気 1位",
      },
      {
        displayName: "抹茶",
        image: "/images/flavors/matcha.png",
        note: "抹茶のほろ苦さに甘酒のコク",
        badge: "人気 2位",
      },
      {
        displayName: "ほうじ茶",
        image: "/images/flavors/houjicha.png",
        note: "香ばしい茶葉の香りと軽い後味",
      },
      {
        displayName: "りんご",
        image: "/images/flavors/apple.png",
        note: "国産りんご果汁のみずみずしい甘み",
      },
      {
        displayName: "もも",
        image: "/images/flavors/peach.png",
        note: "国産もものやさしい香りと果汁感",
      },
    ],
  },
  {
    title: "焼き菓子添え・フロート・単品に（6種）",
    subtitle: "珈琲や紅茶、焼き菓子、パフェと相性の良い定番6種",
    items: [
      {
        displayName: "ショコラ",
        image: "/images/flavors/chocolate.png",
        note: "カカオが濃い生チョコのような食感",
        badge: "人気 3位",
      },
      {
        displayName: "バニラココナッツ",
        image: "/images/flavors/vanilla_coconut.png",
        note: "ココナッツが香るさっぱりした甘さ",
      },
      {
        displayName: "アールグレイ",
        image: "/images/flavors/earl_gray.png",
        note: "ベルガモットと紅茶の華やかな香り",
      },
      {
        displayName: "ミックスベリー",
        image: "/images/flavors/berry_mix.png",
        note: "苺と木苺の甘酸っぱい果実味",
      },
      {
        displayName: "マンゴー",
        image: "/images/flavors/mango.png",
        note: "完熟マンゴーの濃厚でなめらかな甘み",
      },
      {
        displayName: "ドラゴンフルーツ",
        image: "/images/flavors/dragon_fruit.png",
        note: "パインとココナッツを合わせた果実味",
      },
    ],
  },
];

const menuExamples = [
  {
    label: "単品アイス・植物性甘味として出す場合",
    ja: "植物性クラフトアイス（乳・卵・小麦・白砂糖不使用）",
    en: "Vegan Craft Ice Cream (Made without dairy, eggs, wheat, or refined white sugar)",
  },
  {
    label: "既存メニューの「選べるアイス変更」として出す場合",
    ja: "アイスは植物性（乳・卵・小麦不使用）に変更できます",
    en: "Vegan ice cream option available (dairy-, egg- & wheat-free). *Other ingredients may contain dairy or eggs.",
  },
];

const compactTerms = [
  {
    label: "卸価格・ロット",
    value: "1L ¥2,000・2L ¥4,000（税別・最小4L〜味自由）／ 100mlカップ ¥300（税別・60個〜）",
  },
  {
    label: "1皿あたり原価",
    value: "添え 約50ml＝約100円（1Lで約20皿分）／ 単品 約80ml＝約167円（1Lで約12皿分）",
  },
  {
    label: "送料・お支払い",
    value:
      "福岡発冷凍便（税込：試食着払い60サイズ ¥1,215〜2,615 ／ 本注文80サイズ ¥1,771〜3,168・100サイズ ¥2,189〜3,586）・翌月末請求書払い",
  },
  {
    label: "工房・原材料基準",
    value:
      "乳・卵・小麦を持ち込まない専用工房製（ナッツ類のみ取扱・ショコラにアーモンド使用）。五葷不使用。全11種ともバニラ香料にアルコールを含みます。",
  },
] as const;

export default function InboundFlavorsSection() {
  return (
    <section id="flavors" className="scroll-mt-14 bg-[#fafaf8] py-12 sm:py-18">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-brand mb-2 inline-flex items-center gap-2 font-sans text-xs font-bold tracking-wider">
              <span className="bg-brand inline-block h-px w-5" aria-hidden="true" />
              全11種の味・仕入れ条件
            </p>
            <h2 className="text-ink font-serif text-2xl leading-snug font-bold sm:text-3xl">
              和甘味にもカフェメニューにも合う全11種（同価格・4L〜）。
            </h2>
          </div>
          <p className="text-ink-muted font-sans text-xs">
            ※カードをタップで全原材料・栄養成分を表示
          </p>
        </div>

        <div className="mt-6">
          <WholesaleFlavorGrid groups={inboundFlavorGroups} />
        </div>

        <details
          id="menu-card"
          className="group mt-8 scroll-mt-16 rounded-2xl bg-white px-5 sm:px-6"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-5 [&::-webkit-details-marker]:hidden">
            <span>
              <span className="text-ink block font-serif text-base font-bold">
                メニュー用の日英表記見本・英語フレーバー一覧を見る
              </span>
              <span className="text-ink-muted mt-1 block text-xs">
                ワンタップでコピーしてメニュー表や卓上案内にお使いいただけます
              </span>
            </span>
            <span
              aria-hidden="true"
              className="text-brand transition-transform group-open:rotate-45"
            >
              ＋
            </span>
          </summary>
          <div className="grid gap-4 sm:grid-cols-2">
            {menuExamples.map(({ label, ja, en }) => (
              <div
                key={label}
                className="flex flex-col items-start gap-2 rounded-xl bg-[#fafaf8] p-4 text-sm"
              >
                <h3 className="text-brand text-xs font-bold">{label}</h3>
                <p>{ja}</p>
                <p lang="en" className="text-ink-light mb-auto">
                  {en}
                </p>
                <HotelMenuCardCopyButton copyText={[ja, en].join("\n")} />
              </div>
            ))}
          </div>
          <p className="text-ink-muted mt-4 text-xs leading-relaxed">
            ※一皿全体を「Vegan」と表記できるのは、あんこ・白玉・焼き菓子等の他具材も動物性不使用の時のみです。
          </p>
          <a
            href="/flavors"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand mt-3 inline-block pb-5 text-sm font-bold underline underline-offset-4"
          >
            英語の11種フレーバー・原材料案内ページ（/flavors）を見る ↗
          </a>
        </details>

        <div id="terms" className="mt-8 scroll-mt-16 rounded-3xl bg-[#f7f3ec] p-5 sm:p-6">
          <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-3 lg:col-span-4">
              <div className="overflow-hidden rounded-2xl bg-white p-2">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                  <Image
                    src="/images/bulk_1l.jpg"
                    alt="1L角型バルク容器"
                    fill
                    sizes="(max-width: 1024px) 45vw, 18vw"
                    className="object-cover"
                  />
                </div>
                <p className="text-ink mt-1.5 text-center font-sans text-[11px] font-bold">
                  1L 角型（約20杯分）
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl bg-white p-2">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                  <Image
                    src="/images/bulk_2l.jpg"
                    alt="2L角型バルク容器"
                    fill
                    sizes="(max-width: 1024px) 45vw, 18vw"
                    className="object-cover"
                  />
                </div>
                <p className="text-ink mt-1.5 text-center font-sans text-[11px] font-bold">
                  2L 角型（約40杯分）
                </p>
              </div>
            </div>

            <dl className="divide-y divide-stone-200/70 rounded-2xl bg-white px-4 py-1 sm:px-5 lg:col-span-8">
              {compactTerms.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-0.5 py-2.5 sm:grid-cols-[7.5rem_1fr] sm:gap-3"
                >
                  <dt className="text-brand font-sans text-xs font-bold">{row.label}</dt>
                  <dd className="text-ink font-sans text-xs leading-relaxed">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ShippingRatesDetails className="mt-4 bg-white" />
        </div>
      </div>
    </section>
  );
}
