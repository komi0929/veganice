"use client";

import React, {
  useActionState,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ChangeEvent,
} from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { submitContact, type ContactState } from "../actions/contact";
import {
  lookupAddressByZipDigits,
  mergeZipPrefixIntoAddress,
  normalizeDomesticPhone,
  normalizePostalCode,
} from "@/app/lib/addressPhoneHelper";
import SampleFlavorPicker from "./SampleFlavorPicker";
import { SampleShippingConfirmModal, SampleShippingNotice } from "./SampleShippingConfirmModal";
import {
  summarizeSampleFlavorsFromForm,
  validateSampleBeforeConfirm,
} from "@/app/lib/sampleShippingHelper";

const initialState: ContactState = {
  success: false,
  message: "",
};

type FormType = "sample" | "inquiry";

const NOTE_CHIPS = [
  { label: "＋ 食後のデザート検討", text: "お食事・コースの食後デザートとして検討しています。" },
  {
    label: "＋ ドーナツ・焼き菓子に添えたい",
    text: "ドーナツや焼き菓子に添える（挟む）アイスとして検討しています。",
  },
  {
    label: "＋ 持ち帰りカップ・オリジナル商品も知りたい",
    text: "持ち帰り用の100mlカップや、オリジナル天面シールのカップ（OEM）も知りたいです。",
  },
  {
    label: "＋ 原材料・基準の確認",
    text: "ベースミルクの種類やアルコール有無など、原材料の詳細も確認したいです。",
  },
] as const;

const emptySubscribe = () => () => {};
const getLocationSearchSnapshot = () => window.location.search;
const getServerLocationSearchSnapshot = () => "";
const getClientHydrated = () => true;
const getServerHydrated = () => false;

