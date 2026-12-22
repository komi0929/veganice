const FALLBACK_SUPABASE_URL = "https://bnvudcxlvldrpilhcirr.supabase.co";
const FALLBACK_PUB_KEY = "sb_publishable_6OSjYRgADIH8kYj4Jsi66A_WzFxvIRD";

export type RuntimeErrorSurface = "client_boundary" | "global_boundary" | "api_route" | "db_rpc";

export async function reportRuntimeError(params: {
  surface: RuntimeErrorSurface;
  errorMessage: string;
  errorStack?: string | null;
  routePath?: string;
  meta?: Record<string, string | number | boolean | null>;
}): Promise<void> {
  try {
    const baseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || FALLBACK_SUPABASE_URL).replace(
      /\/$/,
      ""
    );
    const pubKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || FALLBACK_PUB_KEY;
    const routePath =
      params.routePath ||
      (typeof window !== "undefined"
        ? `${window.location.pathname}${window.location.search}`
        : "/");

    await fetch(`${baseUrl}/rest/v1/rpc/report_client_runtime_error`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: pubKey,
        Authorization: `Bearer ${pubKey}`,
      },
      body: JSON.stringify({
        p_app_name: "soystories-wholesale-lp",
        p_surface: params.surface,
        p_route_path: routePath,
        p_error_message: params.errorMessage,
        p_error_stack: params.errorStack ?? null,
        p_meta: params.meta ?? {},
      }),
      keepalive: true,
    });
  } catch {
    // 画面表示やフォーム送信に影響させない
  }
}
