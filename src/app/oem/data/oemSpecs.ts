/**
 * SoyStories OEM・PB製造 共通マスタ・料金試算ロジック（v3.0 シンプル2プラン確定版）
 *
 * 【事業設計の基本原則】
 * 1. 一番かんたんなOEM：プラン①「フタだけオリジナルロゴにする」（開発費 0円 ／ 100mlカップ 税別286円［税込目安309円］・60個〜）
 * 2. おすすめ本命：プラン②「こだわりの素材でオリジナルアイスをつくる」（試作開発費 税別30,000円＋試作実費 ／ 2Lバルク6L〜・100mlカップ60個〜どちらでもOK）
 * 3. 量産価格は定番卸と同額据え置き（カップ税別286円［税込目安309円・シールご支給15円引後］、2Lバルク税別4,000円 ※主役素材は無償ご支給）
 */

export interface ShippingRegion {
  key: ShippingRegionKey;
  label: string;
  prefecturesHint: string;
  /** 無料試食サンプル着払い 税込送料（ヤマト運輸一般通常運賃・福岡発60サイズ・クール275円込） */
  sampleCodSize60: number;
  /**
   * 本注文・OEM元払い クール冷凍便 税込送料（福岡発ヤマト契約運賃 090876653730-01）
   * - size60: OEM試作6カップ（梱包資材費200円税抜は試作実費欄で別途計上するため契約運賃実費）
   * - size80 / size100 / size120: 本注文・OEM量産（契約運賃＋クール代＋梱包資材費200円税抜 × 1.10、注文ページ完全一致）
   */
  coolFareTaxIncl: {
    size60: number;
    size80: number;
    size100: number;
    size120: number;
  };
}

export type ShippingRegionKey =
  | "kyushu_chugoku"
  | "shikoku_kansai"
  | "chubu_hokuriku"
  | "kanto_shinetsu"
  | "tohoku"
  | "hokkaido"
  | "okinawa";

export const SHIPPING_REGIONS: ReadonlyArray<ShippingRegion> = [
  {
    key: "kyushu_chugoku",
    label: "九州・中国",
    prefecturesHint: "福岡・佐賀・長崎・熊本・大分・宮崎・鹿児島・山口・広島・岡山・島根・鳥取",
    sampleCodSize60: 1215,
    coolFareTaxIncl: { size60: 1210, size80: 1771, size100: 2189, size120: 2970 },
  },
  {
    key: "shikoku_kansai",
    label: "四国・関西",
    prefecturesHint: "大阪・京都・兵庫・滋賀・奈良・和歌山・香川・徳島・愛媛・高知",
    sampleCodSize60: 1335,
    coolFareTaxIncl: { size60: 1331, size80: 1892, size100: 2310, size120: 3102 },
  },
  {
    key: "chubu_hokuriku",
    label: "中部・北陸",
    prefecturesHint: "愛知・静岡・岐阜・三重・石川・富山・福井",
    sampleCodSize60: 1465,
    coolFareTaxIncl: { size60: 1463, size80: 2024, size100: 2442, size120: 3245 },
  },
  {
    key: "kanto_shinetsu",
    label: "関東・信越",
    prefecturesHint: "東京・神奈川・千葉・埼玉・茨城・栃木・群馬・山梨・長野・新潟",
    sampleCodSize60: 1735,
    coolFareTaxIncl: { size60: 1727, size80: 2288, size100: 2706, size120: 3542 },
  },
  {
    key: "tohoku",
    label: "東北",
    prefecturesHint: "宮城・山形・福島・青森・岩手・秋田",
    sampleCodSize60: 2035,
    coolFareTaxIncl: { size60: 2035, size80: 2596, size100: 3014, size120: 3872 },
  },
  {
    key: "hokkaido",
    label: "北海道",
    prefecturesHint: "北海道",
    sampleCodSize60: 2615,
    coolFareTaxIncl: { size60: 2607, size80: 3168, size100: 3586, size120: 4510 },
  },
  {
    key: "okinawa",
    label: "沖縄",
    prefecturesHint: "沖縄",
    sampleCodSize60: 1595,
    coolFareTaxIncl: { size60: 1595, size80: 2486, size100: 3234, size120: 4158 },
  },
];

