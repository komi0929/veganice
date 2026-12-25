"use client";

import {
  useActionState,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ChangeEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import { submitContact, type ContactState } from "@/app/actions/contact";
import type { SampleFlavorName } from "@/app/components/SampleFlavorPicker";
import { WHOLESALE_FACTS } from "@/app/data/wholesaleFacts";
import {
  lookupAddressByZipDigits,
  mergeZipPrefixIntoAddress,
  normalizeDomesticPhone,
  normalizePostalCode,
} from "@/app/lib/addressPhoneHelper";
import WholesaleSamplePicker from "./WholesaleSamplePicker";
import {
  SampleShippingConfirmModal,
  SampleShippingNotice,
} from "@/app/components/SampleShippingConfirmModal";
import {
  summarizeSampleFlavorsFromForm,
  validateSampleBeforeConfirm,
} from "@/app/lib/sampleShippingHelper";

const initialState: ContactState = {
  success: false,
  message: "",
};

type FormTab = "sample" | "inquiry";

const inputClasses =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 font-sans text-base text-ink placeholder:text-gray-300 transition-shadow focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none disabled:cursor-not-allowed disabled:opacity-50";
const errorClasses = "border-red-300 focus:border-red-500 focus:ring-red-500";

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string[];
  hint?: string;
  children: ReactNode;
}

function Field({ id, label, required = false, error, hint, children }: FieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="text-ink mb-1.5 flex items-center gap-2 font-sans text-sm font-bold"
      >
        {label}
        {required ? (
          <span className="bg-cta rounded px-1.5 py-0.5 text-[10px] text-white">必須</span>
        ) : (
          <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[10px] text-gray-500">任意</span>
        )}
      </label>
      {hint ? <p className="text-ink-muted mb-1.5 font-sans text-xs">{hint}</p> : null}
      {children}
      {error ? <p className="mt-1 font-sans text-xs text-red-500">{error[0]}</p> : null}
    </div>
  );
}

function LineIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
    </svg>
  );
}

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

export interface WholesaleContactCardProps {
  source: "hotel" | "cafe" | "wholesale" | "inbound" | "retail";
  companyLabel: string;
  companyPlaceholder: string;
  contactNameLabel?: string;
  emailPlaceholder: string;
  addressPlaceholder: string;
  deliveryDescription?: string;
  deliveryNotePlaceholder: string;
  notesLabel: string;
  notesPlaceholder: string;
  inquiryPlaceholder: string;
  presetTitle: string;
  presetDescription: string;
  presetFlavors: readonly SampleFlavorName[];
}

