"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Calculator } from "lucide-react";
import { PRICING_CONSTANTS, type OemCourseId } from "../data/oemSpecs";
import { dispatchOemIntent, type OemSelectableFormat } from "../lib/oemInteraction";

export default function OemCoursesSection() {
  const selectPlanForConsult = (courseId: OemCourseId, formatId: OemSelectableFormat) => {
    dispatchOemIntent({ target: "contact", tab: "oem", courseId, formatId });
  };

  const selectPlanForSimulator = (courseId: OemCourseId, formatId?: OemSelectableFormat) => {
    dispatchOemIntent({ target: "simulator", courseId, formatId });
  };

  return (
    <section id="courses" className="bg-bg-white scroll-mt-16 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-brand mb-1.5 text-xs font-bold tracking-wide">
            低コスト・スピーディーに始められる2プラン
          </p>
          <h2 className="text-ink text-2xl leading-snug font-bold tracking-tight sm:text-3xl">
            「こだわりの素材で専用開発」と「開発費0円のロゴカップ」
          </h2>
          <p className="text-ink-muted mt-2 text-xs sm:text-sm">
            定期発注ノルマなし ／ 納品月末締め・翌月末請求書払い ／ 初回ご提案
            2〜3営業日・納品まで最短約1か月
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* ── プラン②：こだわりの素材でオリジナル開発（バルクもカップも両対応） ── */}
          <article className="border-brand/55 ring-brand/15 flex flex-col overflow-hidden rounded-3xl border bg-white shadow-sm ring-2 lg:col-span-7">
            <div className="relative grid h-44 w-full grid-cols-2 border-b border-gray-100 bg-white">
              <div className="relative h-full w-full border-r border-gray-100">
                <Image
                  src="/images/strawberry_harvest_ac.jpg"
                  alt="農園で収穫された完熟いちご素材"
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
                業務用2Lバルクも・100mlカップも両方OK
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <span className="bg-brand/10 text-brand self-start rounded-full px-3 py-1 text-xs font-bold">
                プラン ②｜オリジナルレシピ開発
              </span>
              <h3 className="text-ink mt-2 text-xl leading-snug font-bold sm:text-2xl">
                こだわりの素材（果物・お茶・珈琲など）で
                <span className="whitespace-nowrap">専用アイスをつくる</span>
              </h3>

              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 rounded-2xl bg-[#f7f3ec] px-4 py-3">
                <div>
                  <span className="text-ink-muted block text-xs font-bold">初期の試作開発費</span>
                  <p className="text-brand text-2xl font-bold sm:text-3xl">税別 ¥30,000</p>
                </div>
                <p className="text-ink-light text-xs leading-relaxed sm:text-right">
                  ＋試作実費（材料税別1,500円＋資材税別200円＋60サイズ送料）
                  <br />
                  A/B 2種×各3個食べ比べ ／ 2回戦目まで追加開発費0円
                </p>
              </div>

              <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div className="border-brand/25 bg-brand/4 flex items-center gap-3 rounded-2xl border p-3">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-white">
                    <Image
                      src="/images/bulk_2l.jpg"
                      alt="業務用2Lバルク"
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div className="text-xs">
                    <span className="text-brand block text-[10.5px] font-bold">
                      夕食・ラウンジ・皿盛りに
                    </span>
                    <p className="text-ink font-bold">
                      2Lバルク：税別 ¥{PRICING_CONSTANTS.bulk2LPriceExTax.toLocaleString("ja-JP")}
                      ／本
                    </p>
                    <p className="text-ink-muted text-[11px]">最小 6L（3本）単位・シール不要</p>
                  </div>
                </div>

                <div className="border-brand/25 bg-brand/4 flex items-center gap-3 rounded-2xl border p-3">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-white">
                    <Image
                      src="/images/cup_seal_houjicha_real.jpg"
                      alt="100ml個食カップ"
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div className="text-xs">
                    <span className="text-brand block text-[10.5px] font-bold">
                      売店・客室・EC・ギフトに
                    </span>
                    <p className="text-ink font-bold">
                      100mlカップ：税別 ¥{PRICING_CONSTANTS.cupOemPriceExTax}／個
                    </p>
                    <p className="text-ink-muted text-[11px]">最小 60個単位（丸シールご支給）</p>
                  </div>
                </div>
              </div>

              <ul className="text-ink-light mt-3.5 space-y-1.5 text-xs">
                <li className="flex items-start gap-1.5">
                  <Check className="text-brand mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    農園の果物・地域の特産品・焙煎珈琲などから開発し、
                    <strong>2Lバルクとカップの両方</strong>で発注可能
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <Check className="text-brand mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    卵・乳・小麦を含まない素材（規格書確認）をご支給いただき専用工房で製造
                  </span>
                </li>
              </ul>

              <div className="mt-auto pt-4">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => selectPlanForConsult("custom_recipe", "bulk")}
                    className="bg-cta hover:bg-cta-hover min-h-11 cursor-pointer rounded-full px-4 py-2.5 text-xs font-bold text-white shadow-2xs transition-colors sm:text-sm"
                  >
                    2Lバルク開発を相談する →
                  </button>
                  <button
                    type="button"
                    onClick={() => selectPlanForConsult("custom_recipe", "cup")}
                    className="bg-brand hover:bg-brand-dark min-h-11 cursor-pointer rounded-full px-4 py-2.5 text-xs font-bold text-white shadow-2xs transition-colors sm:text-sm"
                  >
                    個食カップ開発を相談する →
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => selectPlanForSimulator("custom_recipe", "bulk")}
                  className="text-ink-muted hover:text-brand mt-2 flex w-full cursor-pointer items-center justify-center gap-1 py-1 text-xs font-medium transition-colors"
                >
                  <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>バルク・カップの初期総額と粗利を試算する</span>
                </button>
              </div>
            </div>
          </article>

          {/* ── プラン①：0円でオリジナルロゴカップ（5カラム幅） ── */}
          <article className="flex flex-col overflow-hidden rounded-3xl border border-gray-200/90 bg-white shadow-2xs lg:col-span-5">
            <div className="relative h-44 w-full border-b border-gray-100 bg-[#f7f3ec]">
              <Image
                src="/images/cup_seal_houjicha_real.jpg"
                alt="天面丸シールを貼った100ml個食カップ実物"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <span className="bg-brand absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-bold text-white shadow-2xs">
                初期開発費 0円｜素材持ち込み不要
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <span className="bg-brand/10 text-brand self-start rounded-full px-3 py-1 text-xs font-bold">
                プラン ①｜フタだけオリジナルロゴ
              </span>
              <h3 className="text-ink mt-2 text-xl leading-snug font-bold">
                定番11種に、屋号・ブランドの
                <span className="whitespace-nowrap">丸シールを貼る</span>
              </h3>

              <div className="mt-3 rounded-2xl bg-[#f7f3ec] px-4 py-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-ink-muted text-xs font-bold">初期開発費</span>
                  <span className="text-brand text-2xl font-bold sm:text-3xl">¥0</span>
                </div>
                <p className="text-ink mt-1 text-xs font-bold">
                  100mlカップ：税別 ¥{PRICING_CONSTANTS.cupOemPriceExTax}／個（1味60個〜）
                </p>
              </div>

              <ul className="text-ink-light mt-3.5 space-y-2 text-xs leading-relaxed">
                <li className="flex items-start gap-1.5">
                  <Check className="text-brand mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    宿泊施設の客室・売店用やイベント・自社ブランド物販に、
                    <strong>丸シール（正円φ72mm）ご支給だけ</strong>で対応
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <Check className="text-brand mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    側面の法定一括表示ラベルは当社が作成・貼付（1箱120個で送料効率が最適）
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <Check className="text-brand mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    抹茶・UMAMIバニラ・豆乳不使用の果実系など全11種を6個無料サンプルで事前試食OK
                  </span>
                </li>
              </ul>

              <div className="mt-auto pt-4">
                <button
                  type="button"
                  onClick={() => selectPlanForConsult("seal_only", "cup")}
                  className="bg-brand hover:bg-brand-dark min-h-11 w-full cursor-pointer rounded-full px-5 py-2.5 text-xs font-bold text-white shadow-2xs transition-colors sm:text-sm"
                >
                  0円ロゴカップを相談・見積り依頼 →
                </button>
                <button
                  type="button"
                  onClick={() => selectPlanForSimulator("seal_only", "cup")}
                  className="text-ink-muted hover:text-brand mt-2 flex w-full cursor-pointer items-center justify-center gap-1 py-1 text-xs font-medium transition-colors"
                >
                  <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>0円ロゴカップの粗利を試算する</span>
                </button>
              </div>
            </div>
          </article>
        </div>

        {/* 定番業務用卸のスマート1行案内 */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-200/90 bg-[#faf8f4] px-5 py-3.5 text-xs">
          <p className="text-ink-light">
            <strong className="text-ink">ロゴ変更なしの「定番業務用卸」もございます：</strong>
            定番11種の1L・2Lバルクは
            <strong>合計4L〜（1L×4本など味ミックス自由・1L税別2,000円）</strong>
            から都度ご注文いただけます。
          </p>
          <Link
            href="/wholesale"
            className="text-brand shrink-0 font-bold underline underline-offset-4"
          >
            定番業務用卸の詳細を見る →
          </Link>
        </div>
      </div>
    </section>
  );
}