export const PRICING_CONSTANTS = {
  /** 軽減税率（食品 8%） */
  foodTaxRate: 0.08,
  /** 標準税率（開発費・送料・資材 10%） */
  standardTaxRate: 0.1,
  /** 個食カップ（100ml）基準卸価格（税別） */
  cupBasePriceExTax: 300,
  /** 個食カップ（100ml）基準卸価格（税込 8%） */
  cupBasePriceTaxIncl: 324,
  /** 天面シールお客様ご支給時のお値引き額（税込） */
  cupStickerDiscountTaxIncl: 15,
  /** 天面シールお客様ご支給時の個食カップ卸価格（税別） */
  cupOemPriceExTax: 286,
  /** 天面シールお客様ご支給時の個食カップ卸価格（税込） */
  cupOemPriceTaxIncl: 309,
  /** 業務用2Lバルク 1本あたり卸価格（税別） */
  bulk2LPriceExTax: 4000,
  /** 業務用2Lバルク 1本あたり卸価格（税込 8%） */
  bulk2LPriceTaxIncl: 4320,
  /** 業務用1Lバルク 1本あたり卸価格（税別） */
  bulk1LPriceExTax: 2000,
  /** カップ最低ロット（1仕込み）・発注単位 */
  cupMinLot: 60,
  /** カップ推奨ロット（2仕込み・100サイズ1箱） */
  cupRecommendedLot: 120,
  /** オリジナルバルク最低ロット（6L ＝ 2L×3本） */
  bulkOemMinTubs: 3,
  /** オリジナルバルク推奨ロット（12L ＝ 2L×6本） */
  bulkOemRecommendedTubs: 6,
  /** 試作1回あたりのベース原材料実費（2026-12-14改定：初期開発費30,000円に含むため0円） */
  trialIngredientFeeExTax: 0,
  /** 試作1回あたりの梱包資材費（税別） */
  trialMaterialFeeExTax: 200,
  /** 3回戦目以降の追加調整費（税別） */
  extraTrialFeeExTax: 5000,
} as const;

export const LID_STICKER_SPEC = {
  /** 短縮サイズ表記 */
  shortSize: "正円 直径72mm（φ72mm・塗り足し78mm）",
  /** 塗り足し・安全圏込みの詳細サイズ表記 */
  fullSize: "正円 直径72mm（φ72mm）／塗り足し周囲3mm込み78mm／文字・ロゴ安全圏φ66mm以内",
  /** 推奨用紙・糊仕様 */
  material:
    "耐水フィルム系（ユポ紙80・白PP等）＋冷凍用糊（−20℃対応 ※冷蔵用の冷食のりは不可）・保護加工は基本なし推奨",
  /** 作成ガイドPDF */
  guidePdfHref: "/downloads/soystories-oem-lid-sticker-guide-72mm.pdf",
  guidePdfLabel: "天面丸シール作成ガイドPDF（φ72mm）",
  /** Illustratorテンプレート(.ai) */
  aiTemplateHref: "/downloads/soystories-oem-lid-sticker-72mm.ai",
  aiTemplateLabel: "Illustrator型紙（.ai）",
} as const;

export type OemCourseId = "seal_only" | "custom_recipe";
export type OemFormatId = "cup" | "bulk";

export interface OemCourseSpec {
  id: OemCourseId;
  badge: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  devFeeExTax: number;
  availableFormats: ReadonlyArray<OemFormatId>;
  idealFor: string;
  detailPoints: ReadonlyArray<string>;
}

export const OEM_COURSES: ReadonlyArray<OemCourseSpec> = [
  {
    id: "seal_only",
    badge: "外側だけオリジナル｜開発費 0円",
    title: "プラン①：天面シールのご支給で、オリジナルカップをつくる",
    shortTitle: "① 天面シールご支給（カップ専用）",
    subtitle:
      "定番11フレーバーから味を選び、ご支給いただいた天面丸シールをフタに貼って仕上げます。",
    devFeeExTax: 0,
    availableFormats: ["cup"],
    idealFor:
      "既存のフレーバーを使い、レシピ開発費なしでオリジナル仕様のカップアイスを作りたい方に",
    detailPoints: [
      "レシピ開発費 0円（事前に6個サンプルで味をお確かめいただけます）",
      "フタ用の天面丸シールをご支給いただく仕様で、1個 286円（税別）・1味60個単位",
    ],
  },
  {
    id: "custom_recipe",
    badge: "中身も外もオリジナル｜カップ・バルク両対応",
    title: "プラン②：ご指定の食材から、オリジナルアイスを開発する",
    shortTitle: "② ご指定食材でレシピ開発",
    subtitle: "果物・お茶・焙煎コーヒーなどご指定の食材をご提供いただき、専用レシピを開発します。",
    devFeeExTax: 30000,
    availableFormats: ["cup", "bulk"],
    idealFor: "こだわりの果物や特産品を使って、中身からオリジナルのアイスを作りたい方に",
    detailPoints: [
      "専用レシピ開発費 30,000円（税別・最大2回までの試作作業・ベース原材料費込）＋主役食材ご支給（仕入代行時は実費）＋発送時の梱包・送料実費",
      "試作サンプルを2回まで作成可能（1回目のご試食後に調整し、2回目まで進んでも追加費用はかかりません）",
      "量産は100ml個食カップ（60個〜・税別286円／個）または業務用2Lバルク（6L〜・税別4,000円／本）",
    ],
  },
];

