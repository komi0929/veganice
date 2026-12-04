"use client";

import { useState } from "react";
import Image from "next/image";
import { FLAVOR_SPECS } from "@/app/data/flavorSpecs";
import { dispatchOemIntent } from "../lib/oemInteraction";

type FlavorCategory = "all" | "top6" | "fruit_soy_free" | "soy_base" | "nut_base";

interface OemFlavorItem {
  name: string;
  image: string;
  baseLabel: string;
  category: "soy_base" | "fruit_soy_free" | "nut_base";
  popularRank?: number;
  shortNote: string;
}

const OEM_FLAVOR_LIST: readonly OemFlavorItem[] = [
  {
    name: "バニラココナッツ",
    image: "/images/flavors/vanilla_coconut.png",
    baseLabel: "豆乳・ココナッツ・白みそ",
    category: "soy_base",
    popularRank: 1,
    shortNote: "やさしい甘みと香りで、焼き菓子添え・個食カップともに一番人気",
  },
  {
    name: "抹茶",
    image: "/images/flavors/matcha.png",
    baseLabel: "豆乳・甘酒・白みそ",
    category: "soy_base",
    popularRank: 2,
    shortNote: "和食の締めや海外のお客様対応でも指名の多い定番フレーバー",
  },
  {
    name: "ショコラ",
    image: "/images/flavors/chocolate.png",
    baseLabel: "アーモンドミルク・ココナッツ・白みそ",
    category: "nut_base",
    popularRank: 3,
    shortNote: "クーベルチュールチョコレート使用の満足感ある味わい（ナッツ使用）",
  },
  {
    name: "ほうじ茶",
    image: "/images/flavors/houjicha.png",
    baseLabel: "豆乳・甘酒・白みそ",
    category: "soy_base",
    popularRank: 4,
    shortNote: "香ばしい茶葉の風味とすっきりした後味で、旅館・カフェに好評",
  },
  {
    name: "UMAMIバニラ",
    image: "/images/flavors/umami_vanilla.png",
    baseLabel: "豆乳・甘酒・白みそ",
    category: "soy_base",
    popularRank: 4,
    shortNote: "甘酒と白みその発酵のうまみを活かした、すっきり後味のバニラ",
  },
  {
    name: "アールグレイ",
    image: "/images/flavors/earl_gray.png",
    baseLabel: "豆乳・白みそ",
    category: "soy_base",
    popularRank: 6,
    shortNote: "ベルガモットと紅茶の香りが広がる、カフェ・ベーカリー人気味",
  },
  {
    name: "マンゴー",
    image: "/images/flavors/mango.png",
    baseLabel: "果実・ココナッツ（豆乳不使用）",
    category: "fruit_soy_free",
    shortNote: "大豆・ナッツ類を配合に使わない、果実感のあるフルーティーな一品",
  },
  {
    name: "ミックスベリー",
    image: "/images/flavors/berry_mix.png",
    baseLabel: "果実・ココナッツ（豆乳不使用）",
    category: "fruit_soy_free",
    shortNote: "いちご・ラズベリーの酸味とココナッツのまろやかさ（豆乳不使用）",
  },
  {
    name: "りんご",
    image: "/images/flavors/apple.png",
    baseLabel: "国産果実・ココナッツ（豆乳不使用）",
    category: "fruit_soy_free",
    shortNote: "国産りんごの爽やかな甘みで食後の口直しにも最適（豆乳不使用）",
  },
  {
    name: "もも",
    image: "/images/flavors/peach.png",
    baseLabel: "国産果実・ココナッツ（豆乳不使用）",
    category: "fruit_soy_free",
    shortNote: "国産もものやさしい香りと米粉製法のなめらかな口どけ（豆乳不使用）",
  },
  {
    name: "ドラゴンフルーツ",
    image: "/images/flavors/dragon_fruit.png",
    baseLabel: "果実・ココナッツ（豆乳不使用）",
    category: "fruit_soy_free",
    shortNote: "素材そのものの鮮やかな色合いが目を引くフルーツジェラート（豆乳不使用）",
  },
] as const;

const FILTER_TABS: { id: FlavorCategory; label: string }[] = [
  { id: "all", label: "すべて（11種）" },
  { id: "top6", label: "飲食店人気 TOP6" },
  { id: "fruit_soy_free", label: "豆乳・ナッツ配合なし（果実5種）" },
  { id: "soy_base", label: "豆乳・発酵ベース（5種）" },
  { id: "nut_base", label: "アーモンドミルク（1種）" },
];