function createRequestId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `req_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContact, initialState);
  const [activeTab, setActiveTab] = useState<FormType>("sample");

  const searchString = useSyncExternalStore(
    emptySubscribe,
    getLocationSearchSnapshot,
    getServerLocationSearchSnapshot
  );
  const isHydrated = useSyncExternalStore(emptySubscribe, getClientHydrated, getServerHydrated);

  const queryParams = new URLSearchParams(searchString);
  const customerToken = queryParams.get("c") ?? "";
  const prefillStore = queryParams.get("store") ?? "";
  const prefillName = queryParams.get("name") ?? "";
  const prefillEmail = queryParams.get("email") ?? "";
  const prefillPhone = queryParams.get("phone") ?? "";
  const channelTag = queryParams.get("s") ?? "";
  const initTabQuery = queryParams.get("tab");
  const resolvedSource = channelTag
    ? `home:${channelTag}:${activeTab}`.slice(0, 80)
    : `home:${activeTab}`;

  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [address, setAddress] = useState("");
  const [receiveNote, setReceiveNote] = useState("");
  const [notesValue, setNotesValue] = useState("");
  const [messageValue, setMessageValue] = useState("");

  const [prevSuccess, setPrevSuccess] = useState(false);
  const [submissionEpoch, setSubmissionEpoch] = useState(0);
  if (state.success !== prevSuccess) {
    setPrevSuccess(state.success);
    if (state.success) {
      setSubmissionEpoch((n) => n + 1);
    }
  }

  const activeRequestId = useMemo(
    () => (isHydrated ? createRequestId() : ""),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isHydrated, submissionEpoch]
  );

  const errorBannerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const confirmedSubmitRef = useRef(false);
  const lastLookedUpZip = useRef<string>("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [precheckError, setPrecheckError] = useState<string | null>(null);
  const [sampleSummaryForModal, setSampleSummaryForModal] = useState("おまかせ6個");

  const [prevSearch, setPrevSearch] = useState<string>("");
  if (searchString !== prevSearch) {
    setPrevSearch(searchString);
    if (initTabQuery === "inquiry") {
      setActiveTab("inquiry");
    }
    if (prefillStore && !companyName) setCompanyName(prefillStore);
    if (prefillName && !contactName) setContactName(prefillName);
    if (prefillEmail && !email) setEmail(prefillEmail);
    if (prefillPhone && !phone) {
      setPhone(normalizeDomesticPhone(prefillPhone) || prefillPhone);
    }
  }

  useEffect(() => {
    const tok = customerToken.trim();
    if (!tok || tok.length < 16 || tok.startsWith("lead:") || /^IG:|^SS-/i.test(tok)) return;
    let cancelled = false;
    const rpcBase = process.env.NEXT_PUBLIC_SUPABASE_URL
      ? `${process.env.NEXT_PUBLIC_SUPABASE_URL.replace(/\/$/, "")}/rest/v1/rpc`
      : "https://bnvudcxlvldrpilhcirr.supabase.co/rest/v1/rpc";
    const pubKey =
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      "sb_publishable_6OSjYRgADIH8kYj4Jsi66A_WzFxvIRD";

    void fetch(`${rpcBase}/get_oem_prefill_by_token`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: pubKey },
      body: JSON.stringify({ p_token: tok }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            store_name?: string | null;
            contact_name?: string | null;
            email?: string | null;
            phone?: string | null;
          } | null
        ) => {
          if (cancelled || !data) return;
          if (data.store_name) setCompanyName((prev) => prev || String(data.store_name));
          if (data.contact_name) setContactName((prev) => prev || String(data.contact_name));
          if (data.email) setEmail((prev) => prev || String(data.email));
          if (data.phone) {
            const p = normalizeDomesticPhone(String(data.phone)) || String(data.phone);
            setPhone((prev) => prev || p);
          }
        }
      )
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [customerToken]);

  useEffect(() => {
    if (!state.success && state.message && errorBannerRef.current) {
      errorBannerRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [state]);

  const handleFormAction = (fd: FormData) => {
    if (!fd.get("requestId")) {
      fd.set("requestId", activeRequestId || createRequestId());
    }
    formAction(fd);
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (activeTab !== "sample") return;
    if (confirmedSubmitRef.current) {
      confirmedSubmitRef.current = false;
      return;
    }
    e.preventDefault();
    const err = validateSampleBeforeConfirm({
      companyName,
      contactName,
      email,
      phone,
      postalCode,
      address,
    });
    if (err) {
      setPrecheckError(err);
      requestAnimationFrame(() => {
        errorBannerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      return;
    }
    setPrecheckError(null);
    setSampleSummaryForModal(summarizeSampleFlavorsFromForm(formRef.current));
    setConfirmOpen(true);
  };

  const handleConfirmSampleSubmit = () => {
    confirmedSubmitRef.current = true;
    setConfirmOpen(false);
    formRef.current?.requestSubmit();
  };

  const handlePhoneBlur = () => {
    const normalized = normalizeDomesticPhone(phone);
    if (normalized && normalized !== phone) {
      setPhone(normalized);
    }
  };

  const handlePostalCodeBlur = () => {
    const { formatted } = normalizePostalCode(postalCode);
    if (formatted && formatted !== postalCode) {
      setPostalCode(formatted);
    }
  };

  const handlePostalCodeChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setPostalCode(val);
    const { digits } = normalizePostalCode(val);
    if (digits.length !== 7 || digits === lastLookedUpZip.current) return;
    lastLookedUpZip.current = digits;

    const hit = await lookupAddressByZipDigits(digits);
    if (!hit) return;
    setAddress((prev) => mergeZipPrefixIntoAddress(prev, hit.prefecture, hit.city, hit.town));
  };

  const appendNoteChip = (snippet: string) => {
    setNotesValue((prev) => {
      if (prev.includes(snippet)) return prev;
      return prev.trim() ? `${prev.trim()}\n${snippet}` : snippet;
    });
  };

  const inputClasses =
    "w-full px-4 py-3.5 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand transition-shadow font-sans text-ink placeholder:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed";

  const errorClass = "border-red-300 focus:border-red-500 focus:ring-red-500";

  if (state.success) {
    return (
      <section id="contact-form" className="bg-bg-white scroll-mt-20 px-5 py-20 md:px-8">
        <div id="sample-form-card" className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl border border-gray-100 bg-white p-10 shadow-sm sm:p-12"
          >
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h2 className="text-ink mb-4 font-serif text-2xl font-bold md:text-3xl">
              {state.formType === "sample"
                ? "サンプルのお申し込みを受け付けました"
                : "送信完了しました"}
            </h2>
            <p className="text-ink-light font-sans text-base leading-relaxed whitespace-pre-line">
              {state.message}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 border-t border-gray-100 pt-5 font-sans text-xs font-bold">
              <Link
                href="/wholesale"
                className="text-ink hover:text-brand rounded-full border border-gray-200 bg-[#fafaf8] px-4 py-2 transition-colors"
              >
                業務用バルク・100mlカップの条件一覧を見る →
              </Link>
              <Link
                href="/oem/plan?src=home_thanks"
                className="text-brand hover:bg-brand/10 rounded-full border border-emerald-200 bg-emerald-50/50 px-4 py-2 transition-colors"
              >
                天面シール支給・オリジナル開発（OEM）を見る →
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact-form" className="bg-bg-white scroll-mt-20 px-5 py-14 md:px-8 md:py-20">
      <span id="flow" className="-mt-20 block pt-20" aria-hidden="true" />
      <div className="mx-auto mb-7 max-w-3xl md:text-center">
        <p className="text-brand mb-2 font-sans text-xs font-bold tracking-wider uppercase">
          Free Sample
        </p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-ink mb-3 font-serif text-2xl font-bold sm:text-3xl md:text-4xl"
        >
          まずは6個、お店で味をお確かめください。
        </motion.h2>
        <div className="mt-3 flex flex-wrap gap-2 md:justify-center">
          <span className="text-ink inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-[#fafaf8] px-3 py-1 font-sans text-xs font-bold">
            <span className="text-brand">①</span> 6個無料サンプルをご試食（冷凍便送料のみ着払い）
          </span>
          <span className="text-ink inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-[#fafaf8] px-3 py-1 font-sans text-xs font-bold">
            <span className="text-brand">②</span> ご納得後に4L〜味を選んで注文
          </span>
        </div>
      </div>

      <motion.div
        id="sample-form-card"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="mx-auto max-w-3xl scroll-mt-20 rounded-2xl border border-gray-100 bg-white shadow-sm"
      >
        {/* タブ切り替え */}
        <div className="flex border-b border-gray-100" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "sample"}
            onClick={() => setActiveTab("sample")}
            className={`flex-1 cursor-pointer px-6 py-4 font-sans text-sm font-bold transition-colors ${
              activeTab === "sample"
                ? "text-brand border-brand border-b-2 bg-white"
                : "text-ink-light hover:text-ink bg-gray-50"
            }`}
          >
            試食サンプル6個を申し込む
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "inquiry"}
            onClick={() => setActiveTab("inquiry")}
            className={`flex-1 cursor-pointer px-6 py-4 font-sans text-sm font-bold transition-colors ${
              activeTab === "inquiry"
                ? "text-brand border-brand border-b-2 bg-white"
                : "text-ink-light hover:text-ink bg-gray-50"
            }`}
          >
            ご相談・お問い合わせ
          </button>
        </div>

        <div className="p-5 sm:p-8 md:p-10">
          {(prefillStore || customerToken) && (
            <div className="bg-brand/10 text-brand mb-6 rounded-2xl px-4 py-3 font-sans text-xs leading-relaxed font-bold">
              {prefillStore ? `${prefillStore} 様、` : ""}
              ご連絡ありがとうございます。お届け先をご入力の上お申し込みください（商品代0円・冷凍便送料のみ着払い）。
            </div>
          )}

          <form
            ref={formRef}
            action={handleFormAction}
            onSubmit={handleFormSubmit}
            aria-label="お問い合わせフォーム"
            className="relative space-y-5"
          >
            <input type="hidden" name="formType" value={activeTab} />
            <input type="hidden" name="source" value={resolvedSource} />
            <input type="hidden" name="requestId" value={activeRequestId} />
            {customerToken && <input type="hidden" name="customerToken" value={customerToken} />}

            <div
              aria-hidden="true"
              className="pointer-events-none fixed -top-[9999px] -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
            >
              <label htmlFor="home-website-url">Website</label>
              <input
                type="text"
                id="home-website-url"
                name="websiteUrl"
                tabIndex={-1}
                autoComplete="off"
                defaultValue=""
              />
            </div>

            {((state.message && !state.success) || precheckError) && (
              <div ref={errorBannerRef} className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
                {precheckError || state.message}
              </div>
            )}

            {activeTab === "sample" && (
              <SampleShippingNotice address={address} postalCode={postalCode} />
            )}

            {/* 共通フィールド: 店舗名・担当者名 */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label
                  htmlFor="companyName"
                  className="text-ink mb-2 block font-sans text-sm font-bold"
                >
                  店舗・施設名{" "}
                  <span className="text-cta border-cta/30 ml-1 rounded border px-1.5 py-0.5 text-[10px]">
                    必須
                  </span>
                </label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  autoComplete="organization"
                  disabled={isPending}
                  className={`${inputClasses} ${state.errors?.companyName ? errorClass : ""}`}
                  placeholder="例：レストラン〇〇 ／ カフェ〇〇 ／ 焼菓子店〇〇"
                />
                {state.errors?.companyName && (
                  <p className="mt-1 text-xs text-red-500">{state.errors.companyName[0]}</p>
                )}
              </div>
              <div>
                <label
                  htmlFor="contactName"
                  className="text-ink mb-2 block font-sans text-sm font-bold"
                >
                  ご担当者名{" "}
                  <span className="text-cta border-cta/30 ml-1 rounded border px-1.5 py-0.5 text-[10px]">
                    必須
                  </span>
                </label>
                <input
                  type="text"
                  id="contactName"
                  name="contactName"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  autoComplete="name"
                  disabled={isPending}
                  className={`${inputClasses} ${state.errors?.contactName ? errorClass : ""}`}
                  placeholder="山田 太郎"
                />
                {state.errors?.contactName && (
                  <p className="mt-1 text-xs text-red-500">{state.errors.contactName[0]}</p>
                )}
              </div>
            </div>

            {/* 共通フィールド: メール・電話 */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="email" className="text-ink mb-2 block font-sans text-sm font-bold">
                  メールアドレス{" "}
                  <span className="text-cta border-cta/30 ml-1 rounded border px-1.5 py-0.5 text-[10px]">
                    必須
                  </span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  inputMode="email"
                  disabled={isPending}
                  className={`${inputClasses} ${state.errors?.email ? errorClass : ""}`}
                  placeholder="example@shop.jp"
                />
                {state.errors?.email && (
                  <p className="mt-1 text-xs text-red-500">{state.errors.email[0]}</p>
                )}
              </div>
              <div>
                <label htmlFor="phone" className="text-ink mb-2 block font-sans text-sm font-bold">
                  {activeTab === "sample" ? "電話番号（配送伝票用）" : "折り返し先の電話番号"}{" "}
                  {activeTab === "sample" ? (
                    <span className="text-cta border-cta/30 ml-1 rounded border px-1.5 py-0.5 text-[10px]">
                      必須
                    </span>
                  ) : (
                    <span className="ml-1 rounded border border-gray-200 px-1.5 py-0.5 text-[10px] text-gray-400">
                      任意
                    </span>
                  )}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  autoComplete="tel"
                  inputMode="tel"
                  onBlur={handlePhoneBlur}
                  disabled={isPending}
                  className={`${inputClasses} ${state.errors?.phone ? errorClass : ""}`}
                  placeholder="090-1234-5678"
                />
                {state.errors?.phone && (
                  <p className="mt-1 text-xs text-red-500">{state.errors.phone[0]}</p>
                )}
              </div>
            </div>

            {/* ── サンプル申込：送付先（タブ切替でも状態を保持） ── */}
            <div
              className={
                activeTab === "sample"
                  ? "space-y-5 rounded-xl border border-gray-100 bg-gray-50/50 p-4 sm:p-6"
                  : "hidden"
              }
            >
              <div className="grid grid-cols-1 gap-5 md:grid-cols-[11rem_1fr]">
                <div>
                  <label
                    htmlFor="postalCode"
                    className="text-ink mb-2 block font-sans text-sm font-bold"
                  >
                    〒 郵便番号{" "}
                    <span className="text-cta border-cta/30 ml-1 rounded border px-1.5 py-0.5 text-[10px]">
                      必須
                    </span>
                  </label>
                  <input
                    type="text"
                    id="postalCode"
                    name="postalCode"
                    value={postalCode}
                    autoComplete="postal-code"
                    onChange={handlePostalCodeChange}
                    onBlur={handlePostalCodeBlur}
                    disabled={isPending || activeTab !== "sample"}
                    className={`${inputClasses} ${state.errors?.postalCode ? errorClass : ""}`}
                    placeholder="810-0022"
                    inputMode="numeric"
                  />
                  {state.errors?.postalCode && (
                    <p className="mt-1 text-xs text-red-500">{state.errors.postalCode[0]}</p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="address"
                    className="text-ink mb-2 block font-sans text-sm font-bold"
                  >
                    お届け先ご住所{" "}
                    <span className="text-cta border-cta/30 ml-1 rounded border px-1.5 py-0.5 text-[10px]">
                      必須
                    </span>
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    autoComplete="street-address"
                    disabled={isPending || activeTab !== "sample"}
                    className={`${inputClasses} ${state.errors?.address ? errorClass : ""}`}
                    placeholder="都道府県・市区町村・番地・建物名"
                  />
                  {state.errors?.address && (
                    <p className="mt-1 text-xs text-red-500">{state.errors.address[0]}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="receiveNote"
                  className="text-ink mb-2 block font-sans text-sm font-bold"
                >
                  受取時の連絡事項{" "}
                  <span className="ml-1 rounded border border-gray-200 px-1.5 py-0.5 text-[10px] text-gray-400">
                    任意
                  </span>
                </label>
                <input
                  type="text"
                  id="receiveNote"
                  name="receiveNote"
                  value={receiveNote}
                  onChange={(e) => setReceiveNote(e.target.value)}
                  disabled={isPending || activeTab !== "sample"}
                  className={inputClasses}
                  placeholder="例：火曜定休・午前中受取希望・厨房口納品など"
                />
              </div>

              <SampleFlavorPicker
                disabled={isPending || activeTab !== "sample"}
                error={state.errors?.sampleFlavors}
              />

              <div>
                <label
                  htmlFor="notes"
                  className="text-ink mb-1.5 block font-sans text-sm font-bold"
                >
                  お店の業態・試したい使い方・確認したい点{" "}
                  <span className="ml-1 rounded border border-gray-200 px-1.5 py-0.5 text-[10px] text-gray-400">
                    任意
                  </span>
                </label>
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {NOTE_CHIPS.map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={() => appendNoteChip(chip.text)}
                      className="hover:border-brand hover:text-brand cursor-pointer rounded-full border border-gray-200 bg-white px-2.5 py-1 font-sans text-[11px] font-bold text-gray-600 transition-colors"
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
                <textarea
                  id="notes"
                  name="notes"
                  value={notesValue}
                  onChange={(e) => setNotesValue(e.target.value)}
                  disabled={isPending || activeTab !== "sample"}
                  rows={2}
                  className={`${inputClasses} resize-none`}
                  placeholder="例：カフェ・焼き菓子店です。お菓子の添えアイスや100mlカップ販売も検討しています。"
                />
              </div>
            </div>

            {/* ── お問い合わせ：メッセージ（タブ切替でも状態を保持） ── */}
            <div className={activeTab === "inquiry" ? "block" : "hidden"}>
              <label htmlFor="message" className="text-ink mb-2 block font-sans text-sm font-bold">
                ご相談内容{" "}
                <span className="text-cta border-cta/30 ml-1 rounded border px-1.5 py-0.5 text-[10px]">
                  必須
                </span>
              </label>
              <textarea
                id="message"
                name="message"
                value={messageValue}
                onChange={(e) => setMessageValue(e.target.value)}
                disabled={isPending || activeTab !== "inquiry"}
                rows={5}
                className={`${inputClasses} resize-none ${state.errors?.message ? errorClass : ""}`}
                placeholder="卸価格や100mlカップ・オリジナル天面シール、原材料のご質問など、お気軽にご記入ください。"
              />
              {state.errors?.message && (
                <p className="mt-1 text-xs text-red-500">{state.errors.message[0]}</p>
              )}
            </div>

            {/* 送信ボタン */}
            <div className="space-y-3 pt-2 text-center">
              {activeTab === "sample" && (
                <SampleShippingNotice address={address} postalCode={postalCode} compact />
              )}
              <button
                type="submit"
                disabled={isPending}
                className={`bg-cta hover:bg-cta-hover inline-flex w-full cursor-pointer items-center justify-center rounded-full px-10 py-4 font-sans text-base font-bold text-white shadow-sm transition-all md:w-auto md:text-lg ${
                  isPending ? "cursor-wait opacity-70" : "animate-breathe hover:shadow-md"
                }`}
              >
                {isPending
                  ? "送信中..."
                  : activeTab === "sample"
                    ? "入力内容・着払い送料を確認して申し込む →"
                    : "相談内容を送る →"}
              </button>
              <p
                className={`font-sans text-xs leading-relaxed ${
                  activeTab === "sample" ? "font-bold text-amber-900" : "text-ink-muted"
                }`}
              >
                {activeTab === "sample"
                  ? "※次の確認画面で着払い送料をご確認のうえ、お申し込み確定となります（商品代0円・原則翌営業日発送 ※年内は12/31まで、年明けは1/3より発送）"
                  : "通常2〜3営業日以内にメールにてご返信いたします"}
              </p>
            </div>
          </form>

          <SampleShippingConfirmModal
            open={confirmOpen}
            summary={{
              companyName,
              contactName,
              email,
              phone,
              postalCode,
              address,
              receiveNote,
              sampleSummary: sampleSummaryForModal,
            }}
            isPending={isPending}
            onCancel={() => setConfirmOpen(false)}
            onConfirm={handleConfirmSampleSubmit}
          />

          {/* LINE CTA */}
          <div className="mt-6 border-t border-gray-100 pt-6 text-center">
            <p className="text-ink-light font-sans text-xs">公式LINEからのご質問も承っております</p>
            <a
              href="https://lin.ee/OnsWAWw2"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-2 rounded-full bg-[#06C755] px-6 py-2.5 font-sans text-sm font-bold text-white shadow-sm transition-all hover:bg-[#05b34c]"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
              </svg>
              LINEで相談する
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
