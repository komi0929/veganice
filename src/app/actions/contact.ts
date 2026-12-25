"use server";

import { z } from "zod";
import {
  hasPrefecture,
  lookupAddressByZipDigits,
  mergeZipPrefixIntoAddress,
  normalizeDomesticPhone,
  normalizePostalCode,
} from "@/app/lib/addressPhoneHelper";
import { resolveSampleShippingRegion } from "@/app/lib/sampleShippingHelper";
import { reportRuntimeError } from "@/app/lib/reportRuntimeError";

const ALLOWED_FLAVORS = [
  "もも",
  "りんご",
  "ミックスベリー",
  "ドラゴンフルーツ",
  "マンゴー",
  "ショコラ",
  "抹茶",
  "ほうじ茶",
  "バニラココナッツ",
  "UMAMIバニラ",
  "アールグレイ",
] as const;

type AllowedFlavor = (typeof ALLOWED_FLAVORS)[number];

const LEGACY_FLAVOR_INPUTS = [...ALLOWED_FLAVORS, "バニラ"] as const;

const sampleFlavorItemSchema = z.object({
  flavor: z
    .enum(LEGACY_FLAVOR_INPUTS)
    .transform((val): AllowedFlavor => (val === "バニラ" ? "バニラココナッツ" : val)),
  qty: z.number().int().min(1).max(6),
});

export type SampleFlavorItem = z.infer<typeof sampleFlavorItemSchema>;

const baseSchema = z.object({
  companyName: z.string().min(1, "会社名・施設名・屋号は必須です"),
  contactName: z.string().min(1, "ご担当者名は必須です"),
  email: z.string().email("有効なメールアドレスを入力してください"),
  source: z.string().max(100).optional(),
  requestId: z.string().max(100).optional(),
  prospectCode: z.string().max(40).optional(),
  igHandle: z.string().max(60).optional(),
});

const sampleSchema = baseSchema
  .extend({
    formType: z.literal("sample"),
    phone: z
      .string()
      .min(1, "電話番号は必須です")
      .refine((v) => /^0\d{9,10}$/.test(v.replace(/-/g, "")), {
        message: "0から始まる10〜11桁の電話番号を入力してください（+81は自動変換されます）",
      }),
    postalCode: z
      .string()
      .min(1, "郵便番号は必須です")
      .refine((v) => /^\d{7}$/.test(v.replace(/[^\d]/g, "")), {
        message: "郵便番号は7桁の数字で入力してください（例：810-0022）",
      }),
    address: z
      .string()
      .min(1, "ご住所は必須です")
      .refine((v) => hasPrefecture(v), {
        message: "都道府県・市区町村からご入力ください",
      })
      .refine((v) => /[\d０-９一二三四五六七八九十]/.test(v), {
        message: "番地までご入力ください（例：1-2-3 〇〇ビル1F）",
      }),
    receiveDays: z.string().max(100).optional(),
    receiveSlots: z.string().max(100).optional(),
    receiveNote: z.string().max(100).optional(),
    notes: z.string().optional(),
    customerToken: z.string().max(120).optional(),
    sampleMode: z.enum(["omakase", "custom"]).default("omakase"),
    sampleFlavors: z
      .string()
      .optional()
      .default("[]")
      .transform((str, ctx): SampleFlavorItem[] => {
        try {
          const parsed: unknown = JSON.parse(str || "[]");
          const result = z.array(sampleFlavorItemSchema).safeParse(parsed);
          if (!result.success) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: "味の選択内容が正しくありません",
            });
            return z.NEVER;
          }
          return result.data;
        } catch {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "味の選択内容が正しくありません",
          });
          return z.NEVER;
        }
      }),
  })
  .superRefine((data, ctx) => {
    if (data.sampleMode === "custom") {
      const total = data.sampleFlavors.reduce((sum, item) => sum + item.qty, 0);
      if (total < 1) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["sampleFlavors"],
          message: "味を1つ以上選ぶか、『おまかせ6個』を選んでください",
        });
      } else if (total > 6) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["sampleFlavors"],
          message: "サンプルの味は合計6個までお選びいただけます",
        });
      }
      const seen = new Set<AllowedFlavor>();
      for (const item of data.sampleFlavors) {
        if (seen.has(item.flavor)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["sampleFlavors"],
            message: "味の選択内容が正しくありません",
          });
          break;
        }
        seen.add(item.flavor);
      }
    }
  });

