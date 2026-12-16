import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { navItems } from "@/data/site";
import { useActiveSection, useScrolled, type ResumeLinks } from "@/hooks/use-site";
import { cn } from "@/lib/utils";

import { Logo } from "./primitives";

const sectionIds = navItems.map((item) => item.id);

export function Navbar({ resume }: { resume: ResumeLinks }) {
  const scrolled = useScrolled();
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300",
        scrolled || open
          ? "border-border bg-background/80 backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:h-[4.5rem] sm:px-8">
        <a href="#home" aria-label="Abhinath — back to top" className="rounded-xl">
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "location" : undefined}
                  className={cn(
                    "relative rounded-full px-3 py-2 text-sm font-medium transition-colors",
                    active === item.id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "bg-brand absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full transition-opacity",
                      active === item.id ? "opacity-100" : "opacity-0",
                    )}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="glass" size="pill" className="hidden sm:inline-flex">
            <a href={resume.download} download={resume.fileName}>
              <Download />
              Download Resume
            </a>
          </Button>
          <Button asChild variant="brand" size="pill" className="hidden sm:inline-flex">
            <a href="#contact">Let's Connect</a>
          </Button>
          <Button
            type="button"
            variant="glass"
            size="icon"
            className="size-10 rounded-full xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border px-5 pb-6 pt-3 sm:px-8 xl:hidden"
        >
          <ul className="grid gap-1 sm:grid-cols-2">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === item.id ? "location" : undefined}
                  className={cn(
                    "block rounded-xl px-4 py-3 text-base font-medium transition-colors",
                    active === item.id
                      ? "bg-primary/15 text-foreground"
                      : "text-soft hover:bg-foreground/5",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-2 sm:hidden">
            <Button asChild variant="glass" size="xl">
              <a href={resume.download} download={resume.fileName} onClick={() => setOpen(false)}>
                <Download />
                Download Resume
              </a>
            </Button>
            <Button asChild variant="brand" size="xl">
              <a href="#contact" onClick={() => setOpen(false)}>
                Let's Connect
              </a>
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
