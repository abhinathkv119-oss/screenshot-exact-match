import { Link } from "@tanstack/react-router";
import { ArrowUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { footerLinks, site } from "@/data/site";
import { useScrolled } from "@/hooks/use-site";
import type { Profile } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

import { socialLinks } from "./Contact";
import { Logo } from "./primitives";

export function Footer({ profile }: { profile: Profile }) {
  const socials = socialLinks(profile).filter((social) => social.url !== null);

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 text-sm font-semibold text-soft">{site.shortTitle}.</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            "{site.tagline}"
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider">Quick links</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {footerLinks.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="text-muted-foreground transition-colors hover:text-cyan">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-wider">Social</h2>
          {socials.length > 0 ? (
            <ul className="mt-4 flex gap-3">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.url ?? undefined}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${site.name} on ${social.label}`}
                    className="grid size-10 place-items-center rounded-full border border-border bg-foreground/5 text-soft transition-all hover:-translate-y-0.5 hover:border-cyan/60 hover:text-cyan"
                  >
                    <social.icon aria-hidden="true" className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">
              LinkedIn, Instagram, Facebook and GitHub links will be added here soon.
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-sm text-muted-foreground sm:flex-row sm:px-8">
          <p>Designed &amp; Built with Passion by {site.name}.</p>
          <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span>
              © {new Date().getFullYear()} {site.name}. All Rights Reserved.
            </span>
            <Link to="/admin" className="underline-offset-4 hover:text-soft hover:underline">
              Owner sign-in
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function BackToTop() {
  const visible = useScrolled(700);
  return (
    <Button
      asChild
      variant="brand"
      size="icon"
      className={cn(
        "fixed bottom-5 right-5 z-30 size-12 rounded-full transition-all duration-300",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <a href="#home" aria-label="Back to top" tabIndex={visible ? 0 : -1}>
        <ArrowUp className="size-5" />
      </a>
    </Button>
  );
}