export interface SimulationInput {
  courseId: OemCourseId;
  formatId: OemFormatId;
  /** お客様の想定販売価格（税込：カップ1個 または バルク80ml 1皿） */
  sellingPriceTaxIncl: number;
  regionKey: ShippingRegionKey;
  /** 既存の定期納品と試作便を同梱できる場合（試作送料0円） */
  bundleTrialWithRegularOrder: boolean;
}

export interface SimulationResult {
  /** 初回試作にかかるご負担合計（税込：開発費＋資材200円＋送料 ※ベース原材料費は開発費込） */
  initialTrialTotalTaxIncl: number;
  /** 初回最小ロット（カップ60個 or バルク6L＝3本）の仕入＋送料合計（税込） */
  firstLotTotalTaxIncl: number;
  /** 試作〜初回最小ロット納品までの初期ご負担総額（税込） */
  initialGrandTotalTaxIncl: number;
  /** 推奨ロット（120個 or 12L＝6本）での1食あたり実質仕入目安（送料込・税抜） */
  unitCostExTaxRecommended: number;
  /** 1食販売あたりのお店の手残り粗利（税抜目安） */
  unitGrossProfitExTax: number;
  /** お店の粗利率目安（%） */
  storeGrossMarginPercent: number;
  /** 推奨ロット（120個 or 12L＝約144食）完売時に残るお店の粗利合計（税抜目安） */
  recommendedLotProfitExTax: number;
  /** 最初にかかった試作のご負担が日々の売上でなじむ目安個数（または皿数） */
  familiarizeUnits: number;
  /** 1日3食ペースでの目安週間数 */
  familiarizeWeeksAt3PerDay: number;
  /** 単位呼称（個 または 皿） */
  servingUnitLabel: "個" | "皿";
  /** 推奨ロットの説明ラベル */
  recommendedLotLabel: string;
}

/**
 * お客様目線での穏やかな販売・ご負担目安試算（純粋関数）
 */
