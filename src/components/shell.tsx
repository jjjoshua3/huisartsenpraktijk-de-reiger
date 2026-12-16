import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#inhoud" className="skip-link">
        Naar de inhoud
      </a>
      <SiteHeader />
      <main id="inhoud">{children}</main>
      <SiteFooter />
    </>
  );
}
