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
    title: "無料相談・お見積りご提案",
    shortDesc:
      "ご希望を伺い、お見積り・味の方向性案（プラン②は3案）をお客様専用の確認ページでご案内します。",
  },
  {
    week: "STEP 2",
    duration: "プラン②のみ",
    icon: FlaskConical,
    title: "A/B 2種食べ比べ試作",
    shortDesc:
      "原材料規格書の確認後、配合違い2種×各3個（計6個）をお届けします（2回戦目まで追加開発費0円）。",
  },
  {
    week: "STEP 3",
    duration: "確定・ご手配",
    icon: FileCheck2,
    title: "味決定・資材ご支給",
    shortDesc:
      "専用ページで味を確定。個食カップの場合は天面丸シールをご支給いただきます（バルクは不要）。",
  },
  {
    week: "STEP 4",
    duration: "最短約1か月〜",
    icon: Truck,
    title: "製造出荷・専用発注ページ開通",
    shortDesc:
      "全国へ冷凍発送。2回目以降はお客様専用の発注ページからスマホ・PCでいつでも追加注文いただけます。",
  },
];

export default function OemTimelineSection() {
  return (
    <section id="specs" className="bg-bg-white scroll-mt-16 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-6">
        {/* 1. ご相談から納品までの4ステップ */}
        <div id="timeline" className="scroll-mt-20">
          <div className="text-center">
            <p className="text-brand mb-1.5 text-xs font-bold tracking-wide">
              ご相談から納品・継続発注まで
            </p>
            <h2 className="text-ink text-2xl leading-snug font-bold tracking-tight sm:text-3xl">
              最短約1か月でお届け。2回目以降は専用ページから簡単発注
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-4 md:gap-4">
            {TIMELINE_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.week}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="relative flex flex-col rounded-2xl border border-gray-200/90 bg-[#faf8f4] p-4 sm:p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="bg-brand rounded-full px-3 py-0.5 text-xs font-bold text-white">
                      {item.week}
                    </span>
                    <span className="text-brand text-xs font-bold">{item.duration}</span>
                  </div>

                  <div className="mt-3.5 flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-2xs ring-1 ring-gray-200/70">
                    <Icon className="text-brand h-4 w-4" aria-hidden="true" />
                  </div>

                  <h3 className="text-ink mt-2.5 text-sm leading-snug font-bold sm:text-[15px]">
                    {item.title}
                  </h3>
                  <p className="text-ink-light mt-1 text-xs leading-relaxed">{item.shortDesc}</p>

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
        </div>

        {/* 2. 事前に確認できる2つの実務仕様（簡潔カード） */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* カード1：持ち込み素材の必要量（プラン②） */}
          <div className="flex flex-col rounded-3xl border border-gray-200 bg-[#faf8f4] p-5 sm:p-6">
            <span className="text-brand text-xs font-bold">
              オリジナル開発（プラン②）の素材目安
            </span>
            <h3 className="text-ink mt-0.5 text-base font-bold sm:text-lg">
              持ち込み原料の必要量と、アレルゲン確認
            </h3>

            <div className="mt-3.5 overflow-hidden rounded-2xl border border-gray-200/80 bg-white">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f7f3ec]">
                  <tr>
                    <th scope="col" className="p-2.5 font-bold">
                      1味あたり
                    </th>
                    <th scope="col" className="p-2.5 font-bold">
                      果実ピューレ・果汁
                    </th>
                    <th scope="col" className="p-2.5 font-bold">
                      茶葉粉末（※珈琲等は個別算出）
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <th scope="row" className="p-2.5 font-bold text-gray-800">
                      試作（1.5L＝6個）
                    </th>
                    <td className="p-2.5">約 400〜800g</td>
                    <td className="p-2.5">約 40〜90g</td>
                  </tr>
                  <tr>
                    <th scope="row" className="p-2.5 font-bold text-gray-800">
                      量産（6L ／ 60個）
                    </th>
                    <td className="p-2.5">約 1.8〜3.2kg</td>
                    <td className="p-2.5">約 180〜360g</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-ink-light mt-3 text-xs leading-relaxed">
              専用工房の安全を守るため、事前に原材料規格書等で
              <strong className="text-ink">
                「素材および加工ラインに卵・乳・小麦を含まないこと」
              </strong>
              を確認できた素材のみお預かりします（ナッツ類は対応可・主役素材は原則無償ご支給）。
            </p>
          </div>

          {/* カード2：100ml個食カップの丸シール仕様 */}
          <div className="flex flex-col rounded-3xl border border-gray-200 bg-[#faf8f4] p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl bg-white">
                <Image
                  src="/images/cup_seal_choco_real.jpg"
                  alt="天面丸シールを貼った100ml個食カップ実物"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <span className="text-brand text-xs font-bold">
                  100ml個食カップをご希望の場合（※2Lバルクは不要）
                </span>
                <h3 className="text-ink text-base font-bold sm:text-lg">
                  天面は「オリジナル丸シール」、側面表示は「当社貼付」
                </h3>
              </div>
            </div>

            <p className="text-ink-light mt-3.5 rounded-2xl bg-white p-3.5 text-xs leading-relaxed">
              お客様には天面用の丸シール（<strong>{LID_STICKER_SPEC.shortSize}</strong>／
              {LID_STICKER_SPEC.material}
              推奨）のみ、ご発注数＋予備5〜10%をご支給いただきます。食品表示法に基づく側面の一括表示ラベルはすべて当社で作成・貼付します。
            </p>

            <div className="mt-auto flex flex-wrap gap-2 pt-3.5">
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
        </div>
      </div>
    </section>
  );
}