const inquirySchema = baseSchema.extend({
  formType: z.literal("inquiry"),
  phone: z.string().optional(),
  customerToken: z.string().max(120).optional(),
  message: z.string().min(1, "お問い合わせ内容は必須です"),
});

const oemSchema = baseSchema
  .extend({
    formType: z.literal("oem"),
    phone: z.string().optional(),
    customerToken: z.string().max(120).optional(),
    oemCourse: z.enum(["seal_only", "base_arrange", "custom_recipe", "undecided"]),
    packageFormat: z.enum(["cup", "bulk", "both", "undecided"]),
    ingredientName: z.string().max(200).optional(),
    ingredientState: z.string().max(200).optional(),
    allergenStatus: z.enum(["free_confirmed", "checking", "contains_or_unknown", "none_seal_only"]),
    tasteImage: z.string().max(1000).optional(),
    desiredTiming: z.string().max(200).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.oemCourse === "seal_only" && data.packageFormat === "bulk") {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["packageFormat"],
        message:
          "プラン①（オリジナル天面シールのカップ）は100mlカップ専用です。業務用2Lをご希望の場合は、プラン②または定番アイスの卸をお選びください",
      });
    }
  });

const contactSchema = z.discriminatedUnion("formType", [sampleSchema, inquirySchema, oemSchema]);

export type ContactFormType = "sample" | "inquiry" | "oem";

export type ContactState = {
  success: boolean;
  message: string;
  formType?: ContactFormType;
  caseNumber?: string;
  errors?: Record<string, string[]>;
  fields?: Record<string, string>;
};

function buildSampleSummary(
  sampleMode: "omakase" | "custom",
  sampleFlavors: SampleFlavorItem[]
): string {
  if (sampleMode === "omakase") {
    return "おまかせ6個";
  }
  const total = sampleFlavors.reduce((sum, item) => sum + item.qty, 0);
  const parts = sampleFlavors.map((item) => `${item.flavor}×${item.qty}`).join("、");
  const remaining = 6 - total;
  if (remaining > 0) {
    return `${parts}（残り${remaining}個はおまかせ）`;
  }
  return parts;
}

