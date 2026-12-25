"use client";

import Image from "next/image";
import Link from "next/link";
import { PRICING_CONSTANTS as P, type OemCourseId } from "../data/oemSpecs";
import { dispatchOemIntent, type OemSelectableFormat } from "../lib/oemInteraction";

interface Plan {
  id: OemCourseId;
  format: OemSelectableFormat;
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  facts: ReadonlyArray<{ label: string; lines: ReadonlyArray<string>; note?: string }>;
}

const yen = (n: number) => n.toLocaleString("ja-JP");

const PLANS: ReadonlyArray<Plan> = [
  {
    id: "seal_only",
    format: "cup",
    number: "プラン①",
    title: "定番の味に、貴店デザインのシール",
    description:
      "味は定番の11種類から。フタに貼る丸いシール（天面シール）を貴店のデザインにした、100mlのカップアイスです。",
    image: "/images/oem_lid_your_design.jpg",
    alt: "フタに貴店デザインのシールを貼った100mlカップアイスの見本",
    facts: [
      { label: "開発費", lines: ["0円"] },
      {
        label: "価格",
        lines: [`カップ1個 税別${P.cupOemPriceExTax}円`],
        note: `税込 約${P.cupOemPriceTaxIncl}円`,
      },
      { label: "最小ロット", lines: [`1つの味につき${P.cupMinLot}個`] },
      { label: "ご用意いただくもの", lines: ["天面シール（デザインと印刷）"] },
    ],
  },
  {
    id: "custom_recipe",
    format: "both",
    number: "プラン②",
    title: "貴店の素材でつくる、オリジナルの味",
    description:
      "果物やお茶、コーヒーなど、貴店の素材に合わせてレシピから開発します。仕上がりは100mlカップと業務用2Lの2種類。",
    image: "/images/strawberry_harvest_ac.jpg",
    alt: "オリジナルの味の素材になる、かごに盛ったいちご",
    facts: [
      {
        label: "開発費",
        lines: ["税別30,000円"],
        note: "試作2回までの作業費と原材料費込み。試作品の送料と梱包費（税別200円）は別途かかります。",
      },
      {
        label: "価格",
        lines: [
          `カップ1個 税別${P.cupOemPriceExTax}円`,
          `業務用2L 税別${yen(P.bulk2LPriceExTax)}円`,
        ],
        note: `税込 約${P.cupOemPriceTaxIncl}円／${yen(P.bulk2LPriceTaxIncl)}円`,
      },
      {
        label: "最小ロット",
        lines: [`カップ${P.cupMinLot}個、または2L×${P.bulkOemMinTubs}本`],
      },
      {
        label: "ご用意いただくもの",
        lines: ["主役の素材（カップの場合は天面シールも）"],
      },
    ],
  },
];

export default function OemCoursesSection() {
  return (
    <section id="courses" className="scroll-mt-16 bg-[#f7f3ec] py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-ink font-serif text-2xl leading-snug font-bold tracking-[-0.02em] sm:text-3xl">
          選べる2つのプラン
        </h2>

        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7">
          {PLANS.map((plan) => (
            <article
              key={plan.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white"
            >
              <div className="relative aspect-[16/9] w-full bg-[#faf8f4]">
                <Image
                  src={plan.image}
                  alt={plan.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 480px"
                />
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-7">
                <p className="text-brand text-sm font-bold">{plan.number}</p>
                <h3 className="text-ink mt-1 font-serif text-[19px] leading-snug font-bold sm:text-2xl">
                  {plan.title}
                </h3>
                <p className="text-ink-light mt-2.5 text-sm leading-[1.8]">{plan.description}</p>

                <dl className="mt-4 divide-y divide-stone-100 border-y border-stone-100">
                  {plan.facts.map((fact) => (
                    <div key={fact.label} className="grid grid-cols-[4.75rem_1fr] gap-3 py-2.5">
                      <dt className="text-ink-light text-xs leading-6 font-bold">{fact.label}</dt>
                      <dd className="text-ink text-sm leading-6 font-bold tabular-nums">
                        {fact.lines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                        {fact.note && (
                          <span className="text-ink-light block text-xs leading-relaxed font-normal">
                            {fact.note}
                          </span>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-auto pt-5">
                  <button
                    type="button"
                    onClick={() =>
                      dispatchOemIntent({
                        target: "contact",
                        tab: "oem",
                        courseId: plan.id,
                        formatId: plan.format,
                      })
                    }
                    className="bg-brand hover:bg-brand-dark min-h-12 w-full cursor-pointer rounded-full px-6 py-3 text-sm font-bold text-white transition-colors"
                  >
                    {plan.number}で相談する
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="text-ink-light mt-5 text-sm leading-relaxed">
          SoyStoriesのアイスをそのまま仕入れたい方は、
          <Link href="/wholesale" className="text-brand font-bold underline underline-offset-4">
            定番アイスの卸
          </Link>
          をご覧ください。
        </p>
      </div>
    </section>
  );
}
