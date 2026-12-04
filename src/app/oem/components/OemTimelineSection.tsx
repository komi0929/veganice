"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  MessageSquareText,
  FlaskConical,
  FileCheck2,
  Truck,
  ArrowRight,
  Download,
} from "lucide-react";
import { LID_STICKER_SPEC } from "../data/oemSpecs";

const TIMELINE_STEPS = [
  {
    week: "STEP 1",
    duration: "2〜3営業日",
    icon: MessageSquareText,
    title: "無料相談・専用ご提案ページ発行",
    shortDesc:
      "ご希望を伺い、お見積り・味の方向性案（プラン②は3案）を貴店専用の確認ページでお送りします。",
  },
  {
    week: "STEP 2",
    duration: "約7〜10営業日",
    icon: FlaskConical,
    title: "A/B 2種食べ比べ試作（※プラン②）",
    shortDesc:
      "原材料規格書の確認後、配合違いの2種×各3個（計6個）を発送します（プラン①は試作不要）。",
  },
  {
    week: "STEP 3",
    duration: "約5〜7日",
    icon: FileCheck2,
    title: "味決定・天面丸シールご支給",
    shortDesc:
      "専用フォームで評価確定。カップの場合は.ai型紙で印刷した天面丸シールをご支給いただきます。",
  },
  {
    week: "STEP 4",
    duration: "約7〜14日",
    icon: Truck,
    title: "製造出荷・専用発注ページ開通",
    shortDesc:
      "側面に法定表示ラベルを貼付して全国発送。2回目以降は貴店専用の発注ページから追加注文可能です。",
  },
];

