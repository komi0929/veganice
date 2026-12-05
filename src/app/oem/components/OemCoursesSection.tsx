"use client";

import Image from "next/image";
import Link from "next/link";
import { PRICING_CONSTANTS, type OemCourseId } from "../data/oemSpecs";
import { dispatchOemIntent, type OemSelectableFormat } from "../lib/oemInteraction";

export default function OemCoursesSection() {
  const selectPlan = (courseId: OemCourseId, formatId: OemSelectableFormat) => {
    dispatchOemIntent({ target: "contact", tab: "oem", courseId, formatId });
  };

  return (
    <section id="courses" className="scroll-mt-16 bg-[#f7f3ec] py-16 sm:py-22">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <h2 className="text-ink font-serif text-2xl leading-snug font-bold tracking-[-0.02em] sm:text-3xl">
            目的とご予算に合わせて、2つの作り方から選べます。
          </h2>
          <p className="text-ink-muted mt-2.5 text-xs sm:text-sm">
            どちらも定期ノルマなし・納品月末締め翌月末の請求書払い
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7">
          {/* ── プラン①：オリジナルデザインのカップアイスをつくる ── */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white">
            <div className="relative aspect-[16/10] w-full bg-[#faf8f4]">
              <Image
                src="/images/cup_seal_houjicha_real.jpg"
                alt="オリジナルデザインの丸シールを貼った100mlカップアイス"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 480px"
              />
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="text-brand text-xs font-bold">プラン①｜一番手軽・試作なし</p>
              <h3 className="text-ink mt-1.5 font-serif text-xl leading-snug font-bold sm:text-2xl">
                オリジナルデザインのカップアイスをつくる
              </h3>

              <div className="mt-5 border-y border-stone-100 py-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-ink-muted text-xs font-bold">初期開発費</span>
                  <span className="text-brand text-3xl font-bold tabular-nums">0円</span>
                </div>
                <p className="text-ink mt-1.5 text-sm font-bold tabular-nums">
                  100mlカップ 1味 60個から（1個 税別 {PRICING_CONSTANTS.cupOemPriceExTax}円）
                </p>
              </div>

              <p className="text-ink-light mt-4 text-xs leading-[1.8] sm:text-sm">
                人気の定番11フレーバーから味を選び、フタにオリジナルデザインの丸シールを貼って仕上げます。試作なしで一番手軽に自社ブランドのカップアイスを作れます（側面の食品表示ラベルは当社で作成・貼付します）。
              </p>

              <div className="mt-auto pt-6">
                <button
                  type="button"
                  onClick={() => selectPlan("seal_only", "cup")}
                  className="bg-brand hover:bg-brand-dark min-h-12 w-full cursor-pointer rounded-full px-6 py-3 text-sm font-bold text-white transition-colors"
                >
                  プラン①で相談・見積りする
                </button>
              </div>
            </div>
          </article>

          {/* ── プラン②：こだわりの食材で専用フレーバーをつくる ── */}
          <article className="border-brand flex flex-col overflow-hidden rounded-2xl border-2 bg-white">
            <div className="relative aspect-[16/10] w-full bg-[#faf8f4]">
              <Image
                src="/images/strawberry_harvest_ac.jpg"
                alt="果物やお茶などこだわりの食材からつくる専用フレーバー"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 480px"
              />
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="text-brand text-xs font-bold">
                プラン②｜2案食べ比べ試作つき・カップも業務用も対応
              </p>
              <h3 className="text-ink mt-1.5 font-serif text-xl leading-snug font-bold sm:text-2xl">
                こだわりの食材で専用フレーバーをつくる
              </h3>

              <div className="mt-5 border-y border-stone-100 py-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-ink-muted text-xs font-bold">試作開発費</span>
                  <span className="text-brand text-3xl font-bold tabular-nums">税別 30,000円</span>
                </div>
                <p className="text-ink mt-1.5 text-sm font-bold tabular-nums">
                  100mlカップ 60個から（税別 {PRICING_CONSTANTS.cupOemPriceExTax}円／個）または{" "}
                  <span className="whitespace-nowrap">業務用2Lバルク</span> 3本＝6Lから（2L 税別{" "}
                  {PRICING_CONSTANTS.bulk2LPriceExTax.toLocaleString("ja-JP")}円／本）
                </p>
              </div>

              <p className="text-ink-light mt-4 text-xs leading-[1.8] sm:text-sm">
                果物・お茶・コーヒーなど、ご支給いただいた食材から専用レシピを開発します。完成したアイスは、販売用の個食カップでも、店内で盛り付ける業務用バルクでも注文できます。
              </p>

              <div className="mt-auto pt-6">
                <button
                  type="button"
                  onClick={() => selectPlan("custom_recipe", "both")}
                  className="bg-cta hover:bg-cta-hover min-h-12 w-full cursor-pointer rounded-full px-6 py-3 text-sm font-bold text-white transition-colors"
                >
                  プラン②で相談・見積りする
                </button>
              </div>
            </div>
          </article>
        </div>

        <p className="text-ink-light mt-6 text-center text-xs sm:text-sm">
          オリジナル加工なしでそのまま仕入れられる
          <Link
            href="/wholesale"
            className="text-brand mx-1 font-bold underline underline-offset-4"
          >
            定番11フレーバーの業務用卸（最小4L〜）
          </Link>
          もございます。
        </p>
      </div>
    </section>
  );
}
