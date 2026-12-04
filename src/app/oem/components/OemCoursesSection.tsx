"use client";

import Image from "next/image";
import Link from "next/link";
import { Calculator, Check, Download } from "lucide-react";
import { LID_STICKER_SPEC, PRICING_CONSTANTS, type OemCourseId } from "../data/oemSpecs";
import { dispatchOemIntent } from "../lib/oemInteraction";

const OVERVIEW_ROWS = [
  {
    label: "向いている用途",
    plan1: "店頭テイクアウト・売店お土産・周年ギフトを手軽にPB化したい",
    plan2: "お店の果物・お茶・珈琲で、看板デザートや専用商品を作りたい",
    std: "まずは既存11種を店内皿盛りデザートとして少量導入したい",
  },
  {
    label: "初期の開発・試作費",
    plan1: "¥0（試作不要）",
    plan2: "税別 ¥30,000 ＋ 試作実費",
    std: "¥0",
  },
  {
    label: "容器と卸単価（税別）",
    plan1: "100mlカップ：¥286／個（税込目安¥309・シール支給15円引後）",
    plan2: "100mlカップ：¥286／個 または 2Lバルク：¥4,000／本（両方注文可）",
    std: "1Lバルク：¥2,000 ／ 2Lバルク：¥4,000（100ml自社ラベル品は¥300）",
  },
  {
    label: "最小ロット・箱目安",
    plan1: "1味 60個単位（100サイズ1箱に最大120個・120個推奨）",
    plan2: "カップ：1味 60個単位 ／ 2Lバルク：1味 3本（6L）単位",
    std: "バルク合計 4L〜（味の組み合わせ自由）",
  },
  {
    label: "お店にご用意いただくもの",
    plan1: "天面丸シール（正円φ72mm）のみ印刷・ご支給（側面表示は当社貼付）",
    plan2: "主役素材（卵・乳・小麦なし規格書確認）＋ カップ時は丸シール",
    std: "なし（専用Webページからいつでも発注可能）",
  },
  {
    label: "納期・契約・お支払い",
    plan1: "シール到着後 約2〜3週間 ／ 定期発注の縛りなし ／ 翌月末請求書払い",
    plan2: "初回ご提案2〜3営業日・納品最短約1か月 ／ 定期縛りなし ／ 翌月末請求書払い",
    std: "通常5営業日前後で発送 ／ 定期縛りなし ／ 翌月末請求書払い",
  },
] as const;

