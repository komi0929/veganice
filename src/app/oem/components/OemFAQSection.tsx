"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Download, Search, X } from "lucide-react";
import { LID_STICKER_SPEC } from "../data/oemSpecs";

type FaqCategory =
  "all" | "price_lot" | "ingredients" | "seal_cup" | "custom_trial" | "order_terms";

interface FaqEntry {
  id: string;
  category: Exclude<FaqCategory, "all">;
  q: string;
  searchKeywords: string;
  plainAnswer: string;
  richExtra?: ReactNode;
}

const CATEGORY_TABS: { id: FaqCategory; label: string }[] = [
  { id: "all", label: "すべて（15問）" },
  { id: "price_lot", label: "料金・ロット・混在・送料" },
  { id: "ingredients", label: "味・原材料・ハラル" },
  { id: "seal_cup", label: "丸シール・容器・表示" },
  { id: "custom_trial", label: "持込素材・試作・権利" },
  { id: "order_terms", label: "サンプル・発注・請求" },
];

const QUICK_SEARCH_WORDS = [
  "味ミックス",
  "冷凍庫",
  "丸シール",
  "送料",
  "アルコール",
  "豆乳不使用",
  "持ち込み原料",
  "定期縛り",
  "サンプル",
  "見積り",
] as const;

const FAQ_ENTRIES: readonly FaqEntry[] = [
  {
    id: "flavor-mix",
    category: "price_lot",
    q: "100ml個食カップ（60個〜）は、複数のフレーバーをミックス（混在）できますか？",
    searchKeywords: "味ミックス 混在 混載 組み合わせ 60個 120個 小売り 物販 種類",
    plainAnswer:
      "オリジナルロゴの天面丸シール仕様（OEMプラン①・②）は、製造仕込み単位の都合上「1味につき60個単位」での承りとなります（例：2種類を各60個＝計120個にすると100サイズ1箱にちょうど収まり送料効率が最適です）。なお、皿盛り提供用の定番業務用バルクは「合計4L〜（1L×4本等）」で味の組み合わせ自由です。個別のご事情がある場合はフォームよりご相談ください。",
  },
  {
    id: "no-subscription",
    category: "order_terms",
    q: "定期発注のノルマや、最低契約期間の縛りはありますか？",
    searchKeywords: "定期縛り ノルマ 契約期間 継続 単発 スポット 季節 夏季",
    plainAnswer:
      "定期発注のノルマや契約期間の縛りは一切ございません。繁忙期や季節メニュー、イベント時など、必要なタイミングに最小ロット（カップ1味60個／オリジナルバルク6L／定番バルク4L）から都度ご注文いただけます。",
  },
  {
    id: "freezer-space",
    category: "price_lot",
    q: "小型の冷凍庫やストッカーでも、60個や6Lは保管できますか？",
    searchKeywords: "冷凍庫 ストッカー スペース 箱サイズ 保管 容量 100サイズ 小規模 ワンオペ",
    plainAnswer:
      "100ml個食カップ60〜120個（または2Lバルク3本＝6L）は、ヤマトクール冷凍便の100サイズ段ボール1箱に収まるコンパクトな量です。小型の冷凍ストッカー1段分でも保管しやすく、個食カップならワンオペ営業でも蓋を開けてすぐお渡し・提供できます。",
  },
  {
    id: "total-cost",
    category: "price_lot",
    q: "初期開発費と商品代以外に、どんな費用がかかりますか？",
    searchKeywords: "費用 総額 送料 見積り 初期費用 印刷代 別途 実費",
    plainAnswer:
      "①ヤマトクール冷凍便の送料（地域・サイズ別契約運賃）、②カップ天面丸シールのお客様印刷手配費（2Lバルクの場合は不要）、③プラン②（オリジナル開発）のみ都度の試作実費（材料費税別1,500円＋梱包資材費税別200円＋60サイズ送料、および主役素材のご支給分）がかかります。ご希望数量と地域をお知らせいただければ総額のお見積書を発行いたします。",
  },
  {
    id: "seal-and-label",
    category: "seal_cup",
    q: "天面丸シール（φ72mm）はどう用意し、側面の食品表示ラベルは誰が貼りますか？",
    searchKeywords: "丸シール シール 天面 側面 一括表示 法定表示 72mm 型紙 ai テンプレート 印刷",
    plainAnswer:
      "カップ側面の法定一括表示ラベル（名称：氷菓、原材料名、内容量、保存方法、製造所、アレルゲン、栄養成分）は当社で作成・貼付します。お客様には天面用の丸シール（正円φ72mm・塗り足し78mm・文字安全圏φ66mm／耐水フィルム＋ラミネート＋冷食糊推奨）のみ、ご発注数＋予備5〜10%（最低＋10枚）を印刷して工房へご送付いただきます。",
    richExtra: (
      <div className="mt-2.5 flex flex-wrap gap-2">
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
    id: "bulk-in-store-cup",
    category: "seal_cup",
    q: "業務用バルクを仕入れて手元の器やカップに盛り付けてもいいですか？空カップの別売りはありますか？",
    searchKeywords: "バルク カップ 別売り 盛り付け 容器 テイクアウト 小分け",
    plainAnswer:
      "はい、業務用1L・2Lバルクを仕入れてご用意の器やテイクアウトカップに盛り付けて提供いただく形も自由です（小分け密封して市販される場合は販売元様の営業許可・表示基準をご確認ください）。なお空カップ単体の別売りは行っておらず、充填・側面法定表示貼付済みの完成品（100ml個食カップ・税別286円／個）でのOEM納品を承っております。",
  },
  {
    id: "soy-nut-free",
    category: "ingredients",
    q: "豆乳やナッツを使わない味はありますか？工房のアレルゲン管理は？",
    searchKeywords:
      "豆乳不使用 大豆不使用 ナッツ アレルギー 卵 乳 小麦 専用工房 アーモンド ココナッツ",
    plainAnswer:
      "当社の工房は「卵・乳・小麦」を一切持ち込まない専用工房です（全品とも白砂糖不使用）。定番11種のうち果実系5種（マンゴー・ミックスベリー・りんご・もも・ドラゴンフルーツ）は豆乳（大豆）・ナッツ類を使用しておりません（ショコラはアーモンドミルクを使用しておりナッツ使用を明記しています）。",
  },
  {
    id: "halal-alcohol",
    category: "ingredients",
    q: "ハラル（ムスリムのお客様）対応や、アルコール由来原料・添加物の確認はできますか？",
    searchKeywords:
      "ハラル ハラール ムスリム アルコール 酒精 香料 バニラ 甘酒 添加物 乳化剤 安定剤 白砂糖",
    plainAnswer:
      "全品とも乳化剤・安定剤・増粘剤・合成着色料・白砂糖は不使用で、甘酒にはノンアルコールの米麹甘酒を使用しています。ハラル認証工場ではありませんが、風味付け原料のアルコール由来の有無など、ご希望の基準に合わせた味選びのご確認や、プラン②（オリジナル開発）での不使用設計も承りますので相談欄でお知らせください。",
  },
  {
    id: "ingredient-intake",
    category: "custom_trial",
    q: "こだわりの果物・お茶・珈琲などの素材でオリジナル開発する場合、何kg必要でどんな条件がありますか？",
    searchKeywords: "持ち込み原料 果物 いちご 茶葉 コーヒー 必要量 kg 規格書 農産物 規格外",
    plainAnswer:
      "1味あたり、初回試作（1.5L＝6個）では果実ピューレ・果汁が約400〜800g（茶葉粉末は約40〜90g）、量産最小ロット（6L／60個）では果実ピューレ・果汁が約1.8〜3.2kg（茶葉粉末は約180〜360g）が目安です（珈琲等はレシピごとに個別算出）。専用工房の安全を守るため、事前に原材料規格書等で「素材および加工ラインに卵・乳・小麦を含まないこと」を確認できた素材のみお預かりします。",
  },
  {
    id: "trial-rounds",
    category: "custom_trial",
    q: "オリジナル開発（プラン②）の試作内容と、味の再調整費用はどうなりますか？",
    searchKeywords: "試作 再試作 2回目 3万円 実費 調整 食べ比べ 6個",
    plainAnswer:
      "初期試作開発費は税別30,000円です。1回の試作につき1.5L仕込みで「配合バランス違いA/B 2種×各3個（計6カップ）」をお届けします。都度の試作実費は原材料費税別1,500円＋梱包資材費税別200円＋60サイズ冷凍便送料（定番卸の通常納品と同梱時は送料0円）で、2回戦目まで追加開発費0円で調整可能です（3回戦目以降は調整費税別5,000円＋実費）。",
  },
  {
    id: "both-cup-and-bulk",
    category: "custom_trial",
    q: "1つのオリジナルレシピで、物販用100mlカップと店内用2Lバルクの両方を注文できますか？",
    searchKeywords: "両方 カップ バルク 2L 混載 併用 レシピ",
    plainAnswer:
      "はい。プラン②で完成したレシピは、皿盛り用の「2L業務用バルク（税別4,000円／本・1味3本＝6L単位）」と客室・売店・物販用の「100ml個食カップ（税別286円／個・1味60個単位）」のどちらでもご注文いただけ、定番11フレーバーとの混載発注も可能です。",
  },
  {
    id: "sample-first",
    category: "order_terms",
    q: "OEMを申し込む前に、まず既存フレーバーを試食できますか？申込期限はありますか？",
    searchKeywords: "サンプル 試食 無料 着払い 期限 来春 翌日発送 6個",
    plainAnswer:
      "はい、ぜひ先に米粉製法の口どけをお確かめください。定番11種から選べる6個サンプルを商品代無料（クール冷凍便の送料のみ着払い・原則翌日発送）でお送りしています。申込期限はなく、春夏メニューに向けた事前試食も歓迎しております。ページ下部のフォームで「まずは今の味を試食する（6個）」タブをお選びください。",
  },
  {
    id: "shelf-life",
    category: "seal_cup",
    q: "賞味期限や保存温度はどうなっていますか？",
    searchKeywords: "賞味期限 保存 期間 氷菓 温度 マイナス18 廃棄 ロス",
    plainAnswer:
      "種類別「氷菓（−18℃以下で冷凍保存）」のため、食品表示基準上の賞味期限表示義務はなく、期限切れによる廃棄が出にくい冷凍品です。開封後の業務用バルクは乾燥や霜を防ぐため蓋を閉めて冷凍保管し、風味の良いうちにお使いください。",
  },
  {
    id: "payment-and-docs",
    category: "order_terms",
    q: "支払い条件・見積書発行・インバウンド用の英語案内素材はありますか？",
    searchKeywords: "支払い 請求書 翌月末 銀行振込 見積書 稟議 規格書 英語 インバウンド 海外",
    plainAnswer:
      "お支払いは試作開発費・量産代金ともに「納品月の月末締め・翌月末請求書払い（銀行振込）」に統一しております。社内稟議用のお見積書や商品規格書、海外のお客様向けの英語フレーバー解説ページ（soystories.cafe/flavors）もご用意しておりますので、ご希望の際はフォームでお知らせください。",
  },
  {
    id: "recipe-rights-reorder",
    category: "custom_trial",
    q: "レシピの権利帰属（専属ロック）と、2回目以降の追加注文方法を教えてください。",
    searchKeywords: "権利 専属 独占 処方買取 追加注文 リピート 発注ポータル 納期",
    plainAnswer:
      "小ロット・低開発費（税別3万円）で提供するため配合知見の権利は当社に帰属しますが、お預かりした素材やお客様のロゴ・屋号の無断使用は一切いたしません（同一配合の専属ロック・処方買取は年間発注合意または税別30万円〜のオプションで対応可）。初回納品時に「お客様専用のWeb発注ページURL」を発行しますので、2回目以降はスマートフォンやPCから24時間いつでも追加発注いただけます。",
  },
];

export default function OemFAQSection() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FaqCategory>("all");

  const normalizedQuery = query.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return FAQ_ENTRIES.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!normalizedQuery) return true;
      const haystack = `${item.q} ${item.searchKeywords} ${item.plainAnswer}`.toLowerCase();
      return normalizedQuery.split(/\s+/).every((term) => haystack.includes(term));
    });
  }, [category, normalizedQuery]);

  const forceOpen = normalizedQuery.length > 0;

  return (
    <section
      id="faq"
      className="scroll-mt-16 border-t border-gray-200/80 bg-[#fafaf8] py-12 sm:py-18"
    >
      <div className="mx-auto max-w-4xl px-6">
        <p className="text-brand mb-1.5 inline-flex items-center gap-2 text-xs font-bold tracking-wide">
          <span className="bg-brand inline-block h-px w-5" aria-hidden="true" />
          気になる疑問をその場で検索・確認
        </p>
        <h2 className="text-ink text-2xl leading-snug font-bold tracking-tight sm:text-3xl">
          実際のお問い合わせからまとめた Q&amp;A（検索対応）
        </h2>
        <p className="text-ink-light mt-2 text-xs leading-relaxed sm:text-sm">
          キーワード入力または下のボタンをタップすると、知りたい項目の回答がすぐに開きます。
        </p>

        {/* 検索ボックス＋ワンタップ検索ワード */}
        <div className="mt-5 rounded-2xl border border-gray-200 bg-white p-4 shadow-2xs">
          <div className="relative">
            <Search
              className="text-brand pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="キーワードで検索（例：丸シール、味ミックス、冷凍庫、送料、アルコール、いちご…）"
              aria-label="よくある質問をキーワード検索"
              className="text-ink focus:border-brand focus:ring-brand w-full rounded-xl border border-gray-200 bg-[#fafaf8] py-3 pr-10 pl-10 text-sm focus:bg-white focus:ring-1 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="検索文字をクリア"
                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="text-ink-muted mr-1 text-[11px] font-bold">よく見られる疑問：</span>
            {QUICK_SEARCH_WORDS.map((word) => {
              const active = query === word;
              return (
                <button
                  key={word}
                  type="button"
                  onClick={() => {
                    setCategory("all");
                    setQuery(active ? "" : word);
                  }}
                  className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors ${
                    active
                      ? "border-brand bg-brand text-white"
                      : "hover:border-brand hover:text-brand border-gray-200 bg-[#fafaf8] text-gray-700"
                  }`}
                >
                  #{word}
                </button>
              );
            })}
          </div>
        </div>

        {/* カテゴリタブ */}
        <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Q&Aカテゴリ">
          {CATEGORY_TABS.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(tab.id)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? "border-ink bg-ink text-white"
                    : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Q&Aリスト */}
        {filteredItems.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 text-center text-sm text-gray-600">
            <p>「{query}」に一致する項目が見つかりませんでした。</p>
            <div className="mt-3 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("all");
                }}
                className="text-brand cursor-pointer text-xs font-bold underline"
              >
                すべての質問を表示する
              </button>
              <a href="#contact-form" className="text-cta text-xs font-bold underline">
                フォームから直接質問する →
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-2.5">
            {filteredItems.map((item) =>
              forceOpen ? (
                <div
                  key={`open-${item.id}`}
                  className="rounded-2xl border border-gray-200 bg-white px-5 py-4"
                >
                  <h3 className="text-ink text-sm font-bold sm:text-[15px]">{item.q}</h3>
                  <div className="text-ink-light mt-2.5 border-t border-gray-100 pt-2.5 text-xs leading-relaxed sm:text-sm">
                    <p>{item.plainAnswer}</p>
                    {item.richExtra}
                  </div>
                </div>
              ) : (
                <details
                  key={item.id}
                  className="group rounded-2xl border border-gray-200 bg-white px-5 py-4"
                >
                  <summary className="text-ink flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold sm:text-[15px] [&::-webkit-details-marker]:hidden">
                    <span>{item.q}</span>
                    <span
                      className="text-brand shrink-0 transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    >
                      ▾
                    </span>
                  </summary>
                  <div className="text-ink-light mt-2.5 border-t border-gray-100 pt-2.5 text-xs leading-relaxed sm:text-sm">
                    <p>{item.plainAnswer}</p>
                    {item.richExtra}
                  </div>
                </details>
              )
            )}
          </div>
        )}
      </div>
    </section>
  );
}