export function simulateCustomerEconomics(input: SimulationInput): SimulationResult {
  const region = SHIPPING_REGIONS.find((r) => r.key === input.regionKey) ?? SHIPPING_REGIONS[3];
  const course = OEM_COURSES.find((c) => c.id === input.courseId) ?? OEM_COURSES[1];

  // 試作費用（プラン①は0円）
  const hasTrial = course.devFeeExTax > 0;
  const devFeeTaxIncl = Math.round(course.devFeeExTax * (1 + PRICING_CONSTANTS.standardTaxRate));
  const trialIngredientTaxIncl = hasTrial
    ? Math.round(PRICING_CONSTANTS.trialIngredientFeeExTax * (1 + PRICING_CONSTANTS.foodTaxRate))
    : 0;
  const trialMaterialTaxIncl = hasTrial
    ? Math.round(PRICING_CONSTANTS.trialMaterialFeeExTax * (1 + PRICING_CONSTANTS.standardTaxRate))
    : 0;
  const trialShippingTaxIncl =
    hasTrial && !input.bundleTrialWithRegularOrder ? region.coolFareTaxIncl.size60 : 0;

  const initialTrialTotalTaxIncl =
    devFeeTaxIncl + trialIngredientTaxIncl + trialMaterialTaxIncl + trialShippingTaxIncl;

  const trialBurdenExTax = hasTrial
    ? course.devFeeExTax +
      PRICING_CONSTANTS.trialIngredientFeeExTax +
      PRICING_CONSTANTS.trialMaterialFeeExTax +
      Math.round(trialShippingTaxIncl / (1 + PRICING_CONSTANTS.standardTaxRate))
    : 0;

  if (input.formatId === "cup") {
    // カップ物販（軽減税率8%想定）
    const sellingExTax = input.sellingPriceTaxIncl / (1 + PRICING_CONSTANTS.foodTaxRate);
    const cupExTax = PRICING_CONSTANTS.cupOemPriceTaxIncl / (1 + PRICING_CONSTANTS.foodTaxRate);

    // 初回最小60個（100サイズ1箱）
    const firstLotProductTaxIncl =
      PRICING_CONSTANTS.cupMinLot * PRICING_CONSTANTS.cupOemPriceTaxIncl;
    const firstLotShippingTaxIncl = region.coolFareTaxIncl.size100;
    const firstLotTotalTaxIncl = firstLotProductTaxIncl + firstLotShippingTaxIncl;

    // 推奨120個（100サイズ1箱で計算）
    const recShippingExTaxPerCup =
      region.coolFareTaxIncl.size100 /
      (1 + PRICING_CONSTANTS.standardTaxRate) /
      PRICING_CONSTANTS.cupRecommendedLot;
    const unitCostExTaxRecommended = cupExTax + recShippingExTaxPerCup;
    const unitGrossProfitExTax = Math.max(0, sellingExTax - unitCostExTaxRecommended);
    const storeGrossMarginPercent =
      sellingExTax > 0 ? Math.round((unitGrossProfitExTax / sellingExTax) * 100) : 0;
    const recommendedLotProfitExTax = Math.round(
      unitGrossProfitExTax * PRICING_CONSTANTS.cupRecommendedLot
    );

    const familiarizeUnits =
      hasTrial && unitGrossProfitExTax > 0 ? Math.ceil(trialBurdenExTax / unitGrossProfitExTax) : 0;
    const familiarizeWeeksAt3PerDay =
      familiarizeUnits > 0 ? Math.max(1, Math.round(familiarizeUnits / 21)) : 0;

    return {
      initialTrialTotalTaxIncl,
      firstLotTotalTaxIncl,
      initialGrandTotalTaxIncl: initialTrialTotalTaxIncl + firstLotTotalTaxIncl,
      unitCostExTaxRecommended: Math.round(unitCostExTaxRecommended),
      unitGrossProfitExTax: Math.round(unitGrossProfitExTax),
      storeGrossMarginPercent,
      recommendedLotProfitExTax,
      familiarizeUnits,
      familiarizeWeeksAt3PerDay,
      servingUnitLabel: "個",
      recommendedLotLabel: "120個（1箱分）",
    };
  }

  // 業務用2Lバルク（店内イートイン10%税率想定、#12ディッシャー約80ml＝2Lあたり24皿＝6Lで72皿、12Lで144皿目安）
  const servingsPerTub = 24;
  const recTubs = PRICING_CONSTANTS.bulkOemRecommendedTubs;
  const recServings = servingsPerTub * recTubs;

  const sellingExTax = input.sellingPriceTaxIncl / (1 + PRICING_CONSTANTS.standardTaxRate);
  const firstLotProductTaxIncl =
    PRICING_CONSTANTS.bulkOemMinTubs * PRICING_CONSTANTS.bulk2LPriceTaxIncl;
  const firstLotShippingTaxIncl = region.coolFareTaxIncl.size100;
  const firstLotTotalTaxIncl = firstLotProductTaxIncl + firstLotShippingTaxIncl;

  // 推奨12L（6本）は120サイズ1箱
  const recTotalCostExTax =
    recTubs * PRICING_CONSTANTS.bulk2LPriceExTax +
    region.coolFareTaxIncl.size120 / (1 + PRICING_CONSTANTS.standardTaxRate);
  const unitCostExTaxRecommended = recTotalCostExTax / recServings;
  const unitGrossProfitExTax = Math.max(0, sellingExTax - unitCostExTaxRecommended);
  const storeGrossMarginPercent =
    sellingExTax > 0 ? Math.round((unitGrossProfitExTax / sellingExTax) * 100) : 0;
  const recommendedLotProfitExTax = Math.round(unitGrossProfitExTax * recServings);

  const familiarizeUnits =
    hasTrial && unitGrossProfitExTax > 0 ? Math.ceil(trialBurdenExTax / unitGrossProfitExTax) : 0;
  const familiarizeWeeksAt3PerDay =
    familiarizeUnits > 0 ? Math.max(1, Math.round(familiarizeUnits / 21)) : 0;

  return {
    initialTrialTotalTaxIncl,
    firstLotTotalTaxIncl,
    initialGrandTotalTaxIncl: initialTrialTotalTaxIncl + firstLotTotalTaxIncl,
    unitCostExTaxRecommended: Math.round(unitCostExTaxRecommended),
    unitGrossProfitExTax: Math.round(unitGrossProfitExTax),
    storeGrossMarginPercent,
    recommendedLotProfitExTax,
    familiarizeUnits,
    familiarizeWeeksAt3PerDay,
    servingUnitLabel: "皿",
    recommendedLotLabel: "12L（2L×6本・約144皿分）",
  };
}