export default function OemCoursesSection() {
  const selectPlanForConsult = (courseId: OemCourseId, formatId?: "cup" | "bulk" | "both") => {
    dispatchOemIntent({ target: "contact", tab: "oem", courseId, formatId });
  };

  const selectPlanForSimulator = (courseId: OemCourseId) => {
    dispatchOemIntent({ target: "simulator", courseId });
  };

  return (
    <section id="courses" className="bg-bg-white scroll-mt-16 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-brand mb-1.5 inline-flex items-center gap-2 text-xs font-bold tracking-wide">
          <span className="bg-brand inline-block h-px w-5" aria-hidden="true" />
          30秒でわかる全体像と料金プラン
        </p>
        <h2 className="text-ink text-2xl leading-snug font-bold tracking-tight sm:text-3xl">
          OEMは「①フタだけ変える（¥0）」か「②お店の素材で作る（税別¥3万）」の2択です。
        </h2>
        <p className="text-ink-light mt-2 text-xs leading-relaxed sm:text-sm">
          どのプランも<strong>定期発注のノルマ・契約期間の縛りはありません</strong>
          。試作費・量産代金ともに<strong>納品月の月末締め・翌月末請求書払い（銀行振込）</strong>
          です。
        </p>

        {/* 1画面で違いがわかる全体比較表（OEM2プラン＋定番卸） */}
        <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-2xs">
          <table className="w-full min-w-[44rem] border-collapse text-left text-xs leading-relaxed">
            <thead>
              <tr className="border-b border-gray-200 bg-[#f7f3ec]">
                <th scope="col" className="w-[17%] p-3.5 font-bold text-gray-700">
                  比較項目
                </th>
                <th scope="col" className="w-[28%] border-l border-gray-200 bg-white p-3.5">
                  <span className="text-brand block text-[11px] font-bold">
                    OEM プラン①｜一番手軽
                  </span>
                  <span className="text-ink text-sm font-bold">フタだけお店ロゴ（¥0）</span>
                </th>
                <th scope="col" className="bg-brand/6 w-[30%] border-l border-gray-200 p-3.5">
                  <span className="text-cta block text-[11px] font-bold">
                    OEM プラン②｜カップもバルクも
                  </span>
                  <span className="text-ink text-sm font-bold">お店の素材でオリジナル開発</span>
                </th>
                <th scope="col" className="w-[25%] border-l border-gray-200 p-3.5">
                  <span className="block text-[11px] font-bold text-gray-500">
                    参考｜すぐ皿盛り導入なら
                  </span>
                  <span className="text-ink text-sm font-bold">定番フレーバー業務用卸</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {OVERVIEW_ROWS.map((row) => (
                <tr key={row.label} className="align-top">
                  <th scope="row" className="bg-[#fafaf8] p-3.5 font-bold text-gray-700">
                    {row.label}
                  </th>
                  <td className="border-l border-gray-100 p-3.5 font-medium text-gray-800">
                    {row.plan1}
                  </td>
                  <td className="bg-brand/3 border-l border-gray-100 p-3.5 font-medium text-gray-900">
                    {row.plan2}
                  </td>
                  <td className="border-l border-gray-100 p-3.5 text-gray-600">{row.std}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 2プラン詳細カード */}
        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* ── プラン①：フタだけお店ロゴ（5カラム幅） ── */}
          <article className="flex flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-2xs lg:col-span-5">
            <div className="relative grid h-44 w-full grid-cols-2 border-b border-gray-100 bg-[#faf8f4]">
              <div className="relative h-full w-full border-r border-gray-100">
                <Image
                  src="/images/cup_seal_houjicha_real.jpg"
                  alt="100mlホワイトカップと天面丸シール付きフタ（ほうじ茶）"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 240px"
                />
              </div>
              <div className="relative h-full w-full">
                <Image
                  src="/images/cup_seal_choco_real.jpg"
                  alt="100mlホワイトカップと天面丸シール付きフタ（ショコラ）"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 240px"
                />
              </div>
              <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-gray-800 shadow-2xs">
                定番11種から選択・お店ロゴ丸シール
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <span className="self-start rounded-full bg-gray-100 px-3 py-1 text-xs font-bold text-gray-700">
                プラン ①｜一番かんたん
              </span>
              <h3 className="text-ink mt-2.5 text-xl leading-snug font-bold">
                フタだけお店ロゴにする
              </h3>

              <div className="mt-3 rounded-2xl bg-[#f7f3ec] px-4 py-3">
                <span className="text-ink-muted block text-xs">初期の試作・開発費</span>
                <p className="text-brand mt-0.5 text-3xl font-bold">¥0</p>
                <span className="text-ink-light text-xs">
                  試作なし・60個（商品代税込18,540円＋送料）から開始
                </span>
              </div>

              <p className="text-ink-light mt-3 text-xs leading-relaxed sm:text-[13px]">
                定番11種から味を選び、<strong>フタ丸シール（φ72mm）だけお店ロゴ</strong>
                でご支給いただくプランです。側面の法定一括表示は当社で作成・貼付します。
              </p>

              <div className="mt-3.5 rounded-2xl border border-gray-200/90 bg-[#fafaf8] p-3">
                <div className="flex items-center gap-3">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-white">
                    <Image
                      src="/images/gelato_cup_tower.jpg"
                      alt="100ml個食カップ"
                      fill
                      className="object-cover"
                      sizes="44px"
                    />
                  </div>
                  <div className="text-xs">
                    <p className="text-ink font-bold">
                      100mlカップ：税別 ¥{PRICING_CONSTANTS.cupOemPriceExTax}／個
                    </p>
                    <p className="text-ink-light">
                      1味 60個単位（税込目安 ¥{PRICING_CONSTANTS.cupOemPriceTaxIncl}
                      ・シール支給分税込15円引）
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                <a
                  href={LID_STICKER_SPEC.guidePdfHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand border-brand/30 hover:bg-brand/8 inline-flex items-center gap-1 rounded-full border bg-[#fafaf8] px-2.5 py-1 text-[11px] font-bold transition-colors"
                >
                  <Download className="h-3 w-3 shrink-0" aria-hidden="true" />
                  作成ガイドPDF（φ72mm）
                </a>
                <a
                  href={LID_STICKER_SPEC.aiTemplateHref}
                  download
                  className="text-brand border-brand/30 hover:bg-brand/8 inline-flex items-center gap-1 rounded-full border bg-[#fafaf8] px-2.5 py-1 text-[11px] font-bold transition-colors"
                >
                  <Download className="h-3 w-3 shrink-0" aria-hidden="true" />
                  {LID_STICKER_SPEC.aiTemplateLabel}
                </a>
              </div>

              <p className="text-ink-muted mt-2.5 text-[11px] leading-relaxed">
                ※定番味の店内皿盛り用バルクは
                <Link href="/wholesale" className="text-brand ml-1 font-bold underline">
                  定番卸（4L〜）
                </Link>
                からご注文いただけます。
              </p>

              <div className="mt-auto pt-4">
                <button
                  type="button"
                  onClick={() => selectPlanForConsult("seal_only", "cup")}
                  className="bg-brand hover:bg-brand-dark min-h-11 w-full cursor-pointer rounded-full px-4 py-2.5 text-sm font-bold text-white transition-colors"
                >
                  プラン①（開発費0円）で相談・見積り依頼 →
                </button>
                <button
                  type="button"
                  onClick={() => selectPlanForSimulator("seal_only")}
                  className="text-ink-muted hover:text-brand mt-2 flex w-full cursor-pointer items-center justify-center gap-1 py-1 text-xs font-medium transition-colors"
                >
                  <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>送料込の初期総額・利益を試算する</span>
                </button>
              </div>
            </div>
          </article>

          {/* ── プラン②：3万円でオリジナル開発（7カラム幅） ── */}
          <article className="border-brand/55 ring-brand/15 flex flex-col overflow-hidden rounded-3xl border bg-white shadow-sm ring-2 lg:col-span-7">
            <div className="relative grid h-44 w-full grid-cols-2 border-b border-gray-100 bg-white">
              <div className="relative h-full w-full border-r border-gray-100">
                <Image
                  src="/images/strawberry_harvest_ac.jpg"
                  alt="果樹園で収穫された完熟いちご素材"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 30vw"
                />
              </div>
              <div className="relative h-full w-full">
                <Image
                  src="/images/tea_leaves_ac.jpg"
                  alt="香り高い日本茶の茶葉素材"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 30vw"
                />
              </div>

              <span className="bg-cta absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-bold text-white shadow-2xs">
                おすすめ｜カップも2Lバルクも両方OK
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <span className="bg-brand/10 text-brand self-start rounded-full px-3 py-1 text-xs font-bold">
                プラン ②｜完全オリジナル開発
              </span>
              <h3 className="text-ink mt-2.5 text-xl leading-snug font-bold sm:text-2xl">
                お店の素材でオリジナルアイスをつくる
              </h3>

              <div className="mt-3 rounded-2xl bg-[#f7f3ec] px-4 py-3 sm:flex sm:items-baseline sm:justify-between">
                <div>
                  <span className="text-ink-muted block text-xs font-bold">初期の試作開発費</span>
                  <p className="text-brand mt-0.5 text-3xl font-bold">税別 ¥30,000</p>
                </div>
                <span className="text-ink-light mt-1 block text-xs sm:mt-0 sm:text-right">
                  ＋試作実費（材料 税別1,500円＋資材 税別200円＋60サイズ送料）
                  <br />
                  （A/B 2種×各3個食べ比べ ／ 2回戦目まで追加開発費0円）
                </span>
              </div>

              <p className="text-ink-light mt-3 text-xs leading-relaxed sm:text-[13.5px]">
                果物・お茶・焙煎珈琲などお店の素材（卵・乳・小麦を含まないもの）から専用レシピを開発。完成後はどちらの形態でもご注文いただけます。
              </p>

              <div className="border-brand/25 bg-brand/4 mt-3.5 rounded-2xl border p-3.5">
                <p className="text-brand flex items-center gap-1.5 text-xs font-bold">
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  用途に合わせて両方・どちらでも納品OK（定番11種との混載注文も可）
                </p>

                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div className="flex items-center gap-2.5 rounded-xl bg-white p-2.5 shadow-2xs">
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                      <Image
                        src="/images/bulk_2l.jpg"
                        alt="業務用2Lバルク"
                        fill
                        className="object-cover"
                        sizes="44px"
                      />
                    </div>
                    <div className="text-xs">
                      <span className="text-brand block text-[10.5px] font-bold">店内皿盛りに</span>
                      <p className="text-ink font-bold">
                        2Lバルク：税別 ¥{PRICING_CONSTANTS.bulk2LPriceExTax.toLocaleString("ja-JP")}
                      </p>
                      <p className="text-ink-muted text-[11px]">最小 6L（3本）単位・シール不要</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-xl bg-white p-2.5 shadow-2xs">
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                      <Image
                        src="/images/hero_white_cups_real.jpg"
                        alt="100ml個食カップ"
                        fill
                        className="object-cover"
                        sizes="44px"
                      />
                    </div>
                    <div className="text-xs">
                      <span className="text-brand block text-[10.5px] font-bold">
                        店頭物販・ギフトに
                      </span>
                      <p className="text-ink font-bold">
                        100mlカップ：税別 ¥{PRICING_CONSTANTS.cupOemPriceExTax}／個
                      </p>
                      <p className="text-ink-muted text-[11px]">
                        最小 60個単位（税込目安 ¥{PRICING_CONSTANTS.cupOemPriceTaxIncl}）
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-4">
                <button
                  type="button"
                  onClick={() => selectPlanForConsult("custom_recipe", "both")}
                  className="bg-cta hover:bg-cta-hover min-h-11 w-full cursor-pointer rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-2xs transition-colors"
                >
                  プラン②（オリジナル開発）で無料相談する →
                </button>
                <button
                  type="button"
                  onClick={() => selectPlanForSimulator("custom_recipe")}
                  className="text-ink-muted hover:text-brand mt-2 flex w-full cursor-pointer items-center justify-center gap-1 py-1 text-xs font-medium transition-colors"
                >
                  <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>カップ・バルクの利益を試算する</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