const WD = ["日", "月", "火", "水", "木", "金", "土"] as const;
function fmtMonthDayJa(ymd: string | null | undefined): string {
  const m = String(ymd ?? "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return String(ymd ?? "");
  const d = new Date(`${m[1]}-${m[2]}-${m[3]}T00:00:00Z`);
  return `${Number(m[2])}月${Number(m[3])}日（${WD[d.getUTCDay()]}）`;
}

const COURSE_LABELS: Record<z.infer<typeof oemSchema>["oemCourse"], string> = {
  seal_only: "プラン①：オリジナル天面シールのカップ（定番11種類・開発費0円）",
  custom_recipe: "プラン②：貴店の素材でつくる味（開発費 税別30,000円）",
  base_arrange: "プラン②（旧アレンジ枠）",
  undecided: "まだ迷っている・相談しながら決めたい",
};

const FORMAT_LABELS: Record<z.infer<typeof oemSchema>["packageFormat"], string> = {
  cup: "100ml 個食カップ（オリジナル丸シール）",
  bulk: "2L 業務用バルク",
  both: "カップと2Lバルクの両方検討",
  undecided: "未定・相談したい",
};

const ALLERGEN_LABELS: Record<z.infer<typeof oemSchema>["allergenStatus"], string> = {
  free_confirmed: "素材・加工場所ともに卵・乳・小麦不使用を確認済み",
  checking: "確認中（ご相談時に確認）",
  contains_or_unknown:
    "卵・乳・小麦を含む可能性あり／不明（工房持ち込み不可のため代替・別案を要確認）",
  none_seal_only: "素材の持ち込みなし（シール変更のみ）",
};

function buildOemReadableMessage(data: z.infer<typeof oemSchema>): string {
  const lines = [
    "【OEM・オリジナル製造 事前ヒアリング】",
    `・ご希望コース：${COURSE_LABELS[data.oemCourse]}`,
    `・ご希望形態：${FORMAT_LABELS[data.packageFormat]}`,
    data.ingredientName ? `・使いたい素材：${data.ingredientName}` : null,
    data.ingredientState ? `・素材の状態：${data.ingredientState}` : null,
    `・アレルゲン確認：${ALLERGEN_LABELS[data.allergenStatus]}`,
    data.desiredTiming ? `・ご希望時期：${data.desiredTiming}` : null,
    data.tasteImage ? `・目指したい味わい・ご相談内容：\n${data.tasteImage}` : null,
    data.customerToken ? "・顧客台帳連携：専用URL経由" : null,
  ].filter((line): line is string => Boolean(line));
  return lines.join("\n");
}

export async function submitContact(
  prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  void prevState;
  const rawType = formData.get("formType");
  const formType: ContactFormType = rawType === "sample" || rawType === "oem" ? rawType : "inquiry";

  // スパムボット用 Honeypot：値が入っていれば外部通信・DB枠消費をせず静かに終了
  const honeypot = String(formData.get("websiteUrl") ?? "").trim();
  if (honeypot.length > 0) {
    return {
      success: true,
      message: "受け付けいたしました。",
      formType,
    };
  }

  const rawSource = ((formData.get("source") as string) || "").trim().slice(0, 100) || undefined;
  const rawRequestId =
    ((formData.get("requestId") as string) || "").trim().slice(0, 100) || undefined;
  const rawProspectCode =
    ((formData.get("prospectCode") as string) || "").trim().slice(0, 40) || undefined;
  const rawIgHandle = ((formData.get("igHandle") as string) || "").trim().slice(0, 60) || undefined;
  const normalizedPhone = normalizeDomesticPhone(String(formData.get("phone") ?? ""));
  const normalizedZip = normalizePostalCode(String(formData.get("postalCode") ?? ""));
  let resolvedAddress = String(formData.get("address") ?? "").trim();

  if (
    formType === "sample" &&
    resolvedAddress &&
    (!hasPrefecture(resolvedAddress) || !/[市区町村郡]/.test(resolvedAddress)) &&
    normalizedZip.digits.length === 7
  ) {
    const lookedUp = await lookupAddressByZipDigits(normalizedZip.digits);
    if (lookedUp) {
      resolvedAddress = mergeZipPrefixIntoAddress(
        resolvedAddress,
        lookedUp.prefecture,
        lookedUp.city,
        lookedUp.town
      );
    }
  }

  const rawOemCourse = (formData.get("oemCourse") as string) || "undecided";
  const rawAllergenInput = (formData.get("allergenStatus") as string) || "";
  const resolvedAllergenStatus =
    rawOemCourse === "seal_only" ? "none_seal_only" : rawAllergenInput || "checking";

  const rawSampleMode = (formData.get("sampleMode") as string) || "omakase";
  const rawSampleFlavors = (formData.get("sampleFlavors") as string) || "[]";
  const effectiveSampleMode =
    rawSampleMode === "custom" &&
    (rawSampleFlavors.trim() === "" || rawSampleFlavors.trim() === "[]")
      ? "omakase"
      : rawSampleMode;

  const rawData =
    formType === "sample"
      ? {
          formType: "sample" as const,
          companyName: formData.get("companyName"),
          contactName: formData.get("contactName"),
          email: formData.get("email"),
          source: rawSource,
          requestId: rawRequestId,
          prospectCode: rawProspectCode,
          igHandle: rawIgHandle,
          phone: normalizedPhone,
          postalCode: normalizedZip.formatted,
          address: resolvedAddress,
          receiveDays: (formData.get("receiveDays") as string) || "",
          receiveSlots: (formData.get("receiveSlots") as string) || "",
          receiveNote: (formData.get("receiveNote") as string) || "",
          notes: formData.get("notes") || undefined,
          customerToken: (formData.get("customerToken") as string) || undefined,
          sampleMode: effectiveSampleMode,
          sampleFlavors: rawSampleFlavors,
        }
      : formType === "oem"
        ? {
            formType: "oem" as const,
            companyName: formData.get("companyName"),
            contactName: formData.get("contactName"),
            email: formData.get("email"),
            source: rawSource,
            requestId: rawRequestId,
            prospectCode: rawProspectCode,
            igHandle: rawIgHandle,
            phone: normalizedPhone || undefined,
            customerToken: (formData.get("customerToken") as string) || undefined,
            oemCourse: rawOemCourse,
            packageFormat: (formData.get("packageFormat") as string) || "cup",
            ingredientName: (formData.get("ingredientName") as string) || undefined,
            ingredientState: (formData.get("ingredientState") as string) || undefined,
            allergenStatus: resolvedAllergenStatus,
            tasteImage: (formData.get("tasteImage") as string) || undefined,
            desiredTiming: (formData.get("desiredTiming") as string) || undefined,
          }
        : {
            formType: "inquiry" as const,
            companyName: formData.get("companyName"),
            contactName: formData.get("contactName"),
            email: formData.get("email"),
            source: rawSource,
            requestId: rawRequestId,
            prospectCode: rawProspectCode,
            igHandle: rawIgHandle,
            phone: normalizedPhone || undefined,
            customerToken: (formData.get("customerToken") as string) || undefined,
            message: formData.get("message"),
          };

  const submittedFields: Record<string, string> = {
    companyName: String(formData.get("companyName") ?? ""),
    contactName: String(formData.get("contactName") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: normalizedPhone || String(formData.get("phone") ?? ""),
    postalCode: normalizedZip.formatted || String(formData.get("postalCode") ?? ""),
    address: resolvedAddress || String(formData.get("address") ?? ""),
    receiveDays: String(formData.get("receiveDays") ?? ""),
    receiveSlots: String(formData.get("receiveSlots") ?? ""),
    receiveNote: String(formData.get("receiveNote") ?? ""),
    notes: String(formData.get("notes") ?? ""),
    message: String(formData.get("message") ?? ""),
    ingredientName: String(formData.get("ingredientName") ?? ""),
    ingredientState: String(formData.get("ingredientState") ?? ""),
    allergenStatus: resolvedAllergenStatus,
    tasteImage: String(formData.get("tasteImage") ?? ""),
    desiredTiming: String(formData.get("desiredTiming") ?? ""),
  };

  const validatedFields = contactSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      success: false,
      message:
        "入力内容に確認が必要な項目があります。赤字の項目をご確認ください（入力内容は保持されています）。",
      formType,
      errors: validatedFields.error.flatten().fieldErrors,
      fields: submittedFields,
    };
  }

  const data = validatedFields.data;
  const timestamp = new Date().toISOString();
  const sourcePrefix = data.source ? `[申込LP: ${data.source}]` : "";

  const SUPABASE_RPC_BASE = process.env.NEXT_PUBLIC_SUPABASE_URL
    ? `${process.env.NEXT_PUBLIC_SUPABASE_URL.replace(/\/$/, "")}/rest/v1/rpc`
    : "https://bnvudcxlvldrpilhcirr.supabase.co/rest/v1/rpc";
  const SUPABASE_PUB_KEY =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    "sb_publishable_6OSjYRgADIH8kYj4Jsi66A_WzFxvIRD";

  let supaAccepted = false;
  let caseNumber: string | undefined;

  // 全フォーム種別（sample / oem / inquiry）を Supabase 本番DB RPC 1本へ直接登録（旧GAS二重送信・嘘の通信エラーを完全廃止）
  if (data.formType === "sample") {
    const sampleNotes = sourcePrefix
      ? data.notes
        ? `${sourcePrefix} ${data.notes}`
        : sourcePrefix
      : (data.notes ?? "");
    const sampleSummary = buildSampleSummary(data.sampleMode, data.sampleFlavors);
    try {
      const supaRes = await fetch(`${SUPABASE_RPC_BASE}/submit_sample_from_lp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_PUB_KEY,
        },
        body: JSON.stringify({
          p: {
            formType: "sample",
            requestId: data.requestId ?? "",
            source: data.source ?? "",
            prospectCode: data.prospectCode ?? "",
            igHandle: data.igHandle ?? "",
            customerToken: data.customerToken ?? "",
            companyName: data.companyName,
            contactName: data.contactName,
            email: data.email,
            phone: data.phone,
            postalCode: data.postalCode,
            address: data.address,
            receiveDays: data.receiveDays ?? "",
            receiveSlots: data.receiveSlots ?? "",
            receiveNote: data.receiveNote ?? "",
            notes: sampleNotes,
            sampleMode: data.sampleMode,
            sampleFlavors: data.sampleMode === "omakase" ? [] : data.sampleFlavors,
            sampleSummary,
            timestamp,
          },
        }),
      });
      const supaJson = (await supaRes.json().catch(() => null)) as {
        status?: string;
        reason?: string;
      } | null;

      if (
        supaRes.ok &&
        (supaJson?.status === "requested" || supaJson?.status === "already_requested")
      ) {
        supaAccepted = true;
      } else {
        console.error("submit_sample_from_lp rejected:", supaRes.status, supaJson);
        void reportRuntimeError({
          surface: "db_rpc",
          routePath: `/contact/${data.source || "sample"}`,
          errorMessage: `submit_sample_from_lp rejected (${supaRes.status}): ${JSON.stringify(supaJson || {}).slice(0, 300)}`,
          meta: { formType: "sample", httpStatus: supaRes.status },
        });
      }
    } catch (supaErr) {
      console.error("Supabase sample直接登録エラー:", supaErr);
      void reportRuntimeError({
        surface: "db_rpc",
        routePath: `/contact/${data.source || "sample"}`,
        errorMessage: `submit_sample_from_lp exception: ${supaErr instanceof Error ? supaErr.message : String(supaErr)}`,
        errorStack: supaErr instanceof Error ? (supaErr.stack ?? null) : null,
        meta: { formType: "sample" },
      });
    }
  } else {
    const oemReadableWithSource =
      data.formType === "oem"
        ? sourcePrefix
          ? `${sourcePrefix}\n${buildOemReadableMessage(data)}`
          : buildOemReadableMessage(data)
        : "";
    const readableMessage =
      data.formType === "oem"
        ? oemReadableWithSource
        : sourcePrefix
          ? `${sourcePrefix}\n${data.message}`
          : data.message;

    try {
      const supaRes = await fetch(`${SUPABASE_RPC_BASE}/submit_oem_from_lp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_PUB_KEY,
        },
        body: JSON.stringify({
          p: {
            kind: data.formType,
            requestId: data.requestId ?? "",
            source: data.source ?? "",
            companyName: data.companyName,
            contactName: data.contactName,
            email: data.email,
            phone: data.phone ?? "",
            customerToken: data.customerToken ?? "",
            oemCourse: data.formType === "oem" ? data.oemCourse : null,
            packageFormat: data.formType === "oem" ? data.packageFormat : null,
            ingredientName: data.formType === "oem" ? (data.ingredientName ?? "") : "",
            ingredientState: data.formType === "oem" ? (data.ingredientState ?? "") : "",
            allergenStatus: data.formType === "oem" ? data.allergenStatus : null,
            tasteImage: data.formType === "oem" ? (data.tasteImage ?? "") : "",
            desiredTiming: data.formType === "oem" ? (data.desiredTiming ?? "") : "",
            message: readableMessage,
            timestamp,
          },
        }),
      });
      const supaJson = (await supaRes.json().catch(() => null)) as {
        status?: string;
        reason?: string;
        case_number?: string;
      } | null;

      const returnedCaseNumber =
        typeof supaJson?.case_number === "string" && supaJson.case_number.trim()
          ? supaJson.case_number.trim()
          : undefined;

      if (supaRes.ok && (supaJson?.status === "ok" || supaJson?.status === "already_received")) {
        supaAccepted = true;
        caseNumber = returnedCaseNumber;
      } else {
        console.error("submit_oem_from_lp rejected:", supaRes.status, supaJson);
        void reportRuntimeError({
          surface: "db_rpc",
          routePath: `/contact/${data.source || data.formType}`,
          errorMessage: `submit_oem_from_lp rejected (${supaRes.status}): ${JSON.stringify(supaJson || {}).slice(0, 300)}`,
          meta: { formType: data.formType, httpStatus: supaRes.status },
        });
      }
    } catch (supaErr) {
      console.error("Supabase OEM/お問い合わせ直接登録エラー:", supaErr);
      void reportRuntimeError({
        surface: "db_rpc",
        routePath: `/contact/${data.source || data.formType}`,
        errorMessage: `submit_oem_from_lp exception: ${supaErr instanceof Error ? supaErr.message : String(supaErr)}`,
        errorStack: supaErr instanceof Error ? (supaErr.stack ?? null) : null,
        meta: { formType: data.formType },
      });
    }
  }

  if (!supaAccepted) {
    return {
      success: false,
      message:
        "通信エラーにより送信できませんでした（入力内容は保持されています）。再度お試しいただくか、フォーム下部のLINEよりご連絡ください。",
      formType,
      fields: submittedFields,
    };
  }

  // 休業日カレンダー連動の発送予定案内を取得
  let sampleScheduleSentence =
    "原則お申し込みの翌営業日に発送いたします（※年内は12月31日まで、年明けは1月3日より発送）。";
  const todayJst = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
  // 2026〜27年の年末年始は、サンプルだけ別日程（通常注文の休業日カレンダーは使わない）
  if (data.formType === "sample" && todayJst >= "2026-12-31" && todayJst <= "2027-01-02") {
    sampleScheduleSentence = "年明け1月3日（日）より順次発送いたします。";
  } else if (data.formType === "sample" && (todayJst < "2026-12-25" || todayJst > "2027-01-04")) {
    try {
      const schedRes = await fetch(`${SUPABASE_RPC_BASE}/get_public_shipping_schedule`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_PUB_KEY,
        },
        body: JSON.stringify({}),
      });
      if (schedRes.ok) {
        const sched = (await schedRes.json().catch(() => null)) as {
          is_holiday_window?: boolean;
          holiday_start?: string | null;
          holiday_end?: string | null;
          next_ship_date?: string | null;
        } | null;
        if (
          sched?.is_holiday_window &&
          sched.holiday_start &&
          sched.holiday_end &&
          sched.next_ship_date
        ) {
          sampleScheduleSentence = `現在、${fmtMonthDayJa(sched.holiday_start)}〜${fmtMonthDayJa(sched.holiday_end)}は発送休止期間のため、${fmtMonthDayJa(sched.next_ship_date)}より順次発送いたします。`;
        } else if (sched?.next_ship_date) {
          sampleScheduleSentence = `原則お申し込みの翌営業日（発送予定目安：${fmtMonthDayJa(sched.next_ship_date)}）に発送いたします（※年内は12月31日まで、年明けは1月3日より発送）。`;
        }
      }
    } catch {
      // カレンダー取得失敗時は安全な標準文言を使用
    }
  }

  const caseLabel = caseNumber ? `（受付番号：${caseNumber}）` : "";
  const sampleRegion =
    data.formType === "sample" ? resolveSampleShippingRegion(data.address, data.postalCode) : null;
  const sampleShippingText = sampleRegion
    ? `${sampleRegion.label}・税込${sampleRegion.sampleCodSize60.toLocaleString()}円（福岡発60サイズ・着払い通常料金）`
    : "福岡発60サイズ：税込1,215〜2,615円（着払い通常料金）";
  const successMessage =
    data.formType === "sample"
      ? `サンプルのお申し込みを受け付けました。${sampleScheduleSentence}\nサンプルの味：${buildSampleSummary(data.sampleMode, data.sampleFlavors)}\n\n【着払い送料のご案内】\nヤマト運輸クール冷凍便の送料（目安：${sampleShippingText}）はお客様ご負担（着払い）となります。お受け取り時に配送ドライバーへお支払いください。\n万一、発送前の変更・キャンセルをご希望の場合は、確認メールへのご返信にてお早めにご連絡ください。`
      : data.formType === "oem"
        ? `ご相談を受け付けました${caseLabel}。通常2〜3営業日以内に、メールでお返事します。`
        : `お問い合わせありがとうございます${caseLabel}。通常2〜3営業日以内に担当者よりご連絡いたします。`;

  return {
    success: true,
    message: successMessage,
    formType,
    caseNumber,
  };
}
