"use client";

import { useState } from "react";
import Link from "next/link";
import { getFlavorSpec } from "@/app/data/flavorSpecs";
import FlavorSpecModal, { type SelectedFlavorTarget } from "@/app/components/FlavorSpecModal";
import { FlavorThumbnail } from "@/app/components/FlavorThumbnail";
import ShippingRatesDetails from "@/app/components/ShippingRatesDetails";

interface Flavor {
  name: string;
  note: string;
  image?: string;
  color?: string;
  badge?: string;
}

const flavorGroups: {
  title: string;
  note: string;
  gridColsClass: string;
  items: Flavor[];
}[] = [
  {
    title: "ミルク・カカオ・茶葉系（6種）",
    note: "食後のデザートや焼き菓子に",
    gridColsClass: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6",
    items: [
      {
        name: "UMAMIバニラ",
        note: "甘酒と白みそのコク",
        image: "/images/flavors/umami_vanilla.png",
        badge: "人気 1位",
      },
      {
        name: "抹茶",
        note: "ほろ苦さに甘酒のコク",
        image: "/images/flavors/matcha.png",
        badge: "人気 2位",
      },
      {
        name: "ショコラ",
        note: "生チョコのような食感",
        image: "/images/flavors/chocolate.png",
        badge: "人気 3位",
      },
      {
        name: "バニラココナッツ",
        note: "さっぱりした甘さ",
        image: "/images/flavors/vanilla_coconut.png",
      },
      {
        name: "ほうじ茶",
        note: "香ばしい香りと軽い後味",
        image: "/images/flavors/houjicha.png",
      },
      {
        name: "アールグレイ",
        note: "ベルガモットと紅茶の香り",
        image: "/images/flavors/earl_gray.png",
      },
    ],
  },
  {
    title: "フルーツ系（5種・豆乳不使用）",
    note: "食後やフロートに",
    gridColsClass: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5",
    items: [
      {
        name: "マンゴー",
        note: "濃厚でなめらかな甘み",
        image: "/images/flavors/mango.png",
      },
      {
        name: "ミックスベリー",
        note: "苺と木苺の甘酸っぱさ",
        image: "/images/flavors/berry_mix.png",
      },
      { name: "もも", note: "国産白桃のやさしい香り", image: "/images/flavors/peach.png" },
      {
        name: "りんご",
        note: "みずみずしい国産果汁",
        image: "/images/flavors/apple.png",
      },
      {
        name: "ドラゴンフルーツ",
        note: "パインとココナッツ入り",
        image: "/images/flavors/dragon_fruit.png",
      },
    ],
  },
];

const specs = [
  {
    label: "杯数の目安",
    value: "1Lで約20杯（ディッシャー#18・50ml）／約12杯（#12・80ml、1杯約167円）",
  },
  { label: "不使用", value: "乳・卵・小麦・白砂糖（全11種）" },
  {
    label: "アレルゲン",
    value:
      "卵・乳・小麦を持ち込まない専用工房製（持ち込みはナッツ類のみ）。味により大豆・アーモンド・もも・りんごを含む",
  },
  {
    label: "送料",
    value:
      "福岡から冷凍便（税込）。サンプル着払い60サイズ ¥1,215〜2,615／ご注文80サイズ ¥1,771〜3,168・100サイズ ¥2,189〜3,586",
  },
  { label: "支払い", value: "月末締め・翌月末払い（請求書）" },
];

