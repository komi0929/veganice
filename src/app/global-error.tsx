"use client";

import { useEffect } from "react";
import { reportRuntimeError } from "@/app/lib/reportRuntimeError";

export default function LpGlobalErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    void reportRuntimeError({
      surface: "global_boundary",
      errorMessage: error.message || "Unknown LP global boundary error",
      errorStack: error.stack ?? null,
      meta: { digest: error.digest ?? null },
    });
  }, [error]);

  return (
    <html lang="ja">
      <body className="flex min-h-screen items-center justify-center bg-stone-50 px-4 py-16 text-stone-800">
        <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-sm">
          <h2 className="text-base font-semibold">
            ページの読み込み中に一時的な問題が発生しました
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            お手数ですが、もう一度読み込むボタンを押して再度お試しください。
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="mt-5 inline-flex items-center justify-center rounded-xl bg-stone-800 px-5 py-2.5 text-sm font-medium text-white"
          >
            もう一度読み込む
          </button>
        </div>
      </body>
    </html>
  );
}
