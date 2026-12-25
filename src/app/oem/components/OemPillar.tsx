import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "../../components/Footer";
import StructuredData from "../../components/StructuredData";
import OemDetailLinks from "./OemDetailLinks";
import OemHeader from "./OemHeader";

const site = "https://www.soystories.cafe";
const updated = "2026-11-30";

export const pillarCard = "scroll-mt-24 rounded-3xl bg-white p-5 shadow-2xs sm:p-8";
export const pillarHeading = "text-ink text-xl font-bold tracking-tight sm:text-2xl";

interface PillarVisual {
  src: string;
  alt: string;
  caption: string;
  showStickerDownloads?: boolean;
}

const PILLAR_VISUALS: Record<string, PillarVisual> = {
  "/oem/cost": {
    src: "/images/hero_white_cups_real.jpg",
    alt: "100mlホワイトカップの小ロットOEM実物（60個から製造可能）",
    caption:
      "100mlカップ60〜120個は、冷凍便の100サイズ1箱に収まる量。今お使いの冷凍庫にも置きやすい数です。",
  },
  "/oem/allergen-free": {
    src: "/images/soystories_icecream.1.jpg",
    alt: "卵・乳・小麦を持ち込まないSoyStories専用工房で製造する植物性クラフトアイス",
    caption:
      "卵・乳・小麦を持ち込まない専用工房製。お店は、グルテンフリー対応店の口コミサイトFind Me Gluten Freeで福岡2位（Top Pick）、Atlyの福岡グルテンフリーで1位です。",
  },
  "/oem/regional": {
    src: "/images/strawberry_harvest_ac.jpg",
    alt: "完熟いちごや茶葉など地域農産物を活かしたオリジナルクラフトアイス開発",
    caption:
      "果実なら、試作は約400〜800g、量産60個でも約1.8〜3.2kgが目安。少ない原料からつくれます。",
  },
  "/oem/hotel-ryokan": {
    src: "/images/serving/serving_monaka.jpg",
    alt: "和の器に盛り付けた抹茶・ほうじ茶クラフトアイス提供例",
    caption:
      "乳脂肪ゼロで、食後の後味は軽やか。会席の水菓子や部屋出し、売店用のオリジナルカップにもお使いください。",
  },
  "/oem/cafe-bakery": {
    src: "/images/serving/serving_affogato.jpg",
    alt: "エスプレッソや焼き菓子を引き立てる植物性クラフトアイス提供例",
    caption: "自家製のワッフルやドーナツ、深煎りコーヒーの香りを邪魔しない味です。",
  },
  "/oem/gift-ec": {
    src: "/images/oem_lid_your_design.jpg",
    alt: "フタにオリジナルの天面シールを貼った100mlカップの見本",
    caption: "天面シールはお店でご用意ください。側面の食品表示ラベルは、当社で作って貼ります。",
  },
  "/oem/quality": {
    src: "/images/cup_seal_houjicha_real.jpg",
    alt: "100mlカップのフタに貼る直径72mmの丸い天面シールの実物",
    caption: "天面シールは直径72mmの円形です。側面の食品表示ラベルは、当社で作って貼ります。",
  },
  "/oem/compare": {
    src: "/images/gelato_spoon_moment.jpg",
    alt: "国産米粉を使った独自製法による、氷っぽさのないなめらかな口どけ",
    caption:
      "国産米粉を使った独自製法のなめらかさと、甘酒や白みそ（味による）のコク。業務用冷凍庫から出し入れしても、なめらかさが続きます。",
  },
};

const DEFAULT_VISUAL: PillarVisual = {
  src: "/images/gelato_circle_lineup.jpg",
  alt: "福岡市のスイーツ店SoyStoriesがつくる植物性クラフトアイス一覧",
  caption:
    "福岡市のお店全体（アイス以外のメニューも含む）の評価：Google ★4.7（270件以上）・HappyCow ★5.0",
};

interface PillarInfo {
  path: string;
  label: string;
  title: string;
  description: string;
}

