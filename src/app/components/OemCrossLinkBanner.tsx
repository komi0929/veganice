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
    eyebrow: "オリジナルアイスの製造（OEM）",
    heading: "貴店オリジナルのヴィーガンアイスを、60個から",
    description:
      "作り方は2通り。定番の味に貴店オリジナルの天面シールを貼るカップは開発費0円、貴店の素材でつくる味は開発費 税別30,000円です。",
  },
  dessert: {
    eyebrow: "オリジナルアイスの製造（OEM）",
    heading: "貴店オリジナルのデザートアイスを、60個から",
    description:
      "果物やお茶など、貴店の素材でつくる味は開発費 税別30,000円。定番の味に貴店オリジナルの天面シールを貼るカップなら、開発費0円です。",
  },
  hotel: {
    eyebrow: "オリジナルアイスの製造（OEM）",
    heading: "お宿オリジナルのアイスを、60個から",
    description:
      "客室や売店に置くカップアイスに。定番の味にお宿オリジナルの天面シールを貼るなら開発費0円、地元の果物やお茶でつくる味は開発費 税別30,000円です。",
  },
  cafe: {
    eyebrow: "オリジナルアイスの製造（OEM）",
    heading: "貴店の珈琲やお茶でつくるアイスを、60個から",
    description:
      "貴店の珈琲・お茶・果物でつくる味は、開発費 税別30,000円。定番の味に貴店オリジナルの天面シールを貼るカップなら、開発費0円です。",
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
