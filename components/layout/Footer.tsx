import Link from "next/link";
import { siteConfig } from "@/config/site";
import { PageContainer } from "./PageContainer";

export function Footer() {
  return (
    <footer className="border-t border-border bg-white py-12">
      <PageContainer size="max" className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Link href="/" className="text-heading-4 font-bold leading-none" aria-label="Nilo home">
            Nilo
          </Link>
          <p className="mt-4 text-body-small text-foreground-secondary">
            Custom software, AI solutions, and digital experiences designed around your business.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-3 text-body-small font-medium text-foreground-secondary" aria-label="Footer navigation">
          {siteConfig.navigation.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
      </PageContainer>
    </footer>
  );
}
