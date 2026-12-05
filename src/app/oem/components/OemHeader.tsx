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
  { id: "for-whom", label: "おすすめの方" },
  { id: "about-oem", label: "独自製法" },
  { id: "courses", label: "2つのプラン" },
  { id: "flavors", label: "定番11種" },
  { id: "simulator", label: "販売シミュレーション" },
  { id: "faq", label: "よくある質問" },
] as const;

function OemHeaderInner({
  logoHref,
  isPlanPage,
  isGuidePage,
}: {
  logoHref: string;
  isPlanPage: boolean;
  isGuidePage: boolean;
}) {
  const visibleItems = isPlanPage ? NAV_ITEMS.filter((item) => item.id !== "about-oem") : NAV_ITEMS;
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
          {visibleItems.map((item) => (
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

      <div className="flex items-center lg:hidden">
        <a
          href={contactHref}
          className="bg-cta hover:bg-cta-hover rounded-full px-4 py-1.5 text-xs font-bold text-white"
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

  return <OemHeaderInner logoHref={logoHref} isPlanPage={isPlanPage} isGuidePage={isGuidePage} />;
}

export default function OemHeader({ isPlanPage = false, isGuidePage = false }: OemHeaderProps) {
  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-gray-100 bg-white/95 py-3 backdrop-blur-xs">
      <Suspense
        fallback={
          <OemHeaderInner
            logoHref={isPlanPage ? "/oem/plan" : "/oem"}
            isPlanPage={isPlanPage}
            isGuidePage={isGuidePage}
          />
        }
      >
        <OemHeaderContent isPlanPage={isPlanPage} isGuidePage={isGuidePage} />
      </Suspense>
    </header>
  );
}