export default function DessertProductsSection() {
  const [selectedFlavor, setSelectedFlavor] = useState<SelectedFlavorTarget | null>(null);

  return (
    <section id="products" className="scroll-mt-16 bg-[#f7f3ec] py-12 sm:py-18">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-brand mb-2 inline-flex items-center gap-2 text-xs font-bold tracking-wide">
              <span className="bg-brand inline-block h-px w-5" aria-hidden="true" />
              味とお取引条件
            </p>
            <h2 className="text-ink text-2xl leading-snug font-bold tracking-tight sm:text-3xl">
              全11種が同じ価格。1L×4本から、味は自由
            </h2>
          </div>
          <p className="text-ink-muted text-xs">※カードを押すと全原材料・栄養成分を表示</p>
        </div>

        <div className="mt-6 space-y-6">
          {flavorGroups.map((group) => (
            <div key={group.title} className="rounded-3xl bg-white p-4 shadow-2xs sm:p-6">
              <p className="text-ink border-b border-gray-100 pb-3 text-sm font-bold sm:text-base">
                {group.title}
                <span className="text-ink-muted mt-0.5 block text-xs font-normal sm:mt-0 sm:ml-2 sm:inline">
                  {group.note}
                </span>
              </p>
              <ul className={`mt-4 grid gap-2.5 sm:gap-3.5 ${group.gridColsClass}`}>
                {group.items.map((flavor) => {
                  const spec = getFlavorSpec(flavor.name);
                  return (
                    <li key={flavor.name} className="flex">
                      <button
                        type="button"
                        onClick={() => {
                          if (spec) {
                            setSelectedFlavor({
                              name: flavor.name,
                              image: flavor.image,
                              color: flavor.color,
                              spec,
                            });
                          }
                        }}
                        className="group hover:border-brand/40 flex h-full w-full cursor-pointer flex-col items-center rounded-2xl border border-gray-100 bg-[#fafaf8] p-3 text-center transition-all hover:bg-white hover:shadow-2xs"
                      >
                        <div className="relative mx-auto aspect-square w-20 rounded-xl bg-[#f4f0e8] p-1.5 transition-transform duration-200 group-hover:scale-105 sm:w-22">
                          <FlavorThumbnail
                            name={flavor.name}
                            image={flavor.image}
                            color={flavor.color}
                            sizes="(max-width: 640px) 96px, 112px"
                          />
                        </div>
                        {flavor.badge ? (
                          <span className="bg-brand mt-1.5 inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold text-white">
                            {flavor.badge}
                          </span>
                        ) : null}
                        <p
                          className={`text-ink text-xs leading-snug font-bold ${
                            flavor.badge ? "mt-1" : "mt-2"
                          }`}
                        >
                          {flavor.name}
                        </p>
                        <p className="text-ink-muted mt-0.5 mb-2 text-[11px] leading-snug">
                          {flavor.note}
                        </p>
                        <span className="text-brand border-brand/25 bg-brand/5 group-hover:bg-brand group-hover:border-brand mt-auto inline-flex items-center justify-center rounded-full border px-2 py-0.5 text-[10px] font-bold whitespace-nowrap transition-colors group-hover:text-white">
                          原材料・栄養
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* 価格＆カップ・OEM早見ボックス */}
        <div className="mt-6 rounded-2xl bg-white p-4 shadow-2xs sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-ink text-sm font-bold sm:text-base">
                業務用の角型容器：1L ¥2,000／2L ¥4,000（税別・最小4L〜）
              </p>
              <p className="text-ink-light mt-0.5 text-xs">1杯50mlで約100円（税別）</p>
            </div>
            <div className="border-t border-gray-100 pt-2.5 text-xs sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
              <p className="text-ink font-bold">持ち帰り用100mlカップ ¥300（税別・60個〜）</p>
              <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                <Link
                  href="/wholesale"
                  className="text-brand font-bold underline underline-offset-4"
                >
                  カップ・業務用の一覧 →
                </Link>
                <Link
                  href="/oem/plan?src=dessert_products"
                  className="text-brand font-bold underline underline-offset-4"
                >
                  オリジナル天面シールのカップ →
                </Link>
              </div>
            </div>
          </div>

          <details className="group mt-3 border-t border-gray-100 pt-3">
            <summary className="text-ink flex cursor-pointer list-none items-center justify-between text-xs font-bold [&::-webkit-details-marker]:hidden">
              取引条件・アレルゲン
              <span
                className="text-brand transition-transform duration-200 group-open:rotate-180"
                aria-hidden="true"
              >
                ▾
              </span>
            </summary>
            <dl className="mt-2 divide-y divide-gray-100">
              {specs.map((spec) => (
                <div key={spec.label} className="grid grid-cols-[5.5rem_1fr] gap-3 py-2 text-xs">
                  <dt className="text-brand font-bold">{spec.label}</dt>
                  <dd className="text-ink-light leading-relaxed">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </details>

          <ShippingRatesDetails className="mt-3" />
        </div>
      </div>

      <FlavorSpecModal target={selectedFlavor} onClose={() => setSelectedFlavor(null)} />
    </section>
  );
}