export default function OemTimelineSection() {
  return (
    <section id="specs" className="bg-bg-white scroll-mt-16 py-12 sm:py-18">
      <div className="mx-auto max-w-6xl px-6">
        {/* 実務で必ず聞かれる2大仕様（①丸シール・側面表示 ／ ②持ち込み原料量・規格書） */}
        <div>
          <p className="text-brand mb-1.5 inline-flex items-center gap-2 text-xs font-bold tracking-wide">
            <span className="bg-brand inline-block h-px w-5" aria-hidden="true" />
            事前に確認しておきたい2つの実務仕様
          </p>
          <h2 className="text-ink text-2xl leading-snug font-bold tracking-tight sm:text-3xl">
            丸シール入稿と、持ち込み素材のルール
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* カード1：天面丸シールと側面表示 */}
          <div className="flex flex-col rounded-3xl border border-gray-200 bg-[#faf8f4] p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-white">
                <Image
                  src="/images/cup_seal_choco_real.jpg"
                  alt="天面丸シールを貼った100ml個食カップ実物"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div>
                <span className="text-brand text-xs font-bold">100ml個食カップのラベル分担</span>
                <h3 className="text-ink text-base font-bold sm:text-lg">
                  天面は「お店ロゴ丸シール」、側面は「当社の法定表示」
                </h3>
              </div>
            </div>

            <dl className="mt-4 space-y-2.5 rounded-2xl bg-white p-4 text-xs leading-relaxed">
              <div>
                <dt className="text-ink font-bold">① 天面丸シール（お客様ご支給）</dt>
                <dd className="text-ink-light mt-0.5">
                  仕上がり<strong>{LID_STICKER_SPEC.fullSize}</strong>（東罐興業
                  100ml紙製オーバーキャップ天面用）。結露・剥がれ防止のため「
                  {LID_STICKER_SPEC.material}
                  」を推奨しています。ご発注数＋予備5〜10%（最低＋10枚）を印刷・ご支給ください。
                </dd>
              </div>
              <div className="border-t border-gray-100 pt-2.5">
                <dt className="text-ink font-bold">
                  ② カップ側面の法定一括表示ラベル（当社作成・貼付）
                </dt>
                <dd className="text-ink-light mt-0.5">
                  食品表示法に基づく一括表示（名称：氷菓、原材料名、内容量：100ml、保存方法、製造所、アレルゲン、栄養成分）は当社で作成し側面に貼付します。天面シールに法定表示を入れる必要はありません。
                </dd>
              </div>
            </dl>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={LID_STICKER_SPEC.guidePdfHref}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand hover:bg-brand-dark inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white transition-colors"
              >
                <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {LID_STICKER_SPEC.guidePdfLabel}
              </a>
              <a
                href={LID_STICKER_SPEC.aiTemplateHref}
                download
                className="text-brand border-brand/35 hover:bg-brand/8 inline-flex items-center gap-1.5 rounded-full border bg-white px-4 py-2 text-xs font-bold transition-colors"
              >
                <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {LID_STICKER_SPEC.aiTemplateLabel}
              </a>
            </div>
          </div>

          {/* カード2：持ち込み素材の必要量と安全確認 */}
          <div className="flex flex-col rounded-3xl border border-gray-200 bg-[#faf8f4] p-5 sm:p-6">
            <div>
              <span className="text-brand text-xs font-bold">
                プラン②（オリジナル開発）の素材条件
              </span>
              <h3 className="text-ink mt-0.5 text-base font-bold sm:text-lg">
                果実・茶葉の必要原料量目安と、アレルゲン事前確認
              </h3>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-gray-200/80 bg-white">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f7f3ec]">
                  <tr>
                    <th scope="col" className="p-2.5 font-bold">
                      工程（1味あたり）
                    </th>
                    <th scope="col" className="p-2.5 font-bold">
                      果実ピューレ・果汁
                    </th>
                    <th scope="col" className="p-2.5 font-bold">
                      茶葉・珈琲粉末
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <th scope="row" className="p-2.5 font-bold text-gray-800">
                      初回試作（1.5L＝6個）
                    </th>
                    <td className="p-2.5">約 400〜800g</td>
                    <td className="p-2.5">約 40〜90g</td>
                  </tr>
                  <tr>
                    <th scope="row" className="p-2.5 font-bold text-gray-800">
                      量産最小（60個／6L）
                    </th>
                    <td className="p-2.5">約 1.8〜3.2kg</td>
                    <td className="p-2.5">約 180〜360g</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-ink-light mt-3.5 text-xs leading-relaxed">
              <strong className="text-ink">お預かり素材の安全条件：</strong>
              専用工房の安全を守るため、
              <strong>素材そのもの及び一次加工ラインに「卵・乳・小麦」を含まないこと</strong>
              を事前に原材料規格書等で確認できた素材のみお受けしております（アーモンド・くるみ・ピスタチオ等のナッツ類は対応可）。主役素材は原則お客様より無償ご支給となります（仕入代行時は別途お見積り）。
            </p>
          </div>
        </div>

        {/* 納品までの4ステップ */}
        <div id="timeline" className="mt-14 scroll-mt-20">
          <div className="text-center">
            <p className="text-brand mb-1.5 text-xs font-bold tracking-wide">
              ご相談から納品・継続発注まで
            </p>
            <h2 className="text-ink text-2xl leading-snug font-bold tracking-tight sm:text-3xl">
              最短約1か月でお届け。2回目以降は専用ページから簡単発注
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-3.5 md:grid-cols-4 md:gap-4">
            {TIMELINE_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.week}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="relative flex flex-col rounded-2xl border border-gray-200/90 bg-[#faf8f4] p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="bg-brand rounded-full px-3 py-0.5 text-xs font-bold text-white">
                      {item.week}
                    </span>
                    <span className="text-brand text-xs font-bold">目安 {item.duration}</span>
                  </div>

                  <div className="mt-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-2xs ring-1 ring-gray-200/70">
                    <Icon className="text-brand h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="text-ink mt-3 text-sm leading-snug font-bold sm:text-base">
                    {item.title}
                  </h3>
                  <p className="text-ink-light mt-1.5 text-xs leading-relaxed">{item.shortDesc}</p>

                  {idx < TIMELINE_STEPS.length - 1 && (
                    <div
                      className="text-brand/40 absolute top-1/2 -right-3 z-10 hidden -translate-y-1/2 rounded-full bg-white p-1 shadow-2xs ring-1 ring-gray-200 md:flex"
                      aria-hidden="true"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          <div className="mt-5 rounded-3xl border border-gray-200 bg-[#f7f3ec] p-5 sm:p-6">
            <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
              <div className="grid grid-cols-2 gap-3 rounded-2xl bg-white p-4 shadow-2xs lg:col-span-5">
                <div className="border-brand/25 bg-brand/5 rounded-xl border p-2.5 text-center">
                  <p className="text-brand text-xs font-bold">パターン A（3個）</p>
                  <p className="text-ink-light mt-1 text-[11px]">例：素材感ストレート設計</p>
                </div>
                <div className="rounded-xl border border-amber-300/60 bg-amber-50/50 p-2.5 text-center">
                  <p className="text-xs font-bold text-amber-900">パターン B（3個）</p>
                  <p className="text-ink-light mt-1 text-[11px]">例：発酵素材のコク深め設計</p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-ink text-sm font-bold sm:text-base">
                  プラン②は「2種類×3個の食べ比べ」＋ 2回戦目まで追加開発費0円で調整OK
                </p>
                <p className="text-ink-light mt-1 text-xs leading-relaxed">
                  都度の試作実費は「原材料費 税別1,500円＋梱包資材費
                  税別200円＋60サイズクール冷凍便送料」のみです（2回戦目まで追加開発費0円、3回戦目以降は調整費
                  税別5,000円＋実費。当社責の製造不良時は無償再試作いたします）。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
