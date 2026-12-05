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
import { usePathname, useSearchParams } from "next/navigation";
import { ShieldCheck, ChevronDown, Download } from "lucide-react";
import { submitContact, type ContactState } from "@/app/actions/contact";
import {
  lookupAddressByZipDigits,
  mergeZipPrefixIntoAddress,
  normalizeDomesticPhone,
  normalizePostalCode,
} from "@/app/lib/addressPhoneHelper";
import SampleFlavorPicker from "@/app/components/SampleFlavorPicker";
import DeliveryPreferencePicker from "@/app/components/DeliveryPreferencePicker";
import { LID_STICKER_SPEC, SHIPPING_REGIONS, type ShippingRegionKey } from "../data/oemSpecs";
import {
  subscribeOemIntent,
  type OemSelectableCourse,
  type OemSelectableFormat,
} from "../lib/oemInteraction";

const initialState: ContactState = {
  success: false,
  message: "",
};

type OemTab = "oem" | "sample";
type AllergenStatus = "checking" | "free_confirmed" | "contains_or_unknown" | "none_seal_only";

const LINE_URL = "https://lin.ee/OnsWAWw2";

const COURSE_CHOICES: {
  id: OemSelectableCourse;
  title: string;
  badge: string;
}[] = [
  { id: "custom_recipe", title: "② 素材から専用開発", badge: "2Lバルク・カップ両対応" },
  { id: "seal_only", title: "① フタだけロゴ変更", badge: "開発費 ¥0・カップ60個〜" },
  { id: "undecided", title: "まだ迷っている・相談したい", badge: "お見積り・ご提案希望" },
];

const FORMAT_CHOICES: {
  id: OemSelectableFormat;
  label: string;
}[] = [
  { id: "bulk", label: "2L業務用バルク（6L〜）" },
  { id: "cup", label: "100ml個食カップ（60個〜）" },
  { id: "both", label: "両方検討・未定" },
];

const QUICK_MEMO_CHIPS = [
  {
    label: "＋ 0円ロゴカップの見積り希望",
    text: "プラン①（フタだけロゴ変更・開発費0円）でのお見積りと進め方を相談したいです。",
  },
  {
    label: "＋ 海外ゲスト・アレルギー対応で検討",
    text: "海外のお客様（ヴィーガン・GF）や乳・卵・小麦アレルギー対応のデザートとして検討しています。",
  },
  {
    label: "＋ こだわりの果物・特産品で作りたい",
    text: "こだわりの果物・地域素材を使ったオリジナルアイス開発（2Lバルク／カップ）を検討しています。",
  },
  {
    label: "＋ お茶・焙煎珈琲で作りたい",
    text: "茶葉・焙煎珈琲を使ったオリジナルフレーバーを検討しています。",
  },
];

const inputClasses =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-base text-ink placeholder:text-gray-300 transition-shadow focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none disabled:cursor-not-allowed disabled:opacity-50";
const errorClasses = "border-red-300 focus:border-red-500 focus:ring-red-500";

const emptySubscribe = () => () => {};
const getClientHydrated = () => true;
const getServerHydrated = () => false;