export function pillarMetadata({ path, title, description }: PillarInfo): Metadata {
  const canonical = site + path;
  const visual = PILLAR_VISUALS[path] ?? DEFAULT_VISUAL;
  const ogImage = site + visual.src;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "SoyStories",
      type: "article",
      locale: "ja_JP",
      modifiedTime: updated,
      images: [{ url: ogImage, alt: visual.alt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  };
}

interface PillarProps {
  info: PillarInfo;
  sections: readonly (readonly [string, string])[];
  faq: readonly { question: string; answer: string }[];
  secondary: { href: string; label: string };
  ctaText: string;
  children: ReactNode;
}

export default function OemPillar({
  info,
  sections,
  faq,
  secondary,
  ctaText,
  children,
}: PillarProps) {
  const { path, label, title, description } = info;
  const headline = title.replace(/ \| SoyStories$/, "");
  const canonical = site + path;
  const visual = PILLAR_VISUALS[path] ?? DEFAULT_VISUAL;
  const ogImage = site + visual.src;

  const trail = [
    { name: "業務用卸トップ", path: "/" },
    { name: "小ロットOEM", path: "/oem" },
    { name: label, path },
  ];
  const organization = { "@id": site + "/#organization" };
  const graph = [
    {
      "@type": "Article",
      "@id": canonical + "#article",
      headline,
      description,
      mainEntityOfPage: canonical,
      inLanguage: "ja",
      author: organization,
      publisher: organization,
      dateModified: updated,
      image: ogImage,
    },
    {
      "@type": "FAQPage",
      "@id": canonical + "#faq",
      mainEntity: faq.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: trail.map(({ name, path }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name,
        item: site + path,
      })),
    },
  ];

  return (
    <>
      <StructuredData graph={graph} />
      <OemHeader isGuidePage />
      <main className="lp-friendly text-ink flex-1 bg-[#f7f3ec] pt-16">
        <article className="mx-auto max-w-5xl space-y-7 px-4 py-7 sm:px-6 sm:py-10">
          <nav aria-label="パンくずリスト" className="text-xs sm:text-sm">
            <ol className="flex flex-wrap gap-2">
              {trail.slice(0, -1).map(({ name, path }) => (
                <li key={path} className="flex items-center gap-2">
                  <Link href={path} className="text-brand underline underline-offset-4">
                    {name}
                  </Link>
                  <span aria-hidden="true">›</span>
                </li>
              ))}
              <li aria-current="page" className="text-gray-600">
                {label}
              </li>
            </ol>
          </nav>

          {/* ファーストビュー（実写＋専門店実績＋即アクション） */}
          <header className={pillarCard}>
            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-7">
                <p className="text-brand inline-block rounded-full bg-[#f4f7f1] px-3 py-1 text-xs font-bold">
                  福岡市のスイーツ店「SoyStories」が市内の自社アイス工房で製造
                </p>
                <h1 className="mt-3 text-xl leading-snug font-bold tracking-tight sm:text-3xl">
                  {headline}
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-gray-700 sm:text-[15px]">
                  {description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
                  <span className="rounded-lg border border-gray-200 bg-[#fcf9f4] px-2.5 py-1">
                    お店全体のGoogle評価 ★4.7（270件以上）
                  </span>
                  <span className="rounded-lg border border-gray-200 bg-[#fcf9f4] px-2.5 py-1">
                    HappyCow（ヴィーガン対応店の世界的な口コミサイト）★5.0
                  </span>
                  <span className="rounded-lg border border-gray-200 bg-[#fcf9f4] px-2.5 py-1">
                    乳・卵・小麦・白砂糖不使用
                  </span>
                </div>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <Link
                    href="/oem#contact-form"
                    className="bg-cta hover:bg-cta-hover rounded-full px-5 py-2.5 text-center text-sm font-bold text-white transition-colors"
                  >
                    小ロットOEMを無料相談する →
                  </Link>
                  <Link
                    href={secondary.href}
                    className="text-brand border-brand rounded-full border px-5 py-2.5 text-center text-sm font-bold hover:bg-[#f7f3ec]"
                  >
                    {secondary.label}
                  </Link>
                </div>
              </div>

              <div className="md:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-[#fcf9f4]">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={visual.src}
                      alt={visual.alt}
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover"
                    />
                  </div>
                  <p className="border-t border-gray-100 bg-white px-3.5 py-2.5 text-xs leading-relaxed text-gray-600">
                    {visual.caption}
                  </p>
                </div>
              </div>
            </div>

            <nav aria-label="ページ内目次" className="mt-5 border-t border-gray-100 pt-4">
              <ul className="flex flex-wrap items-center gap-2">
                <li className="text-xs font-bold text-gray-500">目次：</li>
                {[...sections, ["about-ice", "どんなアイス？"], ["faq", "よくある質問"]].map(
                  ([id, navLabel]) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        className="text-brand block rounded-full bg-[#f7f3ec] px-3.5 py-1.5 text-xs font-bold hover:underline"
                      >
                        {navLabel}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </nav>
          </header>

          {children}

          {/* どんなアイスなのか？（実写3枚で直感理解） */}
          <section id="about-ice" className={pillarCard}>
            <p className="text-brand text-xs font-bold tracking-wide">ABOUT SOYSTORIES ICE CREAM</p>
            <h2 className="text-ink mt-1 text-lg font-bold sm:text-xl">
              福岡のスイーツ店でお出ししている味がベース
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-[#fcf9f4]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/gelato_spoon_moment.jpg"
                    alt="国産米粉の独自製法によるなめらかな口どけ"
                    fill
                    sizes="(max-width: 640px) 100vw, 280px"
                    className="object-cover"
                  />
                </div>
                <div className="p-3.5">
                  <h3 className="text-sm font-bold">国産米粉と発酵素材のコク</h3>
                  <p className="mt-1 text-xs leading-relaxed text-gray-600">
                    氷っぽさのない、なめらかな口どけ。甘酒や白みそ（味による）のコクがありながら、乳脂肪ゼロで後味は軽やかです。
                  </p>
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-[#fcf9f4]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/oem_lid_your_design.jpg"
                    alt="フタにオリジナルの天面シールを貼った100mlカップの見本"
                    fill
                    sizes="(max-width: 640px) 100vw, 280px"
                    className="object-cover"
                  />
                </div>
                <div className="p-3.5">
                  <h3 className="text-sm font-bold">オリジナル天面シールのカップ</h3>
                  <p className="mt-1 text-xs leading-relaxed text-gray-600">
                    味は定番11種類から。フタには貴店オリジナルのシールを貼ります。開発費0円、60個からです。
                  </p>
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-[#fcf9f4]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/bulk_2l.jpg"
                    alt="店内皿盛り用の業務用2Lバルク容器"
                    fill
                    sizes="(max-width: 640px) 100vw, 280px"
                    className="object-cover"
                  />
                </div>
                <div className="p-3.5">
                  <h3 className="text-sm font-bold">店内用の2Lバルクも併用可能</h3>
                  <p className="mt-1 text-xs leading-relaxed text-gray-600">
                    定番の味のバルク卸は4Lから。オリジナル開発の味も、カップ（60個〜）と2Lバルク（6L〜）の両方に対応します。
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 折りたたみFAQ */}
          <section id="faq" className={pillarCard}>
            <h2 className={pillarHeading}>よくある質問（タップで開閉）</h2>
            <div className="mt-4 divide-y divide-gray-200">
              {faq.map(({ question, answer }) => (
                <details key={question} className="group py-3.5">
                  <summary className="text-brand flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold sm:text-base">
                    <span>{question}</span>
                    <span className="shrink-0 text-xs text-gray-400 transition-transform group-open:rotate-180">
                      ▼
                    </span>
                  </summary>
                  <p className="mt-2.5 text-sm leading-relaxed text-gray-700">{answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className={pillarCard}>
            <h2 className={pillarHeading}>小ロットOEMのご相談・6個無料サンプル</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-gray-700">{ctaText}</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/oem#contact-form"
                className="bg-cta hover:bg-cta-hover rounded-full px-6 py-3 text-center text-sm font-bold text-white transition-colors"
              >
                小ロットOEMを無料相談する →
              </Link>
              <Link
                href="/oem#simulator"
                className="bg-brand hover:bg-brand-dark rounded-full px-6 py-3 text-center text-sm font-bold text-white transition-colors"
              >
                販売シミュレーションを見る
              </Link>
              <Link
                href={secondary.href}
                className="text-brand border-brand rounded-full border px-6 py-3 text-center text-sm font-bold hover:bg-[#f7f3ec]"
              >
                {secondary.label}
              </Link>
            </div>
          </section>

          <OemDetailLinks currentPath={path} />
        </article>
      </main>
      <SiteFooter isOemGuide />
    </>
  );
}
