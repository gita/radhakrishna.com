import Link from "next/link";
import Image from "next/image";
import { nav, network, social, site } from "@/lib/site";

/** The foundation is in India, but build servers run on UTC. */
const currentYear = () =>
  new Intl.DateTimeFormat("en", { year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date());

/** Server-rendered footer. Carries the org entity graph (docs/03 §8). */
export function SiteFooter() {
  return (
    <footer
      // pb on mobile reserves room for the fixed app bar, so the last line of
      // the footer is never parked underneath it.
      className="border-t border-border bg-secondary/40 pb-20 md:pb-0"
    >
      <div className="container grid gap-10 py-14 md:grid-cols-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <Image
              src="/brand/morpankh.png"
              alt=""
              width={40}
              height={40}
              className="size-9 rounded-full"
            />
            <span className="font-serif text-lg font-semibold">
              Radhakrishna<span className="text-gold">.com</span>
            </span>
          </div>
          <p className="max-w-xs text-sm text-muted-foreground">
            {site.tagline}. Stories, teachings, prayers, festivals, and temples
            of Shri Radha Krishna.
          </p>
        </div>

        <FooterCol title="Explore" links={nav} />
        <FooterCol title="Our network" links={network} external />

        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Follow
          </h3>
          <ul className="space-y-2 text-sm">
            {social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  className="text-foreground/75 transition-colors hover:text-divine"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border/70">
        <div className="container flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground sm:flex-row">
          <p>
            &copy; {currentYear()}{" "}
            <a
              href={site.foundation.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/80 underline-offset-2 hover:text-divine hover:underline"
            >
              {site.foundation.label}
            </a>
          </p>
          <div className="flex gap-4">
            <Link href="/about" className="hover:text-foreground">
              About
            </Link>
            <Link href="/lineage" className="hover:text-foreground">
              Our lineage
            </Link>
            <Link href="/privacy" className="hover:text-foreground">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
  external,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
  external?: boolean;
}) {
  return (
    <div className="space-y-3">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </h3>
      <ul className="space-y-2 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            {external ? (
              <a
                href={l.href}
                className="text-foreground/75 transition-colors hover:text-divine"
                target="_blank"
                rel="noopener noreferrer"
              >
                {l.label}
              </a>
            ) : (
              <Link
                href={l.href}
                className="text-foreground/75 transition-colors hover:text-divine"
              >
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
