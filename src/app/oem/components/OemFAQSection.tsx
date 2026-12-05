"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { ChevronDown, Download, Search, X } from "lucide-react";
import { LID_STICKER_SPEC } from "../data/oemSpecs";

type FaqFilter = "popular" | "all" | "price_lot" | "ingredients" | "seal_cup" | "custom_trial";

interface FaqEntry {
  id: string;
  category: Exclude<FaqFilter, "popular" | "all">;
  popular?: boolean;
  q: string;
  searchKeywords: string;
  plainAnswer: string;
  richExtra?: ReactNode;
}

const FILTER_TABS: { id: FaqFilter; label: string }[] = [
  { id: "popular", label: "よく聞かれる5選" },
  { id: "price_lot", label: "料金・ロット・保管" },
  { id: "ingredients", label: "原材料・ハラル" },
  { id: "seal_cup", label: "丸シール・容器" },
  { id: "custom_trial", label: "持込素材・試作" },
  { id: "all", label: "すべて（12問）" },
];

const FAQ_ENTRIES: readonly FaqEntry[] = [
  {
    id: "flavor-mix",
    category: "price_lot",
    popular: true,
    q: "カップの味ミックス（複数味の混在）はできますか？",
    searchKeywords: "味ミックス 混在 混載 組み合わせ 60個 120個 小売り 物販 種類 同梱",
    plainAnswer:
      "オリジナル丸シール仕様は製造工程上「1味60個単位」です（例：2種類×各60個＝計120個にすると100サイズ1箱にちょうど収まり送料効率が最適です）。皿盛り用の定番業務用バルクは合計4L〜味の組み合わせ自由です。",
  },
  {
    id: "no-subscription",
    category: "price_lot",
    popular: true,
    q: "定期発注のノルマや、契約期間の縛りはありますか？",
    searchKeywords: "定期縛り ノルマ 契約期間 継続 単発 スポット 季節 夏季",
    plainAnswer:
      "一切ありません。繁忙期や季節限定メニュー、イベント時など、必要なタイミングに最小ロット（2Lバルク6L／個食カップ60個／定番バルク4L）から都度ご注文いただけます。",
  },
  {
    id: "freezer-and-shelf-life",
    category: "price_lot",
    popular: true,
    q: "小型の冷凍庫でも保管できますか？賞味期限は？",
    searchKeywords:
      "冷凍庫 ストッカー スペース 箱サイズ 保管 容量 100サイズ 賞味期限 氷菓 廃棄 ロス",
    plainAnswer:
      "カップ60〜120個（または2Lバルク3本＝6L）は、ヤマト冷凍便100サイズ段ボール1箱に収まる省スペース量です。種類別「氷菓（−18℃以下保存）」のため賞味期限の表示義務はなく、期限切れ廃棄が出にくい仕様です。",
  },
  {
    id: "seal-and-label",
    category: "seal_cup",
    popular: true,
    q: "丸シールの手配と、側面表示ラベルの役割分担は？",
    searchKeywords:
      "丸シール シール 天面 側面 一括表示 法定表示 72mm 型紙 ai テンプレート 印刷 直送",
    plainAnswer:
      "側面の法定一括表示ラベルはすべて当社で作成・貼付します。お客様には天面の丸シール（正円φ72mm・耐水フィルム＋ラミネート＋冷食糊推奨）のみ、ご発注数＋予備5〜10%をご支給いただきます（印刷会社から当社工房への直送手配も可）。",
    richExtra: (
      <div className="mt-2 flex flex-wrap gap-2">
        <a
          href={LID_STICKER_SPEC.guidePdfHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand border-brand/30 hover:bg-brand/8 inline-flex items-center gap-1.5 rounded-full border bg-[#fafaf8] px-3 py-1 text-xs font-bold transition-colors"
        >
          <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {LID_STICKER_SPEC.guidePdfLabel}
        </a>
        <a
          href={LID_STICKER_SPEC.aiTemplateHref}
          download
          className="text-brand border-brand/30 hover:bg-brand/8 inline-flex items-center gap-1.5 rounded-full border bg-[#fafaf8] px-3 py-1 text-xs font-bold transition-colors"
        >
          <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {LID_STICKER_SPEC.aiTemplateLabel}
        </a>
      </div>
    ),
  },
  {
    id: "payment-and-docs",
    category: "price_lot",
    popular: true,
    q: "支払い方法・見積書・海外客向けの英語案内は？",
    searchKeywords:
      "支払い 請求書 翌月末 銀行振込 見積書 稟議 規格書 英語 インバウンド 海外 サンプル",
    plainAnswer:
      "試作費・量産代ともに「納品月末締め・翌月末請求書払い（銀行振込）」です。社内稟議用のお見積書・商品規格書や、客室・店頭でそのまま使える英語フレーバー案内ページもご用意しています。",
    richExtra: (
      <div className="mt-2">
        <Link
          href="/flavors"
          target="_blank"
          className="text-brand text-xs font-bold underline underline-offset-4 hover:opacity-80"
        >
          英語フレーバー・原材料案内ページ（/flavors）を見る ↗
        </Link>
      </div>
    ),
  },
  {
    id: "total-cost",
    category: "price_lot",
    q: "初期開発費と商品代以外に、何がかかりますか？",
    searchKeywords: "費用 総額 送料 見積り 初期費用 印刷代 別途 実費",
    plainAnswer:
      "①ヤマト冷凍便の契約送料、②カップ天面丸シールの印刷代（2Lバルクは不要）、③プラン②のみ試作実費（材料税別1,500円＋資材税別200円＋60サイズ送料、主役素材のご支給分）がかかります。",
  },
  {
    id: "soy-nut-free",
    category: "ingredients",
    q: "豆乳・ナッツ不使用の味や、工房のアレルゲン管理は？",
    searchKeywords:
      "豆乳不使用 大豆不使用 ナッツ アレルギー 卵 乳 小麦 専用工房 アーモンド ココナッツ 白砂糖",
    plainAnswer:
      "「卵・乳・小麦」を一切持ち込まない専用工房製（全品白砂糖不使用）です。定番11種のうち果実系5種（マンゴー・ミックスベリー・りんご・もも・ドラゴンフルーツ）は大豆・ナッツ不使用です（ショコラのみアーモンド使用）。",
  },
  {
    id: "halal-alcohol",
    category: "ingredients",
    q: "ハラル対応や、アルコール・添加物の確認はできますか？",
    searchKeywords:
      "ハラル ハラール ムスリム アルコール 酒精 香料 バニラ 甘酒 添加物 乳化剤 安定剤",
    plainAnswer:
      "全品とも乳化剤・安定剤・増粘剤・合成着色料は不使用で、甘酒もノンアルコールの米麹甘酒です。ハラル認証工場ではありませんが、香料のアルコール由来有無などご希望基準に合わせた味確認や専用開発を承ります。",
  },
  {
    id: "ingredient-intake",
    category: "custom_trial",
    q: "素材持ち込み開発（プラン②）の必要量と受入条件は？",
    searchKeywords: "持ち込み原料 果物 いちご 茶葉 コーヒー 必要量 kg 規格書 農産物 規格外",
    plainAnswer:
      "1味あたり試作（1.5L）で果実ピューレ約400〜800g（茶葉粉末40〜90g）、量産最小（6L／60個）で約1.8〜3.2kg（茶葉180〜360g）が目安です。事前に規格書等で「卵・乳・小麦を含まないこと」を確認できた素材のみお預かりします。",
  },
  {
    id: "trial-and-both-formats",
    category: "custom_trial",
    q: "プラン②の試作回数・再調整費と、バルク／カップ併用は？",
    searchKeywords: "試作 再試作 2回目 3万円 実費 調整 食べ比べ 6個 両方 カップ バルク 2L 混載",
    plainAnswer:
      "初期試作費（税別3万円＋実費）で配合違いA/B 2種×各3個をお届けし、2回戦目まで追加開発費0円で調整可能です（3回戦目以降は税別5,000円＋実費）。完成レシピは2Lバルク（6L〜）と100mlカップ（60個〜）の両方で注文できます。",
  },
  {
    id: "bulk-in-store-cup",
    category: "seal_cup",
    q: "バルクを手元の器に盛ってもいいですか？空カップ販売は？",
    searchKeywords: "バルク カップ 別売り 盛り付け 容器 テイクアウト 小分け",
    plainAnswer:
      "業務用バルクをご用意の器やテイクアウト容器に盛り付けて提供いただく形は自由です（小分け密封して市販される場合は販売元様の許可基準をご確認ください）。空カップ単体の販売はなく、充填・側面表示貼付済での納品となります。",
  },
  {
    id: "recipe-rights-reorder",
    category: "custom_trial",
    q: "レシピの権利帰属と、2回目以降の追加注文方法は？",
    searchKeywords: "権利 専属 独占 処方買取 追加注文 リピート 発注ポータル 納期 サンプル 試食",
    plainAnswer:
      "低開発費（税別3万円）で提供するため配合知見は当社帰属ですが、お預かり素材やロゴの無断使用は一切ありません（専属ロックは有償オプション対応可）。初回納品後は専用Webページから24時間いつでも追加注文いただけます。",
  },
];

export default function OemFAQSection() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FaqFilter>("popular");

  const normalizedQuery = query.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    if (normalizedQuery) {
      return FAQ_ENTRIES.filter((item) => {
        const haystack = `${item.q} ${item.searchKeywords} ${item.plainAnswer}`.toLowerCase();
        return normalizedQuery.split(/\s+/).every((term) => haystack.includes(term));
      });
    }
    if (filter === "popular") {
      return FAQ_ENTRIES.filter((item) => item.popular);
    }
    if (filter === "all") {
      return FAQ_ENTRIES;
    }
    return FAQ_ENTRIES.filter((item) => item.category === filter);
  }, [filter, normalizedQuery]);

  const isSearching = normalizedQuery.length > 0;
  const remainingCount = FAQ_ENTRIES.length - FAQ_ENTRIES.filter((i) => i.popular).length;

  return (
    <section
      id="faq"
      className="scroll-mt-16 border-t border-gray-200/80 bg-[#fafaf8] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-4xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-brand mb-1 text-xs font-bold tracking-wide">よくあるご質問</p>
            <h2 className="text-ink text-xl leading-snug font-bold tracking-tight sm:text-2xl">
              気になる条件をすぐ確認（検索・絞り込み）
            </h2>
          </div>

          {/* コンパクト検索入力 */}
          <div className="relative w-full sm:w-72">
            <Search
              className="text-brand pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="例：ハラル、丸シール、いちご、送料…"
              aria-label="よくある質問をキーワード検索"
              className="text-ink focus:border-brand focus:ring-brand w-full rounded-full border border-gray-200 bg-white py-2 pr-8 pl-9 text-xs focus:ring-1 focus:outline-none sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="検索文字をクリア"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-full p-0.5 text-gray-400 hover:text-gray-700"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* シンプル1段カテゴリタブ（ハッシュタグ群の二重配置を廃止） */}
        {!isSearching && (
          <div
            className="no-scrollbar mt-3.5 flex gap-1.5 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Q&Aカテゴリ"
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
                      : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        {/* 1枚の白パネル内にまとめたスリムリスト（15個の独立ボックスの壁を解消） */}
        {filteredItems.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white p-5 text-center text-xs text-gray-600 sm:text-sm">
            <p>「{query}」に一致する項目が見つかりませんでした。</p>
            <div className="mt-2.5 flex justify-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setFilter("popular");
                }}
                className="text-brand cursor-pointer text-xs font-bold underline"
              >
                よく聞かれる質問に戻る
              </button>
              <a href="#contact-form" className="text-cta text-xs font-bold underline">
                下のフォームから直接質問する ↓
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-3.5 divide-y divide-gray-100 overflow-hidden rounded-2xl border border-gray-200/90 bg-white shadow-2xs">
            {filteredItems.map((item) =>
              isSearching ? (
                <div key={`open-${item.id}`} className="px-4 py-3.5 sm:px-5">
                  <h3 className="text-ink text-xs font-bold sm:text-sm">Q. {item.q}</h3>
                  <div className="text-ink-light mt-1.5 text-xs leading-relaxed">
                    <p>{item.plainAnswer}</p>
                    {item.richExtra}
                  </div>
                </div>
              ) : (
                <details key={item.id} className="group px-4 py-3 sm:px-5 sm:py-3.5">
                  <summary className="text-ink flex cursor-pointer list-none items-center justify-between gap-3 text-xs font-bold sm:text-sm [&::-webkit-details-marker]:hidden">
                    <span>Q. {item.q}</span>
                    <ChevronDown
                      className="text-brand h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="text-ink-light mt-2 border-t border-gray-100 pt-2 text-xs leading-relaxed">
                    <p>{item.plainAnswer}</p>
                    {item.richExtra}
                  </div>
                </details>
              )
            )}
          </div>
        )}

        {/* 初期5問表示のときだけ控えめな全件展開リンクを表示 */}
        {!isSearching && filter === "popular" && (
          <div className="mt-3 text-center">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className="text-ink-light hover:text-brand inline-flex cursor-pointer items-center gap-1 text-xs font-bold underline underline-offset-4 transition-colors"
            >
              ＋ 細かな条件・原材料の質問もすべて見る（残り{remainingCount}問）
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