function createRequestId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `req_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

function parseInitialCourse(raw: string | null): OemSelectableCourse {
  if (raw === "seal_only" || raw === "custom_recipe" || raw === "undecided") {
    return raw;
  }
  return "undecided";
}

function parseInitialFormat(raw: string | null, course: OemSelectableCourse): OemSelectableFormat {
  if (course === "seal_only") return "cup";
  if (raw === "cup" || raw === "bulk" || raw === "both") return raw;
  return "both";
}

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
      <label htmlFor={id} className="text-ink mb-1.5 flex items-center gap-2 text-sm font-bold">
        {label}
        {required ? (
          <span className="bg-cta rounded px-1.5 py-0.5 text-[11px] text-white">必須</span>
        ) : (
          <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[11px] text-gray-500">任意</span>
        )}
      </label>
      {hint && <p className="text-ink-muted mb-2 text-xs leading-relaxed">{hint}</p>}
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error[0]}</p>}
    </div>
  );
}

export default function OemContactSection() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const prefillStore = searchParams.get("store") ?? "";
  const prefillName = searchParams.get("name") ?? "";
  const prefillEmail = searchParams.get("email") ?? "";
  const prefillPhone = searchParams.get("phone") ?? "";
  const customerToken = searchParams.get("c") ?? "";
  const rawSrcParam = (searchParams.get("src") || searchParams.get("s") || "").trim();

  const initTab: OemTab = searchParams.get("tab") === "sample" ? "sample" : "oem";
  const initCourse = parseInitialCourse(searchParams.get("course") || searchParams.get("plan"));
  const initFormat = parseInitialFormat(searchParams.get("format"), initCourse);

  const [state, formAction, isPending] = useActionState(submitContact, initialState);
  const [activeTab, setActiveTab] = useState<OemTab>(initTab);
  const [selectedCourse, setSelectedCourse] = useState<OemSelectableCourse>(initCourse);
  const [selectedFormat, setSelectedFormat] = useState<OemSelectableFormat>(initFormat);

  const [companyName, setCompanyName] = useState<string>(prefillStore);
  const [contactName, setContactName] = useState<string>(prefillName);
  const [email, setEmail] = useState<string>(prefillEmail);
  const [phone, setPhone] = useState<string>(
    () => normalizeDomesticPhone(prefillPhone) || prefillPhone
  );
  const [postalCode, setPostalCode] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [ingredientName, setIngredientName] = useState<string>("");
  const [ingredientState, setIngredientState] = useState<string>("");
  const [desiredTiming, setDesiredTiming] = useState<string>("");
  const [oemRegionLabel, setOemRegionLabel] = useState<string>("");
  const [expectedLotMemo, setExpectedLotMemo] = useState<string>("");
  const [allergenStatus, setAllergenStatus] = useState<AllergenStatus>(
    initCourse === "seal_only" ? "none_seal_only" : "checking"
  );
  const [tasteMemo, setTasteMemo] = useState<string>("");

  const isHydrated = useSyncExternalStore(emptySubscribe, getClientHydrated, getServerHydrated);
  const [prevSuccess, setPrevSuccess] = useState<boolean>(false);
  const [submissionEpoch, setSubmissionEpoch] = useState<number>(0);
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

  const [syncedNotice, setSyncedNotice] = useState<boolean>(false);
  const errorBannerRef = useRef<HTMLDivElement>(null);
  const lastLookedUpZip = useRef<string>("");

  useEffect(() => {
    if (!state.success && state.message && errorBannerRef.current) {
      errorBannerRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [state]);

  useEffect(() => {
    const tok = customerToken.trim();
    if (!tok || tok.length < 16 || tok.startsWith("lead:") || /^IG:|^SS-/i.test(tok)) return;
    if (contactName && email && phone) return;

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
      .catch(() => {
        /* トークン補完失敗時は手入力のまま継続 */
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [customerToken]);

  const handleFormAction = (fd: FormData) => {
    if (!fd.get("requestId")) {
      fd.set("requestId", activeRequestId || createRequestId());
    }
    if (activeTab === "oem") {
      const extraParts: string[] = [];
      if (oemRegionLabel) extraParts.push(`【お届け先エリア】${oemRegionLabel}`);
      if (expectedLotMemo.trim()) extraParts.push(`【想定数量・希望味】${expectedLotMemo.trim()}`);
      if (extraParts.length > 0) {
        const cur = String(fd.get("tasteImage") ?? "").trim();
        const prefix = extraParts.join(" ／ ");
        fd.set("tasteImage", cur ? `${prefix}\n${cur}`.slice(0, 1000) : prefix.slice(0, 1000));
      }
    }
    formAction(fd);
  };

  const applyCourseSelection = (
    nextCourse: OemSelectableCourse,
    explicitFormat?: OemSelectableFormat
  ) => {
    setSelectedCourse(nextCourse);
    if (nextCourse === "seal_only") {
      setAllergenStatus("none_seal_only");
      setSelectedFormat("cup");
    } else {
      setAllergenStatus((prev) => (prev === "none_seal_only" ? "checking" : prev));
      if (explicitFormat) {
        setSelectedFormat(explicitFormat);
      }
    }
  };

  useEffect(() => {
    return subscribeOemIntent((detail) => {
      if (detail.target !== "contact") return;
      if (detail.tab) {
        setActiveTab(detail.tab);
      }
      if (detail.courseId) {
        applyCourseSelection(detail.courseId, detail.formatId);
      } else if (detail.formatId) {
        setSelectedFormat(detail.formatId);
      }
      if (detail.regionKey) {
        const found = SHIPPING_REGIONS.find(
          (r: { key: ShippingRegionKey }) => r.key === detail.regionKey
        );
        if (found) setOemRegionLabel(found.label);
      }
      if (detail.simulatorSummary) {
        const summaryLine = detail.simulatorSummary;
        setTasteMemo((prev) => {
          const cleaned = prev.replace(/^【試算条件】[^\n]*\n?/, "").trim();
          return cleaned ? `${summaryLine}\n${cleaned}` : summaryLine;
        });
      }
      setSyncedNotice(true);
      const timer = window.setTimeout(() => setSyncedNotice(false), 3500);
      return () => window.clearTimeout(timer);
    });
  }, []);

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
    const nextValue = e.target.value;
    setPostalCode(nextValue);

    const { digits } = normalizePostalCode(nextValue);
    if (digits.length !== 7 || digits === lastLookedUpZip.current) return;
    lastLookedUpZip.current = digits;

    const hit = await lookupAddressByZipDigits(digits);
    if (!hit) return;
    setAddress((prev) => mergeZipPrefixIntoAddress(prev, hit.prefecture, hit.city, hit.town));
  };

  const appendMemoChip = (snippet: string) => {
    setTasteMemo((prev) => {
      if (prev.includes(snippet)) return prev;
      return prev.trim() ? `${prev.trim()}\n${snippet}` : snippet;
    });
  };

  const defaultOrigin = pathname?.startsWith("/oem/plan") ? "oem_plan" : "oem_lp";
  const originSource = rawSrcParam || defaultOrigin;
  const resolvedSource = `${originSource}:${activeTab}`.slice(0, 100);

  const summaryBanner =
    activeTab === "sample"
      ? "商品代無料（クール便送料のみ着払い）・原則翌日に冷凍便で発送します。"
      : selectedCourse === "seal_only"
        ? "通常2〜3営業日以内に、お客様専用の概算お見積り・条件確認ページをメールでお送りします。"
        : "通常2〜3営業日以内に、3つの味の方向性案と概算お見積りページをメールでお送りします。";

  return (
    <section id="contact-form" className="bg-bg-white scroll-mt-16 py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <p className="text-brand mb-1.5 text-xs font-bold tracking-wide">
            お見積り・方向性提案・試食サンプル
          </p>
          <h2 className="text-ink text-xl leading-snug font-bold sm:text-3xl">
            OEM無料相談・<span className="whitespace-nowrap">6個試食サンプル</span>
            <span className="whitespace-nowrap">お申し込み</span>
          </h2>
          <p className="text-ink-light mt-2 text-sm leading-relaxed sm:text-[15px]">
            数量や素材が未定の段階でもお気軽にご入力ください。代表の小南が確認し、お客様専用のご提案・お見積りページをご案内します。
          </p>
        </div>

        <div className="mt-6 rounded-3xl border border-gray-200/80 bg-[#fafaf8] p-5 shadow-xs sm:p-9">
          {state.success ? (
            <div className="rounded-2xl bg-white p-7 text-left sm:p-9">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xl font-bold text-emerald-700">
                  ✓
                </div>
                <div>
                  <h3 className="text-ink text-lg font-bold sm:text-xl">受け付けいたしました</h3>
                  {state.caseNumber && (
                    <p className="text-brand text-xs font-bold">受付番号：{state.caseNumber}</p>
                  )}
                </div>
              </div>

              <p className="text-ink-light mt-4 text-sm leading-relaxed whitespace-pre-line">
                {state.message}
              </p>

              {state.formType === "oem" && (
                <div className="mt-5 rounded-2xl border border-gray-200 bg-[#faf8f4] p-4 text-xs leading-relaxed">
                  <p className="text-ink font-bold">今後の流れ（3ステップ）</p>
                  <ol className="text-ink-light mt-2 list-decimal space-y-1 pl-4">
                    <li>
                      通常2〜3営業日以内に、<strong>お客様専用のご提案・お見積り確認ページ</strong>
                      をメールでご案内します。
                    </li>
                    <li>
                      内容をご確認のうえ、専用ページ上で1タップ合意いただくと、丸シール手配（プラン①）または1.5L試作（プラン②）へ進みます。
                    </li>
                    <li>
                      天面丸シールの入稿用テンプレートは下記からも今すぐダウンロードいただけます。
                    </li>
                  </ol>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={LID_STICKER_SPEC.guidePdfHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand border-brand/30 inline-flex items-center gap-1 rounded-full border bg-white px-3 py-1.5 font-bold"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      {LID_STICKER_SPEC.guidePdfLabel}
                    </a>
                    <a
                      href={LID_STICKER_SPEC.aiTemplateHref}
                      download
                      className="text-brand border-brand/30 inline-flex items-center gap-1 rounded-full border bg-white px-3 py-1.5 font-bold"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      {LID_STICKER_SPEC.aiTemplateLabel}
                    </a>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <p className="text-brand mb-4 rounded-xl border border-[#3e6044]/15 bg-[#f7f3ec] px-4 py-2.5 text-center text-xs font-bold">
                {summaryBanner}
              </p>

              <div className="flex rounded-full bg-gray-200/70 p-1" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "oem"}
                  onClick={() => setActiveTab("oem")}
                  className={`min-h-11 flex-1 cursor-pointer rounded-full py-2 text-xs font-bold transition-colors sm:text-sm ${
                    activeTab === "oem" ? "bg-white text-gray-900 shadow-xs" : "text-gray-600"
                  }`}
                >
                  OEM相談・お見積り依頼
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "sample"}
                  onClick={() => setActiveTab("sample")}
                  className={`min-h-11 flex-1 cursor-pointer rounded-full py-2 text-xs font-bold transition-colors sm:text-sm ${
                    activeTab === "sample" ? "bg-white text-gray-900 shadow-xs" : "text-gray-600"
                  }`}
                >
                  まずは今の味を試食する（6個）
                </button>
              </div>

              {syncedNotice && (
                <div className="bg-brand/10 text-brand mt-4 rounded-xl px-4 py-2.5 text-center text-xs font-bold">
                  ✓ 選択いただいたプラン・条件をフォームに反映しました
                </div>
              )}

              <form action={handleFormAction} className="relative mt-6 space-y-5">
                <input type="hidden" name="formType" value={activeTab} />
                <input type="hidden" name="source" value={resolvedSource} />
                <input type="hidden" name="requestId" value={activeRequestId} />
                {customerToken && (
                  <input type="hidden" name="customerToken" value={customerToken} />
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none fixed -top-[9999px] -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                >
                  <label htmlFor="oem-website-url">Website</label>
                  <input
                    type="text"
                    id="oem-website-url"
                    name="websiteUrl"
                    tabIndex={-1}
                    autoComplete="off"
                    defaultValue=""
                  />
                </div>

                {state.message && !state.success && (
                  <div
                    ref={errorBannerRef}
                    className="rounded-xl bg-red-50 p-4 text-sm text-red-600"
                  >
                    {state.message}
                  </div>
                )}

                {activeTab === "oem" && (
                  <>
                    <div>
                      <span className="text-ink mb-2 block text-sm font-bold">
                        気になるプラン（後から変更OK）
                      </span>
                      <input type="hidden" name="oemCourse" value={selectedCourse} />
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {COURSE_CHOICES.map((c) => {
                          const active = selectedCourse === c.id;
                          return (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => applyCourseSelection(c.id)}
                              className={`flex min-h-12 cursor-pointer flex-col justify-center rounded-xl border px-3.5 py-2 text-left transition-all ${
                                active
                                  ? "border-brand bg-brand/8 text-ink ring-brand/20 ring-2"
                                  : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                              }`}
                            >
                              <span className="text-xs font-bold">{c.title}</span>
                              <span className="text-brand mt-0.5 text-[11px] font-bold">
                                {c.badge}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <span className="text-ink mb-2 block text-sm font-bold">
                        ご希望の納品形態
                      </span>
                      <input type="hidden" name="packageFormat" value={selectedFormat} />
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {FORMAT_CHOICES.map((f) => {
                          const disabled = selectedCourse === "seal_only" && f.id === "bulk";
                          const active = selectedFormat === f.id;
                          return (
                            <button
                              key={f.id}
                              type="button"
                              disabled={disabled}
                              onClick={() => setSelectedFormat(f.id)}
                              className={`min-h-11 rounded-xl border px-3 py-2 text-xs font-bold transition-all ${
                                disabled
                                  ? "cursor-not-allowed border-gray-100 bg-gray-50 text-gray-400"
                                  : active
                                    ? "border-brand bg-brand/8 text-brand ring-brand/20 cursor-pointer ring-2"
                                    : "cursor-pointer border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                              }`}
                            >
                              {f.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field
                    id="companyName"
                    label="会社名・施設名・屋号"
                    required
                    error={state.errors?.companyName}
                  >
                    <input
                      type="text"
                      id="companyName"
                      name="companyName"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      autoComplete="organization"
                      disabled={isPending}
                      placeholder="例：〇〇ホテル ／ 〇〇農園 ／ カフェ〇〇（開業準備中も可）"
                      className={`${inputClasses} ${state.errors?.companyName ? errorClasses : ""}`}
                    />
                  </Field>

                  <Field
                    id="contactName"
                    label="ご担当者名"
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
                      placeholder="山田 花子"
                      className={`${inputClasses} ${state.errors?.contactName ? errorClasses : ""}`}
                    />
                  </Field>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                      placeholder="info@example.jp"
                      className={`${inputClasses} ${state.errors?.email ? errorClasses : ""}`}
                    />
                  </Field>

                  <Field
                    id="phone"
                    label={activeTab === "sample" ? "お電話番号（配送伝票用）" : "お電話番号"}
                    required={activeTab === "sample"}
                    error={state.errors?.phone}
                  >
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      onBlur={handlePhoneBlur}
                      autoComplete="tel"
                      inputMode="tel"
                      disabled={isPending}
                      placeholder="092-000-0000"
                      className={`${inputClasses} ${state.errors?.phone ? errorClasses : ""}`}
                    />
                  </Field>
                </div>

                {activeTab === "oem" ? (
                  <>
                    {selectedCourse === "seal_only" ? (
                      <input type="hidden" name="allergenStatus" value="none_seal_only" />
                    ) : (
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Field
                          id="ingredientName"
                          label="使いたい素材（ざっくりでOK）"
                          error={state.errors?.ingredientName}
                        >
                          <input
                            type="text"
                            id="ingredientName"
                            name="ingredientName"
                            value={ingredientName}
                            onChange={(e) => setIngredientName(e.target.value)}
                            disabled={isPending}
                            placeholder="例：当園のいちご、焙煎ほうじ茶、ゆず果汁等"
                            className={inputClasses}
                          />
                        </Field>

                        <Field
                          id="allergenStatus"
                          label="素材の「卵・乳・小麦」混入有無"
                          error={state.errors?.allergenStatus}
                        >
                          <select
                            id="allergenStatus"
                            name="allergenStatus"
                            value={allergenStatus}
                            onChange={(e) => setAllergenStatus(e.target.value as AllergenStatus)}
                            disabled={isPending}
                            className={inputClasses}
                          >
                            <option value="checking">後ほど原材料・規格書で確認する</option>
                            <option value="free_confirmed">
                              素材・加工場所ともに卵・乳・小麦を含まない
                            </option>
                            <option value="contains_or_unknown">
                              卵・乳・小麦を含む可能性がある／不明（要相談）
                            </option>
                            {selectedCourse !== "custom_recipe" && (
                              <option value="none_seal_only">
                                素材の持ち込みなし（シール変更のみ）
                              </option>
                            )}
                          </select>
                        </Field>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <Field id="oemRegion" label="お届け先エリア（送料お見積り用）">
                        <select
                          id="oemRegion"
                          value={oemRegionLabel}
                          onChange={(e) => setOemRegionLabel(e.target.value)}
                          disabled={isPending}
                          className={inputClasses}
                        >
                          <option value="">エリアを選択（任意）</option>
                          {SHIPPING_REGIONS.map((r) => (
                            <option key={r.key} value={r.label}>
                              {r.label}
                            </option>
                          ))}
                        </select>
                      </Field>

                      <Field id="expectedLotMemo" label="想定ロット・気になる味">
                        <input
                          type="text"
                          id="expectedLotMemo"
                          value={expectedLotMemo}
                          onChange={(e) => setExpectedLotMemo(e.target.value)}
                          disabled={isPending}
                          placeholder={
                            selectedFormat === "bulk"
                              ? "例：2Lバルク 6L〜12Lほど"
                              : "例：カップ120個（抹茶・バニラ各60個）"
                          }
                          className={inputClasses}
                        />
                      </Field>
                    </div>

                    <Field
                      id="tasteImage"
                      label="ご相談メモ・ご希望内容"
                      hint="予定数量・希望フレーバー・お見積り希望など、1行だけでも大丈夫です。"
                      error={state.errors?.tasteImage}
                    >
                      <div className="mb-2.5 flex flex-wrap gap-1.5">
                        {QUICK_MEMO_CHIPS.map((chip) => (
                          <button
                            key={chip.label}
                            type="button"
                            onClick={() => appendMemoChip(chip.text)}
                            className="hover:border-brand hover:text-brand cursor-pointer rounded-full border border-gray-200 bg-white px-3 py-1 text-[11px] font-bold text-gray-600 transition-colors"
                          >
                            {chip.label}
                          </button>
                        ))}
                      </div>
                      <textarea
                        id="tasteImage"
                        name="tasteImage"
                        rows={3}
                        value={tasteMemo}
                        onChange={(e) => setTasteMemo(e.target.value)}
                        disabled={isPending}
                        placeholder="例：まずは抹茶・バニラココナッツ各60個でオリジナルロゴカップの見積もりを知りたいです。"
                        className={inputClasses}
                      />
                    </Field>

                    <details className="group rounded-2xl border border-gray-200/80 bg-white px-4 py-3.5">
                      <summary className="text-ink-light flex cursor-pointer list-none items-center justify-between text-xs font-bold [&::-webkit-details-marker]:hidden">
                        <span>
                          ＋ 素材の状態・販売希望時期も伝える
                          <span className="whitespace-nowrap">（任意）</span>
                        </span>
                        <ChevronDown
                          className="text-brand h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </summary>

                      <div className="mt-4 space-y-4 border-t border-gray-100 pt-4">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          {selectedCourse !== "seal_only" && (
                            <Field
                              id="ingredientState"
                              label="素材の状態・保管温度"
                              error={state.errors?.ingredientState}
                            >
                              <input
                                type="text"
                                id="ingredientState"
                                name="ingredientState"
                                value={ingredientState}
                                onChange={(e) => setIngredientState(e.target.value)}
                                disabled={isPending}
                                placeholder="例：冷凍ピューレ、常温パウダーなど"
                                className={inputClasses}
                              />
                            </Field>
                          )}

                          <Field
                            id="desiredTiming"
                            label="販売開始のご希望時期"
                            error={state.errors?.desiredTiming}
                          >
                            <input
                              type="text"
                              id="desiredTiming"
                              name="desiredTiming"
                              value={desiredTiming}
                              onChange={(e) => setDesiredTiming(e.target.value)}
                              disabled={isPending}
                              placeholder="例：来月下旬ごろ ／ 時期は未定"
                              className={inputClasses}
                            />
                          </Field>
                        </div>
                      </div>
                    </details>
                  </>
                ) : (
                  <>
                    <div className="rounded-2xl bg-white p-4 text-xs leading-relaxed text-gray-600">
                      まずは既存11種（6個・
                      <strong>商品代無料／クール便送料のみ着払い</strong>
                      ）で米粉製法の口どけをお確かめいただけます。
                    </div>

                    <SampleFlavorPicker disabled={isPending} error={state.errors?.sampleFlavors} />

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <Field
                        id="postalCode"
                        label="郵便番号"
                        required
                        error={state.errors?.postalCode}
                      >
                        <input
                          type="text"
                          id="postalCode"
                          name="postalCode"
                          value={postalCode}
                          onChange={handlePostalCodeChange}
                          onBlur={handlePostalCodeBlur}
                          autoComplete="postal-code"
                          inputMode="numeric"
                          disabled={isPending}
                          placeholder="810-0022"
                          className={`${inputClasses} ${state.errors?.postalCode ? errorClasses : ""}`}
                        />
                      </Field>
                      <div className="sm:col-span-2">
                        <Field
                          id="address"
                          label="お届け先ご住所"
                          required
                          error={state.errors?.address}
                        >
                          <input
                            type="text"
                            id="address"
                            name="address"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            autoComplete="street-address"
                            disabled={isPending}
                            placeholder="都道府県・市区町村・番地"
                            className={`${inputClasses} ${state.errors?.address ? errorClasses : ""}`}
                          />
                        </Field>
                      </div>
                    </div>

                    <DeliveryPreferencePicker disabled={isPending} />
                  </>
                )}

                <button
                  type="submit"
                  disabled={isPending}
                  className="bg-cta hover:bg-cta-hover mt-2 min-h-14 w-full cursor-pointer rounded-full py-4 text-base font-bold text-white shadow-sm transition-colors disabled:opacity-60"
                >
                  {isPending
                    ? "送信しています..."
                    : activeTab === "oem"
                      ? selectedCourse === "seal_only"
                        ? "プラン①でお見積り・事前相談を申し込む →"
                        : "無料で事前相談・ご提案を受け取る →"
                      : "無料サンプル（6個）を申し込む →"}
                </button>

                <div className="text-ink-muted flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center text-xs">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="text-brand h-3.5 w-3.5" aria-hidden="true" />
                    {activeTab === "oem"
                      ? "相談・お見積り無料 ／ 営業電話なし"
                      : "商品代無料（クール便送料のみ着払い） ／ 営業電話なし"}
                  </span>
                </div>
              </form>
            </>
          )}

          <div className="mt-7 border-t border-gray-200 pt-6 text-center">
            <p className="text-ink-muted text-xs">公式LINEからのご質問・規格書送付も可能です</p>
            <a
              href={LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex min-h-10 items-center gap-2 rounded-full border border-[#06C755] bg-white px-5 py-2 text-xs font-bold text-[#06C755] transition-colors hover:bg-[#06C755]/5"
            >
              LINEで質問する
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
