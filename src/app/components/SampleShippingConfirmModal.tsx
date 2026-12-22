"use client";

import { useEffect, useState } from "react";
import { SHIPPING_REGIONS } from "@/app/oem/data/oemSpecs";
import { resolveSampleShippingRegion } from "@/app/lib/sampleShippingHelper";

interface SampleShippingNoticeProps {
  address?: string;
  postalCode?: string;
  compact?: boolean;
}

/**
 * サンプル請求フォーム内（上部・送信ボタン前）に配置する、
 * 「着払い送料＝お客様ご負担」を見落とさないための強調案内ボックス
 */
export function SampleShippingNotice({
  address,
  postalCode,
  compact = false,
}: SampleShippingNoticeProps) {
  const matchedRegion = resolveSampleShippingRegion(address, postalCode);

  return (
    <div
      role="note"
      aria-label="サンプル送料（着払い）のご案内"
      className={`rounded-2xl border-2 border-amber-400/90 bg-amber-50/90 text-left ${
        compact ? "p-3.5 sm:p-4" : "p-4 sm:p-5"
      }`}
    >
      <div className="flex items-start gap-2.5">
        <span
          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-600 text-xs font-extrabold text-white"
          aria-hidden="true"
        >
          !
        </span>
        <div className="min-w-0 flex-1 space-y-1.5 font-sans">
          <p className="text-[13px] leading-snug font-extrabold text-amber-950 sm:text-sm">
            【必ずご確認ください】送料はお客様ご負担（着払い）です
          </p>
          <p className="text-xs leading-relaxed text-amber-950/90">
            試食サンプル6個の<strong>商品代は無料（0円）</strong>ですが、
            <strong>
              ヤマト運輸クール冷凍便（福岡発・60サイズ）の送料は着払いにてお客様にご負担
            </strong>
            いただいております（お受け取り時に配送ドライバーへお支払いください）。
          </p>

          {matchedRegion ? (
            <div className="rounded-xl border border-amber-300 bg-white px-3 py-2 text-xs text-amber-950">
              <span className="font-bold">
                ご入力のお届け先（{matchedRegion.label}）の着払い送料目安：
              </span>
              <span className="ml-1 text-sm font-extrabold text-amber-900 tabular-nums">
                税込 {matchedRegion.sampleCodSize60.toLocaleString()}円
              </span>
            </div>
          ) : (
            <div className="rounded-xl border border-amber-200/90 bg-white/90 px-3 py-2">
              <p className="mb-1.5 text-[11px] font-bold text-amber-950">
                地域別の着払い送料目安（福岡発・60サイズ・税込）
              </p>
              <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] text-amber-950 sm:grid-cols-3">
                {SHIPPING_REGIONS.map((r) => (
                  <div key={r.key} className="flex items-center justify-between gap-1">
                    <span className="text-amber-900/80">{r.label}</span>
                    <span className="font-bold tabular-nums">
                      {r.sampleCodSize60.toLocaleString()}円
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <p className="text-[11px] leading-relaxed font-bold text-amber-900/90">
            ※年末年始の発送スケジュール：12月26日（土）〜1月4日（月）は発送休止期間となります（12月25日以降のお申し込み分は、1月5日（火）より順次発送いたします）。
          </p>
        </div>
      </div>
    </div>
  );
}

export interface SampleConfirmSummary {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  postalCode: string;
  address: string;
  receiveNote?: string;
  sampleSummary: string;
}

interface SampleShippingConfirmModalProps {
  open: boolean;
  summary: SampleConfirmSummary;
  isPending: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

/**
 * サンプル本申し込み前の念押し確認ポップアップ
 * ・着払い送料（お客様ご負担）と該当地域の送料目安を明示
 * ・了承チェックボックスにチェックを入れないと確定ボタンを押せない仕様
 */
export function SampleShippingConfirmModal(props: SampleShippingConfirmModalProps) {
  if (!props.open) return null;
  return <SampleShippingConfirmModalInner {...props} />;
}

function SampleShippingConfirmModalInner({
  summary,
  isPending,
  onCancel,
  onConfirm,
}: SampleShippingConfirmModalProps) {
  const [agreed, setAgreed] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isPending) {
        onCancel();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isPending, onCancel]);

  const matchedRegion = resolveSampleShippingRegion(summary.address, summary.postalCode);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sample-confirm-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isPending) {
          onCancel();
        }
      }}
    >
      <div className="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-3 border-b border-gray-100 pb-3.5">
          <div>
            <p className="font-sans text-[11px] font-bold tracking-wider text-amber-700">
              お申し込み前の最終確認
            </p>
            <h3
              id="sample-confirm-modal-title"
              className="text-ink mt-0.5 font-sans text-lg font-extrabold sm:text-xl"
            >
              着払い送料をご確認のうえ確定してください
            </h3>
          </div>
          <button
            type="button"
            onClick={onCancel}
            disabled={isPending}
            aria-label="閉じる"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gray-100 text-sm font-bold text-gray-500 transition-colors hover:bg-gray-200 disabled:opacity-50"
          >
            ✕
          </button>
        </div>

        {/* 着払い送料の念押しボックス */}
        <div className="mt-4 rounded-2xl border-2 border-amber-500 bg-amber-50 p-4 font-sans">
          <p className="text-sm leading-snug font-extrabold text-amber-950">
            送料はお客様ご負担（着払い）となっております
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-amber-950">
            サンプル商品代は0円ですが、<strong>ヤマト運輸クール冷凍便の送料はお客様のご負担</strong>
            となります。お受け取り時に配送ドライバーへ送料をお支払いください。
            <strong>あらかじめご了承のうえ、お申し込みください。</strong>
          </p>

          {matchedRegion ? (
            <div className="mt-3 rounded-xl border border-amber-300 bg-white px-3.5 py-2.5 text-amber-950">
              <p className="text-[11px] font-bold text-amber-800">
                お届け先エリア（{matchedRegion.label}）の着払い送料目安
              </p>
              <p className="mt-0.5 text-base font-extrabold tabular-nums">
                税込 {matchedRegion.sampleCodSize60.toLocaleString()}円
                <span className="ml-1.5 text-xs font-normal text-amber-900/80">
                  （福岡発・60サイズ）
                </span>
              </p>
            </div>
          ) : (
            <div className="mt-3 rounded-xl border border-amber-300 bg-white px-3 py-2 text-[11px] text-amber-950">
              <p className="font-bold">福岡発・60サイズ クール冷凍便 着払い送料目安（税込）</p>
              <p className="mt-1 leading-relaxed">
                九州・中国 1,215円 ／ 四国・関西 1,335円 ／ 中部・北陸 1,465円 ／ 関東・信越 1,735円
                ／ 東北 2,035円 ／ 北海道 2,615円 ／ 沖縄 1,595円
              </p>
            </div>
          )}
        </div>

        {/* 入力内容の確認 */}
        <dl className="mt-4 divide-y divide-gray-100 rounded-2xl border border-gray-200 bg-[#fafaf8] px-4 py-2 font-sans text-xs">
          <div className="flex justify-between gap-3 py-2">
            <dt className="text-ink-muted shrink-0 font-bold">お店・施設名</dt>
            <dd className="text-ink text-right font-bold">{summary.companyName}</dd>
          </div>
          <div className="flex justify-between gap-3 py-2">
            <dt className="text-ink-muted shrink-0 font-bold">ご担当者名</dt>
            <dd className="text-ink text-right">{summary.contactName}</dd>
          </div>
          <div className="flex justify-between gap-3 py-2">
            <dt className="text-ink-muted shrink-0 font-bold">お届け先</dt>
            <dd className="text-ink text-right">
              〒{summary.postalCode} {summary.address}
            </dd>
          </div>
          <div className="flex justify-between gap-3 py-2">
            <dt className="text-ink-muted shrink-0 font-bold">電話番号</dt>
            <dd className="text-ink text-right tabular-nums">{summary.phone}</dd>
          </div>
          <div className="flex justify-between gap-3 py-2">
            <dt className="text-ink-muted shrink-0 font-bold">サンプルの味</dt>
            <dd className="text-ink text-right">{summary.sampleSummary}</dd>
          </div>
          {summary.receiveNote ? (
            <div className="flex justify-between gap-3 py-2">
              <dt className="text-ink-muted shrink-0 font-bold">受取連絡事項</dt>
              <dd className="text-ink text-right">{summary.receiveNote}</dd>
            </div>
          ) : null}
        </dl>

        {/* 念押し同意チェックボックス */}
        <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-2xl border-2 border-gray-200 bg-white p-3.5 font-sans transition-colors has-[:checked]:border-emerald-600 has-[:checked]:bg-emerald-50/60">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            disabled={isPending}
            className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-emerald-700"
          />
          <span className="text-ink text-xs leading-relaxed font-bold sm:text-[13px]">
            送料（ヤマト運輸クール冷凍便・着払い）はお客様負担であることを確認し、了承のうえサンプルを申し込みます。
          </span>
        </label>

        {/* アクションボタン */}
        <div className="mt-5 flex flex-col-reverse gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={onCancel}
            disabled={isPending}
            className="text-ink flex-1 cursor-pointer rounded-full border border-gray-300 bg-white px-5 py-3.5 font-sans text-sm font-bold transition-colors hover:bg-gray-50 disabled:opacity-50"
          >
            戻って修正する
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={!agreed || isPending}
            className={`flex-[1.5] rounded-full px-5 py-3.5 font-sans text-sm font-bold text-white transition-all ${
              agreed && !isPending
                ? "bg-cta hover:bg-cta-hover cursor-pointer shadow-[0_6px_20px_rgba(212,112,143,0.35)]"
                : "cursor-not-allowed bg-gray-300 text-gray-500"
            }`}
          >
            {isPending ? "送信中…" : "了承してサンプルを申し込む（確定）"}
          </button>
        </div>
      </div>
    </div>
  );
}
