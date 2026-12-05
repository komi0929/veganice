import Link from "next/link";

export type OemBannerContext = "general" | "dessert" | "hotel" | "cafe";

interface OemCrossLinkBannerProps {
  context?: OemBannerContext;
}

const COPY_BY_CONTEXT: Record<
  OemBannerContext,
  { eyebrow: string; heading: string; description: string }
> = {
  general: {
    eyebrow: "オリジナルカップ・専用レシピ開発（OEM）のご案内",
    heading: "60個・6Lバルク（2L×3本）からつくれる、オリジナルのヴィーガンアイス",
    description:
      "定番11フレーバーに天面シールをご支給いただく「外側だけオリジナル（開発費0円・60個〜）」と、ご指定の食材から開発する「専用レシピ開発（開発費30,000円・60個／6L〜）」の2プランをご用意しています。",
  },
  dessert: {
    eyebrow: "オリジナルカップ・専用レシピ開発（OEM）のご案内",
    heading: "ご指定の食材やオリジナルカップでつくる「小ロットOEM（60個・6L〜）」",
    description:
      "天面シールのご支給でつくるオリジナルカップ（開発費0円・60個〜）や、ご指定の果物・お茶などを使った専用レシピ開発（開発費30,000円・カップ60個／2Lバルク6L〜）を承っております。",
  },
  hotel: {
    eyebrow: "お宿オリジナルカップ・地元素材レシピ開発（OEM）",
    heading: "客室・売店用のオリジナルカップや、地域の特産食材を使った専用開発も60個・6Lから",
    description:
      "天面シールのご支給でお宿仕様にする100mlカップ製造（開発費0円・60個〜）と、地域の果物やお茶をご提供いただいて開発する専用レシピ（開発費30,000円・カップ60個／2Lバルク6L〜）をご用意しています。",
  },
  cafe: {
    eyebrow: "オリジナルカップ・自家焙煎珈琲や茶葉でのレシピ開発（OEM）",
    heading: "天面シールご支給のオリジナルカップ（60個〜）や、自慢の茶葉・珈琲での専用開発にも対応",
    description:
      "定番11フレーバーに天面シールをご支給いただくプラン（開発費0円・60個〜）と、ご指定の茶葉・焙煎珈琲・果物から開発するプラン（開発費30,000円・カップ60個／2Lバルク6L〜）からお選びいただけます。",
  },
};

const SRC_BY_CONTEXT: Record<OemBannerContext, string> = {
  general: "home_banner",
  dessert: "dessert_banner",
  hotel: "hotel_banner",
  cafe: "cafe_banner",
};

/**
 * 既存の業務用卸LP（/ , /dessert , /hotel , /cafe）の最下部に配置するOEM要点ページ（/oem/plan）への導線
 * メインの試食サンプル申込フォームより下に配置することで、通常卸のCVを妨げずにOEMニーズを拾い上げる
 */
export default function OemCrossLinkBanner({ context = "general" }: OemCrossLinkBannerProps) {
  const copy = COPY_BY_CONTEXT[context];
  const src = SRC_BY_CONTEXT[context];

  return (
    <section className="border-t border-gray-200 bg-[#f7f3ec] py-12 sm:py-14">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-white p-6 shadow-2xs sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-2xl">
            <p className="text-brand text-xs font-bold">{copy.eyebrow}</p>
            <h2 className="text-ink mt-1.5 text-lg leading-snug font-bold sm:text-xl">
              {copy.heading}
            </h2>
            <p className="text-ink-light mt-2 text-xs leading-relaxed sm:text-sm">
              {copy.description}
            </p>
          </div>
          <Link
            href={`/oem?src=${src}`}
            className="bg-brand hover:bg-brand-dark inline-flex min-h-12 shrink-0 items-center justify-center rounded-full px-6 py-3 text-sm font-bold whitespace-nowrap text-white transition-colors"
          >
            OEMの料金・プランを見る →
          </Link>
        </div>
      </div>
    </section>
  );
}