export default function WholesaleContactCard({
  source,
  companyLabel,
  companyPlaceholder,
  contactNameLabel = "ご担当者名",
  emailPlaceholder,
  addressPlaceholder,
  deliveryNotePlaceholder,
  notesLabel,
  notesPlaceholder,
  inquiryPlaceholder,
  presetTitle,
  presetDescription,
  presetFlavors,
}: WholesaleContactCardProps) {
  const [state, formAction, isPending] = useActionState(submitContact, initialState);
  const [activeTab, setActiveTab] = useState<FormTab>("sample");

  const searchString = useSyncExternalStore(
    emptySubscribe,
    getLocationSearchSnapshot,
    getServerLocationSearchSnapshot
  );
  const isHydrated = useSyncExternalStore(emptySubscribe, getClientHydrated, getServerHydrated);

  const queryParams = new URLSearchParams(searchString);
  const customerToken = queryParams.get("c") ?? "";
  const prospectQuery = queryParams.get("p") ?? "";
  const prefillStore = queryParams.get("store") ?? "";
  const prefillName = queryParams.get("name") ?? "";
  const prefillEmail = queryParams.get("email") ?? "";
  const prefillPhone = queryParams.get("phone") ?? "";
  const channelTag = queryParams.get("s") ?? "";
  const initTabQuery = queryParams.get("tab");

  const [resolvedProspectCode, setResolvedProspectCode] = useState("");
  const [resolvedIgHandle, setResolvedIgHandle] = useState("");
  const activeProspectTag =
    resolvedProspectCode ||
    (/^P-\d{4,7}$/i.test(prospectQuery.trim()) ? prospectQuery.trim().toUpperCase() : "");
  const effectiveCustomerToken =
    customerToken || (resolvedIgHandle ? `IG:${resolvedIgHandle}` : "");
  const resolvedSource = [source, channelTag, activeProspectTag, activeTab]
    .filter(Boolean)
    .join(":")
    .slice(0, 80);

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
    const pKey =
      prospectQuery.trim() ||
      (/^P-\d{4,7}$|^IG:[A-Za-z0-9._]{2,30}$/i.test(customerToken.trim())
        ? customerToken.trim()
        : "");
    if (!pKey) return;
    let cancelled = false;
    const rpcBase = process.env.NEXT_PUBLIC_SUPABASE_URL
      ? `${process.env.NEXT_PUBLIC_SUPABASE_URL.replace(/\/$/, "")}/rest/v1/rpc`
      : "https://bnvudcxlvldrpilhcirr.supabase.co/rest/v1/rpc";
    const pubKey =
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      "sb_publishable_6OSjYRgADIH8kYj4Jsi66A_WzFxvIRD";

    void fetch(`${rpcBase}/get_prospect_prefill_by_code`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: pubKey },
      body: JSON.stringify({ p_code: pKey }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            prospect_code?: string | null;
            store_name?: string | null;
            phone?: string | null;
            address_hint?: string | null;
            ig_handle?: string | null;
          } | null
        ) => {
          if (cancelled || !data) return;
          if (data.prospect_code) setResolvedProspectCode(String(data.prospect_code));
          if (data.ig_handle) setResolvedIgHandle(String(data.ig_handle));
          if (data.store_name) setCompanyName((prev) => prev || String(data.store_name));
          if (data.phone) {
            const p = normalizeDomesticPhone(String(data.phone)) || String(data.phone);
            setPhone((prev) => prev || p);
          }
          if (data.address_hint) {
            const hint = String(data.address_hint).trim();
            if (hint) setAddress((prev) => prev || hint);
          }
        }
      )
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [prospectQuery, customerToken]);

  const noteChips =
    source === "cafe"
      ? [
          {
            label: "＋ ドーナツ・焼き菓子に添えたい",
            text: "ドーナツや焼き菓子に添える（挟む）アイスとして検討しています。",
          },
          {
            label: "＋ フロート・パフェに",
            text: "ドリンクフロートやパフェ用のアイスとして検討しています。",
          },
          {
            label: "＋ 持ち帰りカップ・オリジナル商品も知りたい",
            text: "持ち帰り用の100mlカップや、オリジナル天面シールのカップ（OEM）も知りたいです。",
          },
          {
            label: "＋ 原材料・基準の確認",
            text: "ベースミルクの種類やアルコール有無など、原材料の詳細も確認したいです。",
          },
        ]
      : source === "inbound"
        ? [
            {
              label: "＋ パフェ・甘味・フロートに",
              text: "パフェや甘味、ドリンクフロートに足す植物性アイスとして検討しています。",
            },
            {
              label: "＋ 最中・和菓子・焼き菓子添えに",
              text: "最中や和菓子、焼き菓子に添えるアイス（または単品）として検討しています。",
            },
            {
              label: "＋ 海外のお客様向けの選択肢に",
              text: "海外のお客様（ヴィーガン・乳製品不使用など）にも選んでいただける一品として検討しています。",
            },
            {
              label: "＋ 持ち帰りカップ・オリジナル商品も知りたい",
              text: "食べ歩き・持ち帰り用の100mlカップや、オリジナル天面シールのカップ（OEM）も知りたいです。",
            },
          ]
        : source === "hotel"
          ? [
              {
                label: "＋ 会席・コースの食後デザートに",
                text: "夕食の会席やコース料理の食後デザートとして検討しています。",
              },
              {
                label: "＋ 海外宿泊客・食制限対応に",
                text: "海外のお客様（ヴィーガン・GF）や乳卵小麦アレルギー対応として検討しています。",
              },
              {
                label: "＋ アルコール由来原料を味ごとに確認したい",
                text: "アルコール由来の原料などについて、味ごとに個別確認したいです。",
              },
              {
                label: "＋ 客室・売店用カップ・オリジナル商品も知りたい",
                text: "客室・売店用の100mlカップや、オリジナル天面シールのカップ（OEM）・地元の素材でつくる味も知りたいです。",
              },
            ]
          : source === "retail"
            ? [
                {
                  label: "＋ 冷凍ケースで販売したい",
                  text: "店頭の冷凍ケースで、100mlカップの販売を検討しています。",
                },
                {
                  label: "＋ 海外のお客様向けに",
                  text: "海外のお客様にも選んでいただける商品として検討しています。",
                },
                {
                  label: "＋ オリジナル天面シールも知りたい",
                  text: "オリジナル天面シールのカップ（OEM）についても知りたいです。",
                },
              ]
            : [
                {
                  label: "＋ 業務用バルク（4L〜）検討",
                  text: "店内提供用の1L・2Lバルクを検討しています。",
                },
                {
                  label: "＋ 100mlカップ（60個〜）検討",
                  text: "テイクアウト・物販用の100ml個食カップを検討しています。",
                },
                {
                  label: "＋ オリジナル商品も知りたい",
                  text: "オリジナル天面シールのカップ（OEM）についても知りたいです。",
                },
              ];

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

  if (state.success) {
    return (
      <div
        id="sample-form-card"
        className="scroll-mt-20 rounded-3xl border border-stone-200/80 bg-white p-8 text-center shadow-xs sm:p-10"
      >
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-600">
          ✓
        </div>
        <h3 className="text-ink text-xl font-bold">
          {state.formType === "sample" ? "お申し込みありがとうございます" : "送信しました"}
        </h3>
        <p className="text-ink-light mt-3 font-sans text-[15px] leading-relaxed whitespace-pre-line">
          {state.message}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5 border-t border-gray-100 pt-5 font-sans text-xs font-bold">
          {source !== "wholesale" && source !== "retail" && (
            <Link
              href="/wholesale"
              className="text-ink hover:text-brand rounded-full border border-gray-200 bg-[#fafaf8] px-4 py-2 transition-colors"
            >
              業務用バルク・100mlカップの条件一覧を見る →
            </Link>
          )}
          {source !== "retail" && (
            <Link
              href={`/oem/plan?src=${source}_thanks`}
              className="text-brand hover:bg-brand/10 rounded-full border border-emerald-200 bg-emerald-50/50 px-4 py-2 transition-colors"
            >
              オリジナル商品（OEM）の案内を見る →
            </Link>
          )}
        </div>
      </div>
    );
  }

  const tabClass = (tab: FormTab) =>
    `flex-1 cursor-pointer rounded-full py-2.5 font-sans text-sm font-bold transition-colors ${
      activeTab === tab ? "bg-white text-ink shadow-2xs" : "text-ink-muted hover:text-ink"
    }`;

  return (
    <div
      id="sample-form-card"
      className="scroll-mt-20 rounded-3xl border border-stone-200/80 bg-white p-5 shadow-xs sm:p-8"
    >
      {(prefillStore || customerToken || activeProspectTag) && (
        <div className="bg-brand/10 text-brand mb-4 rounded-2xl px-4 py-3 font-sans text-xs leading-relaxed font-bold">
          {companyName || prefillStore ? `${companyName || prefillStore} 様、` : ""}
          ご連絡ありがとうございます。お届け先をご入力の上お申し込みください（商品代0円・冷凍便送料のみ着払い）。
        </div>
      )}

      <div className="flex rounded-full bg-gray-100 p-1" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "sample"}
          onClick={() => setActiveTab("sample")}
          className={tabClass("sample")}
        >
          試食サンプル6個を申し込む
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "inquiry"}
          onClick={() => setActiveTab("inquiry")}
          className={tabClass("inquiry")}
        >
          相談・問い合わせ
        </button>
      </div>

      <form
        ref={formRef}
        action={handleFormAction}
        onSubmit={handleFormSubmit}
        aria-label="お問い合わせフォーム"
        className="relative mt-5 space-y-4"
      >
        <input type="hidden" name="formType" value={activeTab} />
        <input type="hidden" name="source" value={resolvedSource} />
        <input type="hidden" name="requestId" value={activeRequestId} />
        {effectiveCustomerToken ? (
          <input type="hidden" name="customerToken" value={effectiveCustomerToken} />
        ) : null}
        {activeProspectTag ? (
          <input type="hidden" name="prospectCode" value={activeProspectTag} />
        ) : null}
        {resolvedIgHandle ? <input type="hidden" name="igHandle" value={resolvedIgHandle} /> : null}

        <div
          aria-hidden="true"
          className="pointer-events-none fixed -top-[9999px] -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
        >
          <label htmlFor={`${source}-website-url`}>Website</label>
          <input
            type="text"
            id={`${source}-website-url`}
            name="websiteUrl"
            tabIndex={-1}
            autoComplete="off"
            defaultValue=""
          />
        </div>

        {(state.message && !state.success) || precheckError ? (
          <div
            ref={errorBannerRef}
            className="rounded-xl bg-red-50 p-4 font-sans text-sm text-red-600"
          >
            {precheckError || state.message}
          </div>
        ) : null}

        {activeTab === "sample" ? (
          <SampleShippingNotice address={address} postalCode={postalCode} />
        ) : null}

        <Field id="companyName" label={companyLabel} required error={state.errors?.companyName}>
          <input
            type="text"
            id="companyName"
            name="companyName"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            autoComplete="organization"
            disabled={isPending}
            className={`${inputClasses} ${state.errors?.companyName ? errorClasses : ""}`}
            placeholder={companyPlaceholder}
          />
        </Field>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            id="contactName"
            label={contactNameLabel}
            required
            error={state.errors?.contactName}
          >
            <input
              type="text"
              id="contactName"
              name="contactName"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              autoComplete="name"
              disabled={isPending}
              className={`${inputClasses} ${state.errors?.contactName ? errorClasses : ""}`}
              placeholder="山田 太郎"
            />
          </Field>

          <Field
            id="phone"
            label={activeTab === "sample" ? "電話番号（配送伝票用）" : "折り返し先の電話番号"}
            required={activeTab === "sample"}
            error={state.errors?.phone}
          >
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
              className={`${inputClasses} ${state.errors?.phone ? errorClasses : ""}`}
              placeholder="092-231-0677"
            />
          </Field>
        </div>

        <Field id="email" label="メールアドレス" required error={state.errors?.email}>
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            inputMode="email"
            disabled={isPending}
            className={`${inputClasses} ${state.errors?.email ? errorClasses : ""}`}
            placeholder={emailPlaceholder}
          />
        </Field>

        <div className={activeTab === "sample" ? "space-y-4" : "hidden"}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-[10rem_1fr]">
            <Field id="postalCode" label="郵便番号" required error={state.errors?.postalCode}>
              <input
                type="text"
                id="postalCode"
                name="postalCode"
                value={postalCode}
                autoComplete="postal-code"
                inputMode="numeric"
                onChange={handlePostalCodeChange}
                onBlur={handlePostalCodeBlur}
                disabled={isPending || activeTab !== "sample"}
                className={`${inputClasses} ${state.errors?.postalCode ? errorClasses : ""}`}
                placeholder="810-0022"
              />
            </Field>

            <Field id="address" label="お届け先の住所" required error={state.errors?.address}>
              <input
                type="text"
                id="address"
                name="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                autoComplete="street-address"
                disabled={isPending || activeTab !== "sample"}
                className={`${inputClasses} ${state.errors?.address ? errorClasses : ""}`}
                placeholder={addressPlaceholder}
              />
            </Field>
          </div>

          <Field id="receiveNote" label="受取時の連絡事項">
            <input
              type="text"
              id="receiveNote"
              name="receiveNote"
              value={receiveNote}
              onChange={(e) => setReceiveNote(e.target.value)}
              disabled={isPending || activeTab !== "sample"}
              className={inputClasses}
              placeholder={deliveryNotePlaceholder}
            />
          </Field>

          <WholesaleSamplePicker
            disabled={isPending || activeTab !== "sample"}
            error={state.errors?.sampleFlavors}
            presetTitle={presetTitle}
            presetDescription={presetDescription}
            presetFlavors={presetFlavors}
          />

          <Field
            id="notes"
            label={notesLabel}
            hint="タップで記入例が入ります。原材料や基準のご質問もこちらへどうぞ。"
          >
            <div className="mb-2 flex flex-wrap gap-1.5">
              {noteChips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => appendNoteChip(chip.text)}
                  className="hover:border-brand hover:text-brand cursor-pointer rounded-full border border-gray-200 bg-[#fafaf8] px-2.5 py-1 font-sans text-[11px] font-bold text-gray-600 transition-colors"
                >
                  {chip.label}
                </button>
              ))}
            </div>
            <textarea
              id="notes"
              name="notes"
              rows={2}
              value={notesValue}
              onChange={(e) => setNotesValue(e.target.value)}
              disabled={isPending || activeTab !== "sample"}
              className={`${inputClasses} resize-none`}
              placeholder={notesPlaceholder}
            />
          </Field>
        </div>

        <div className={activeTab === "inquiry" ? "block" : "hidden"}>
          <Field id="message" label="ご相談内容" required error={state.errors?.message}>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={messageValue}
              onChange={(e) => setMessageValue(e.target.value)}
              disabled={isPending || activeTab !== "inquiry"}
              className={`${inputClasses} resize-none ${state.errors?.message ? errorClasses : ""}`}
              placeholder={inquiryPlaceholder}
            />
          </Field>
        </div>

        <div className="space-y-3 pt-2">
          {activeTab === "sample" ? (
            <SampleShippingNotice address={address} postalCode={postalCode} compact />
          ) : null}
          <button
            type="submit"
            disabled={isPending}
            className={`bg-cta hover:bg-cta-hover w-full cursor-pointer rounded-full py-4 font-sans text-base font-bold text-white shadow-[0_6px_20px_rgba(212,112,143,0.3)] transition-colors ${
              isPending ? "cursor-wait opacity-70" : ""
            }`}
          >
            {isPending
              ? "送信中…"
              : activeTab === "sample"
                ? "入力内容・着払い送料を確認して申し込む →"
                : "相談内容を送る →"}
          </button>
          <p
            className={`text-center font-sans text-xs leading-relaxed ${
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

      <div className="mt-5 border-t border-gray-100 pt-5 text-center">
        <p className="text-ink-light font-sans text-xs">公式LINEからのご質問も承っております</p>
        <a
          href={WHOLESALE_FACTS.lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2.5 inline-flex items-center gap-2 rounded-full bg-[#06C755] px-6 py-2.5 font-sans text-sm font-bold text-white transition-colors hover:bg-[#05b34c]"
        >
          <LineIcon />
          LINEで相談する
        </a>
      </div>
    </div>
  );
}
