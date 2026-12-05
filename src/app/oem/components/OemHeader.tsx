"use client";

import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

interface OemHeaderProps {
  isPlanPage?: boolean;
  isGuidePage?: boolean;
}

const NAV_ITEMS = [
  { id: "for-whom", label: "こんな方に" },
  { id: "about-oem", label: "選ばれる理由" },
  { id: "courses", label: "2つの作り方" },
  { id: "flavors", label: "11種の味" },
  { id: "simulator", label: "料金試算" },
  { id: "faq", label: "よくある質問" },
] as const;

function OemHeaderInner({ logoHref, isGuidePage }: { logoHref: string; isGuidePage: boolean }) {
  const hrefFor = (id: string) => {
    if (isGuidePage && id !== "faq") {
      return `/oem#${id}`;
    }
    return `#${id}`;
  };
  const contactHref = isGuidePage ? "/oem#contact-form" : "#contact-form";

  return (
    <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6">
      <Link href={logoHref} className="relative flex h-8 shrink-0 items-center">
        <Image
          src="/images/logo_horizontal.png"
          alt="SoyStories — plant base sweets"
          width={168}
          height={34}
          className="h-7 w-auto sm:h-8"
          priority
        />
      </Link>

      <div className="hidden items-center gap-5 lg:flex">
        <nav
          className="flex items-center gap-4 text-xs font-bold text-gray-600 xl:gap-5 xl:text-sm"
          aria-label="OEMページ内ナビ"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={hrefFor(item.id)}
              className="hover:text-brand whitespace-nowrap transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={contactHref}
          className="bg-cta hover:bg-cta-hover rounded-full px-5 py-2 text-xs font-bold whitespace-nowrap text-white shadow-2xs transition-colors xl:text-sm"
        >
          無料相談・サンプル申込
        </a>
      </div>

      <div className="flex items-center gap-2 lg:hidden">
        <a
          href={hrefFor("faq")}
          className="text-brand border-brand/30 rounded-full border bg-[#fafaf8] px-3 py-1.5 text-[11px] font-bold"
        >
          Q&amp;A検索
        </a>
        <a
          href={contactHref}
          className="bg-cta hover:bg-cta-hover rounded-full px-3.5 py-1.5 text-[11px] font-bold text-white"
        >
          相談・サンプル
        </a>
      </div>
    </div>
  );
}

function OemHeaderContent({ isPlanPage: propIsPlanPage, isGuidePage = false }: OemHeaderProps) {
  const pathname = usePathname() ?? "/oem";
  const searchParams = useSearchParams();
  const isPlanPage = propIsPlanPage ?? pathname.startsWith("/oem/plan");

  const qs = searchParams.toString();
  const querySuffix = qs ? `?${qs}` : "";
  const logoHref = `${isPlanPage ? "/oem/plan" : "/oem"}${querySuffix}`;

  return <OemHeaderInner logoHref={logoHref} isGuidePage={isGuidePage} />;
}

export default function OemHeader({ isPlanPage = false, isGuidePage = false }: OemHeaderProps) {
  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-gray-100 bg-white/95 py-3 backdrop-blur-xs">
      <Suspense
        fallback={
          <OemHeaderInner logoHref={isPlanPage ? "/oem/plan" : "/oem"} isGuidePage={isGuidePage} />
        }
      >
        <OemHeaderContent isPlanPage={isPlanPage} isGuidePage={isGuidePage} />
      </Suspense>
    </header>
  );
}