export default function OemFlavorsCatalogSection() {
  const [filter, setFilter] = useState<FlavorCategory>("all");
  const [openFlavor, setOpenFlavor] = useState<string | null>(null);

  const filtered = OEM_FLAVOR_LIST.filter((item) => {
    if (filter === "all") return true;
    if (filter === "top6") return item.popularRank !== undefined;
    return item.category === filter;
  });

  return (
    <section
      id="flavors"
      className="scroll-mt-16 border-t border-gray-200/80 bg-[#faf8f4] py-12 sm:py-18"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-brand mb-1.5 inline-flex items-center gap-2 text-xs font-bold tracking-wide">
              <span className="bg-brand inline-block h-px w-5" aria-hidden="true" />
              プラン①・無料サンプルで選べる定番11種
            </p>
            <h2 className="text-ink text-2xl leading-snug font-bold tracking-tight sm:text-3xl">
              味・ベース素材・原材料・アレルゲン早見表
            </h2>
            <p className="text-ink-light mt-2 text-xs leading-relaxed sm:text-sm">
              プラン①（フタだけお店ロゴ・開発費0円）と6個無料サンプルは、以下の11種からお選びいただけます。各カードの「原材料・栄養成分」をタップすると実物ラベル記載の全成分をご確認いただけます。
            </p>
          </div>
        </div>

        {/* 専用工房・不使用基準の要点バー（一番質問が多い論点を先出し） */}
        <div className="mt-5 grid grid-cols-1 gap-3 rounded-2xl border border-gray-200 bg-white p-4 text-xs sm:grid-cols-3 sm:p-5">
          <div>
            <p className="text-brand font-bold">専用工房のアレルゲン管理</p>
            <p className="text-ink-light mt-1 leading-relaxed">
              <strong>卵・乳・小麦を持ち込まない専用工房</strong>
              で製造しています。工房内に持ち込みがある特定原材料等はナッツ類のみで、ショコラに「ナッツ使用」を明記しています。
            </p>
          </div>
          <div>
            <p className="text-brand font-bold">不使用素材と甘味料</p>
            <p className="text-ink-light mt-1 leading-relaxed">
              全11種とも<strong>乳・卵・小麦・白砂糖不使用</strong>、
              <strong>乳化剤・安定剤・増粘剤・着色料 不使用</strong>
              です。甘みには北海道産てんさい糖・奄美産きび砂糖を使用しています。
            </p>
          </div>
          <div>
            <p className="text-brand font-bold">豆乳不使用の選択肢・個別基準</p>
            <p className="text-ink-light mt-1 leading-relaxed">
              果実系5種は配合に大豆・ナッツ類を使用していません（同一工房内で大豆・ナッツ類を扱います）。アルコール由来原料の有無など個別基準のご相談も承ります。
            </p>
          </div>
        </div>

        {/* 絞り込みチップ */}
        <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="フレーバー絞り込み">
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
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

        {/* フレーバー一覧グリッド */}
        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const spec = FLAVOR_SPECS[item.name];
            const isOpen = openFlavor === item.name;
            const allergenText =
              !spec || spec.allergens === "—"
                ? "表示対象アレルゲンなし（※同一工房で大豆・ナッツ取扱）"
                : spec.allergens;

            return (
              <article
                key={item.name}
                className="flex flex-col rounded-2xl border border-gray-200/90 bg-white p-4 shadow-2xs"
              >
                <div className="flex items-start gap-3.5">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-[#f7f3ec]">
                    <Image
                      src={item.image}
                      alt={`${item.name}（100%植物性クラフトアイス）`}
                      fill
                      sizes="64px"
                      className="object-contain p-1"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <h3 className="text-ink text-sm font-bold sm:text-[15px]">{item.name}</h3>
                      {item.popularRank && (
                        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                          人気 {item.popularRank}位
                        </span>
                      )}
                    </div>
                    <p className="text-brand mt-0.5 text-[11px] font-bold">{item.baseLabel}</p>
                    <p className="text-ink-muted mt-1 text-[11px] leading-snug">
                      アレルゲン：{allergenText}
                    </p>
                  </div>
                </div>

                <p className="text-ink-light mt-2.5 text-xs leading-relaxed">{item.shortNote}</p>

                {spec && (
                  <div className="mt-auto pt-2.5">
                    <button
                      type="button"
                      onClick={() => setOpenFlavor(isOpen ? null : item.name)}
                      aria-expanded={isOpen}
                      className="text-brand hover:bg-brand/5 flex w-full cursor-pointer items-center justify-between rounded-xl border border-gray-100 bg-[#fafaf8] px-3 py-1.5 text-[11px] font-bold transition-colors"
                    >
                      <span>原材料名・栄養成分（100mlあたり {spec.nutrition.calories}）</span>
                      <span>{isOpen ? "▲ 閉じる" : "▼ 開く"}</span>
                    </button>

                    {isOpen && (
                      <div className="mt-2 space-y-1.5 rounded-xl bg-[#faf8f4] p-3 text-[11px] leading-relaxed text-gray-700">
                        <p>
                          <strong className="text-ink">原材料名：</strong>
                          {spec.ingredients}
                        </p>
                        <p>
                          <strong className="text-ink">栄養成分（1カップ100ml）：</strong>
                          熱量 {spec.nutrition.calories} ／ たんぱく質 {spec.nutrition.protein} ／
                          脂質 {spec.nutrition.fat} ／ 炭水化物 {spec.nutrition.carbs} ／ 食塩相当量{" "}
                          {spec.nutrition.salt}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-4">
          <p className="text-ink text-xs leading-relaxed sm:text-sm">
            <strong>まずは実物で味・口どけを確かめたい方へ：</strong>
            お好きな6個を選べる無料サンプル（商品代0円・クール便送料のみ着払い・原則翌日発送）をご用意しています。
          </p>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => dispatchOemIntent({ target: "contact", tab: "sample" })}
              className="border-brand text-brand hover:bg-brand/5 cursor-pointer rounded-full border bg-white px-4 py-2 text-xs font-bold transition-colors"
            >
              6個無料サンプルを申し込む →
            </button>
            <button
              type="button"
              onClick={() =>
                dispatchOemIntent({
                  target: "contact",
                  tab: "oem",
                  courseId: "seal_only",
                  formatId: "cup",
                })
              }
              className="bg-brand hover:bg-brand-dark cursor-pointer rounded-full px-4 py-2 text-xs font-bold text-white transition-colors"
            >
              この味でロゴカップOEM（開発費0円）を相談 →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
