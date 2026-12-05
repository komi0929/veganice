"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FLAVOR_SPECS } from "@/app/data/flavorSpecs";
import { dispatchOemIntent } from "../lib/oemInteraction";

type FlavorCategory = "all" | "top6" | "fruit_soy_free" | "soy_base" | "nut_base";

interface OemFlavorItem {
  name: string;
  image: string;
  baseLabel: string;
  category: "soy_base" | "fruit_soy_free" | "nut_base";
  popularBadge?: string;
}

const OEM_FLAVOR_LIST: readonly OemFlavorItem[] = [
  {
    name: "バニラココナッツ",
    image: "/images/flavors/vanilla_coconut.png",
    baseLabel: "豆乳・ココナッツ・白みそ",
    category: "soy_base",
    popularBadge: "人気 1位",
  },
  {
    name: "抹茶",
    image: "/images/flavors/matcha.png",
    baseLabel: "豆乳・甘酒・白みそ",
    category: "soy_base",
    popularBadge: "人気 2位",
  },
  {
    name: "ショコラ",
    image: "/images/flavors/chocolate.png",
    baseLabel: "アーモンドミルク・白みそ",
    category: "nut_base",
    popularBadge: "人気 3位",
  },
  {
    name: "ほうじ茶",
    image: "/images/flavors/houjicha.png",
    baseLabel: "豆乳・甘酒・白みそ",
    category: "soy_base",
    popularBadge: "人気 4位タイ",
  },
  {
    name: "UMAMIバニラ",
    image: "/images/flavors/umami_vanilla.png",
    baseLabel: "豆乳・甘酒・白みそ",
    category: "soy_base",
    popularBadge: "人気 4位タイ",
  },
  {
    name: "アールグレイ",
    image: "/images/flavors/earl_gray.png",
    baseLabel: "豆乳・白みそ",
    category: "soy_base",
    popularBadge: "人気 6位",
  },
  {
    name: "マンゴー",
    image: "/images/flavors/mango.png",
    baseLabel: "果実・ココナッツ（大豆・ナッツ不使用）",
    category: "fruit_soy_free",
  },
  {
    name: "ミックスベリー",
    image: "/images/flavors/berry_mix.png",
    baseLabel: "果実・ココナッツ（大豆・ナッツ不使用）",
    category: "fruit_soy_free",
  },
  {
    name: "りんご",
    image: "/images/flavors/apple.png",
    baseLabel: "国産果実・ココナッツ（大豆・ナッツ不使用）",
    category: "fruit_soy_free",
  },
  {
    name: "もも",
    image: "/images/flavors/peach.png",
    baseLabel: "国産果実・ココナッツ（大豆・ナッツ不使用）",
    category: "fruit_soy_free",
  },
  {
    name: "ドラゴンフルーツ",
    image: "/images/flavors/dragon_fruit.png",
    baseLabel: "果実・ココナッツ（大豆・ナッツ不使用）",
    category: "fruit_soy_free",
  },
] as const;

const FILTER_TABS: { id: FlavorCategory; label: string }[] = [
  { id: "all", label: "すべて（11種）" },
  { id: "top6", label: "導入・試食人気 TOP6" },
  { id: "fruit_soy_free", label: "大豆・ナッツ不使用（果実5種）" },
  { id: "soy_base", label: "豆乳・発酵ベース（5種）" },
  { id: "nut_base", label: "アーモンドミルク（1種）" },
];

