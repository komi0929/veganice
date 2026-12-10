import { SHIPPING_REGIONS, type ShippingRegion } from "@/app/oem/data/oemSpecs";

const PREF_TO_REGION_KEY: ReadonlyArray<{ pref: string; key: ShippingRegion["key"] }> = [
  { pref: "北海道", key: "hokkaido_okinawa" },
  { pref: "沖縄", key: "hokkaido_okinawa" },
  { pref: "青森", key: "tohoku" },
  { pref: "岩手", key: "tohoku" },
  { pref: "宮城", key: "tohoku" },
  { pref: "秋田", key: "tohoku" },
  { pref: "山形", key: "tohoku" },
  { pref: "福島", key: "tohoku" },
  { pref: "茨城", key: "kanto_shinetsu" },
  { pref: "栃木", key: "kanto_shinetsu" },
  { pref: "群馬", key: "kanto_shinetsu" },
  { pref: "埼玉", key: "kanto_shinetsu" },
  { pref: "千葉", key: "kanto_shinetsu" },
  { pref: "東京", key: "kanto_shinetsu" },
  { pref: "神奈川", key: "kanto_shinetsu" },
  { pref: "山梨", key: "kanto_shinetsu" },
  { pref: "新潟", key: "kanto_shinetsu" },
  { pref: "長野", key: "kanto_shinetsu" },
  { pref: "富山", key: "chubu_hokuriku" },
  { pref: "石川", key: "chubu_hokuriku" },
  { pref: "福井", key: "chubu_hokuriku" },
  { pref: "岐阜", key: "chubu_hokuriku" },
  { pref: "静岡", key: "chubu_hokuriku" },
  { pref: "愛知", key: "chubu_hokuriku" },
  { pref: "三重", key: "chubu_hokuriku" },
  { pref: "滋賀", key: "shikoku_kansai" },
  { pref: "京都", key: "shikoku_kansai" },
  { pref: "大阪", key: "shikoku_kansai" },
  { pref: "兵庫", key: "shikoku_kansai" },
  { pref: "奈良", key: "shikoku_kansai" },
  { pref: "和歌山", key: "shikoku_kansai" },
  { pref: "徳島", key: "shikoku_kansai" },
  { pref: "香川", key: "shikoku_kansai" },
  { pref: "愛媛", key: "shikoku_kansai" },
  { pref: "高知", key: "shikoku_kansai" },
  { pref: "鳥取", key: "kyushu_chugoku" },
  { pref: "島根", key: "kyushu_chugoku" },
  { pref: "岡山", key: "kyushu_chugoku" },
  { pref: "広島", key: "kyushu_chugoku" },
  { pref: "山口", key: "kyushu_chugoku" },
  { pref: "福岡", key: "kyushu_chugoku" },
  { pref: "佐賀", key: "kyushu_chugoku" },
  { pref: "長崎", key: "kyushu_chugoku" },
  { pref: "熊本", key: "kyushu_chugoku" },
  { pref: "大分", key: "kyushu_chugoku" },
  { pref: "宮崎", key: "kyushu_chugoku" },
  { pref: "鹿児島", key: "kyushu_chugoku" },
];

function regionKeyFromPostalDigits(digits: string): ShippingRegion["key"] | null {
  if (digits.length < 2) return null;
  const p2 = Number(digits.slice(0, 2));
  if (p2 === 0 || (p2 >= 4 && p2 <= 9) || p2 === 90) return "hokkaido_okinawa";
  if (p2 >= 1 && p2 <= 3) return "tohoku";
  if (p2 >= 96 && p2 <= 99) return "tohoku";
  if ((p2 >= 10 && p2 <= 40) || p2 === 94 || p2 === 95) return "kanto_shinetsu";
  if ((p2 >= 41 && p2 <= 51) || (p2 >= 91 && p2 <= 93)) return "chubu_hokuriku";
  if ((p2 >= 52 && p2 <= 67) || (p2 >= 76 && p2 <= 79)) return "shikoku_kansai";
  if ((p2 >= 68 && p2 <= 75) || (p2 >= 80 && p2 <= 89)) return "kyushu_chugoku";
  return null;
}

/**
 * 住所文字列または郵便番号から、福岡発ヤマトクール冷凍便（60サイズ）の該当エリアを返す
 */
export function resolveSampleShippingRegion(
  address?: string | null,
  postalCode?: string | null
): ShippingRegion | null {
  const addr = (address ?? "").trim();
  if (addr) {
    for (const item of PREF_TO_REGION_KEY) {
      if (addr.includes(item.pref)) {
        return SHIPPING_REGIONS.find((r) => r.key === item.key) ?? null;
      }
    }
  }
  const digits = (postalCode ?? "")
    .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/[^\d]/g, "");
  const byZip = regionKeyFromPostalDigits(digits);
  if (!byZip) return null;
  return SHIPPING_REGIONS.find((r) => r.key === byZip) ?? null;
}

export interface SamplePrecheckInput {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  postalCode: string;
  address: string;
}

/**
 * 確認ポップアップを開く前のクライアント側軽量バリデーション
 * 不備があれば最初のエラーメッセージを返し、OKなら null を返す
 */
export function validateSampleBeforeConfirm(input: SamplePrecheckInput): string | null {
  if (!input.companyName.trim()) return "お店・施設名をご入力ください。";
  if (!input.contactName.trim()) return "ご担当者名をご入力ください。";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    return "有効なメールアドレスをご入力ください。";
  }
  const phoneDigits = input.phone
    .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/[^\d]/g, "");
  if (!/^0\d{9,10}$/.test(phoneDigits)) {
    return "0から始まる10〜11桁の電話番号をご入力ください。";
  }
  const zipDigits = input.postalCode
    .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/[^\d]/g, "");
  if (zipDigits.length !== 7) {
    return "郵便番号は7桁の数字でご入力ください（例：810-0022）。";
  }
  if (!input.address.trim() || !/[\d０-９一二三四五六七八九十]/.test(input.address)) {
    return "お届け先ご住所を番地までご入力ください。";
  }
  return null;
}

/**
 * フォーム内の hidden input（sampleMode / sampleFlavors）から表示用の味要約を作る
 */
export function summarizeSampleFlavorsFromForm(form: HTMLFormElement | null): string {
  if (!form) return "おまかせ6個";
  const fd = new FormData(form);
  const mode = String(fd.get("sampleMode") ?? "omakase");
  const raw = String(fd.get("sampleFlavors") ?? "[]");
  if (mode === "omakase") return "おまかせ6個";
  try {
    const items = JSON.parse(raw) as Array<{ flavor?: string; qty?: number }>;
    if (!Array.isArray(items) || items.length === 0) return "おまかせ6個";
    const total = items.reduce((s, i) => s + Number(i.qty ?? 0), 0);
    const parts = items.map((i) => `${i.flavor ?? ""}×${i.qty ?? 0}`).join("、");
    const rem = 6 - total;
    return rem > 0 ? `${parts}（残り${rem}個はおまかせ）` : parts;
  } catch {
    return "おまかせ6個";
  }
}