export default function OemFlavorsCatalogSection() {
  const [filter, setFilter] = useState<FlavorCategory>("all");

  const filtered = OEM_FLAVOR_LIST.filter((item) => {
    if (filter === "all") return true;
    if (filter === "top6") return item.popularBadge !== undefined;
    return item.category === filter;
  });

  return (
    <section
      id="flavors"
      className="scroll-mt-16 border-t border-gray-200/80 bg-[#faf8f4] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-brand mb-1 inline-flex items-center gap-2 text-xs font-bold tracking-wide">
              <span className="bg-brand inline-block h-px w-5" aria-hidden="true" />
              0円ロゴOEM・6個無料サンプルで選べる定番11種
            </p>
            <h2 className="text-ink text-xl leading-snug font-bold tracking-tight sm:text-2xl">
              ベースフレーバー・原材料一覧（タップで詳細）
            </h2>
          </div>
          <div className="space-y-0.5 sm:text-right">
            <p className="text-ink-muted text-xs">
              全品：乳・卵・小麦・白砂糖・乳化剤・安定剤・着色料 不使用
            </p>
            <p className="text-xs">
              <Link
                href="/flavors"
                target="_blank"
                className="text-brand font-bold underline underline-offset-4 hover:opacity-80"
              >
                海外ゲスト向けの英語フレーバー・原材料案内（/flavors）を見る ↗
              </Link>
            </p>
          </div>
        </div>

        {/* 絞り込みチップ */}
        <div
          className="no-scrollbar mt-3.5 flex gap-1.5 overflow-x-auto pb-1"
          role="tablist"
          aria-label="フレーバー絞り込み"
        >
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`shrink-0 cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? "border-brand bg-brand text-white"
                    : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 1タップ開閉のスリム一覧グリッド（二重ボタン枠を廃止） */}
        <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const spec = FLAVOR_SPECS[item.name];
            const allergenText = !spec || spec.allergens === "—" ? "表示対象なし" : spec.allergens;

            return (
              <details
                key={item.name}
                className="group rounded-2xl border border-gray-200/90 bg-white px-3.5 py-2.5 shadow-2xs"
              >
                <summary className="flex cursor-pointer list-none items-center gap-3 [&::-webkit-details-marker]:hidden">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-[#f7f3ec]">
                    <Image
                      src={item.image}
                      alt={`${item.name}（植物性クラフトアイス）`}
                      fill
                      sizes="48px"
                      className="object-contain p-1"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <h3 className="text-ink text-xs font-bold sm:text-sm">{item.name}</h3>
                      {item.popularBadge && (
                        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                          {item.popularBadge}
                        </span>
                      )}
                    </div>
                    <p className="text-brand text-[11px] leading-snug font-bold">
                      {item.baseLabel.includes("（大豆・ナッツ不使用）") ? (
                        <>
                          {item.baseLabel.replace("（大豆・ナッツ不使用）", "")}
                          <span className="whitespace-nowrap">（大豆・ナッツ不使用）</span>
                        </>
                      ) : (
                        item.baseLabel
                      )}
                    </p>
                    <p className="text-ink-muted text-[10.5px]">アレルゲン：{allergenText}</p>
                  </div>
                  <span className="text-brand shrink-0 text-[11px] font-bold">
                    原材料{" "}
                    <span className="inline-block transition-transform group-open:rotate-180">
                      ▾
                    </span>
                  </span>
                </summary>

                {spec && (
                  <div className="mt-2.5 space-y-1 border-t border-gray-100 pt-2 text-[11px] leading-relaxed text-gray-700">
                    <p>
                      <strong className="text-ink">原材料名：</strong>
                      {spec.ingredients}
                    </p>
                    <p>
                      <strong className="text-ink">100mlあたり：</strong>
                      {spec.nutrition.calories} ／ たんぱく質 {spec.nutrition.protein} ／ 脂質{" "}
                      {spec.nutrition.fat} ／ 炭水化物 {spec.nutrition.carbs} ／ 食塩相当量{" "}
                      {spec.nutrition.salt}
                    </p>
                  </div>
                )}
              </details>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-3">
          <p className="text-ink text-xs sm:text-sm">
            <strong>まずは実物で口どけを確認：</strong>
            お好きな6個を選べる無料サンプル（商品代0円・クール便送料のみ着払い・原則翌日発送）
          </p>
          <button
            type="button"
            onClick={() => dispatchOemIntent({ target: "contact", tab: "sample" })}
            className="border-brand text-brand hover:bg-brand/5 cursor-pointer rounded-full border bg-white px-4 py-1.5 text-xs font-bold transition-colors"
          >
            6個無料サンプルを申し込む →
          </button>
        </div>
      </div>
    </section>
  );
}
