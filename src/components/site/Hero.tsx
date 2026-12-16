import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Download,
  Heart,
  MessageCircle,
  Pause,
  Play,
  Search,
  Share2,
  Target,
  TrendingUp,
} from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { hero, site } from "@/data/site";
import type { ResumeLinks } from "@/hooks/use-site";
import { cn } from "@/lib/utils";

import { Portrait } from "./Portrait";

function RoleRotator() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setIndex((value) => (value + 1) % hero.roles.length), 2800);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <div className="mt-6 flex items-center gap-3">
      <div className="flex h-11 min-w-0 items-center gap-3 rounded-full border border-primary/30 bg-primary/10 pl-4 pr-5">
        <span aria-hidden="true" className="bg-brand size-2 shrink-0 rounded-full" />
        <div className="relative h-6 min-w-0 overflow-hidden" aria-live="off">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={index}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="truncate font-display text-base font-bold text-foreground"
            >
              {hero.roles[index]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
      <Button
        type="button"
        variant="glass"
        size="icon"
        className="size-9 shrink-0 rounded-full"
        onClick={() => setPlaying((value) => !value)}
        aria-label={playing ? "Pause rotating titles" : "Play rotating titles"}
      >
        {playing ? <Pause /> : <Play />}
      </Button>
    </div>
  );
}

function FloatCard({
  className,
  children,
  slow = false,
}: {
  className?: string;
  children: React.ReactNode;
  slow?: boolean;
}) {
  return (
    <div
      className={cn(
        "glass absolute rounded-2xl p-3.5",
        slow ? "animate-float-slow" : "animate-float",
        className,
      )}
    >
      {children}
    </div>
  );
}

function CardLabel({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-wider text-soft [&_svg]:size-3.5 [&_svg]:text-cyan">
      {icon}
      {children}
    </p>
  );
}

/** Decorative dashboard-style composition. The charts are illustrations, not real results. */
function HeroVisual({ photoPath }: { photoPath: string | null }) {
  return (
    <div className="relative mx-auto w-full max-w-[34rem]">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 size-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/30 blur-[90px]"
      />
      <div className="relative px-[13%] py-[7%]">
        <Portrait photoPath={photoPath} priority />
      </div>

      <div aria-hidden="true">
        <FloatCard className="left-0 top-[4%] w-[46%] max-w-52">
          <CardLabel icon={<TrendingUp />}>SEO Analytics</CardLabel>
          <svg viewBox="0 0 160 60" className="mt-2 w-full" fill="none">
            <defs>
              <linearGradient id="hero-line" x1="0" x2="1">
                <stop offset="0" stopColor="var(--primary)" />
                <stop offset="1" stopColor="var(--cyan)" />
              </linearGradient>
              <linearGradient id="hero-area" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="var(--cyan)" stopOpacity="0.35" />
                <stop offset="1" stopColor="var(--cyan)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M2 50 C 22 46, 30 36, 48 38 S 76 22, 96 26 S 128 8, 158 6 V60 H2 Z" fill="url(#hero-area)" />
            <path
              d="M2 50 C 22 46, 30 36, 48 38 S 76 22, 96 26 S 128 8, 158 6"
              stroke="url(#hero-line)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </FloatCard>

        <FloatCard slow className="right-0 top-[20%] w-[40%] max-w-44">
          <CardLabel icon={<Search />}>Website Traffic</CardLabel>
          <div className="mt-3 flex h-14 items-end gap-1.5">
            {[35, 50, 42, 66, 58, 82, 100].map((height, i) => (
              <span
                key={i}
                className={cn("flex-1 rounded-t-sm", i === 6 ? "bg-highlight" : "bg-brand")}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </FloatCard>

        <FloatCard slow className="bottom-[22%] left-0 hidden w-[38%] max-w-44 sm:block">
          <CardLabel icon={<Share2 />}>Social Media</CardLabel>
          <div className="mt-3 flex items-center gap-2 text-cyan">
            <span className="grid size-8 place-items-center rounded-lg bg-primary/20">
              <Heart className="size-4" />
            </span>
            <span className="grid size-8 place-items-center rounded-lg bg-primary/20">
              <MessageCircle className="size-4" />
            </span>
            <span className="grid size-8 place-items-center rounded-lg bg-primary/20">
              <Share2 className="size-4" />
            </span>
          </div>
        </FloatCard>

        <FloatCard className="bottom-[3%] right-[2%] w-[50%] max-w-56">
          <CardLabel icon={<Target />}>Ads & Keywords</CardLabel>
          <div className="mt-2.5 flex flex-wrap gap-1.5 text-[0.7rem] font-medium">
            <span className="rounded-full bg-primary/25 px-2 py-0.5 text-soft">search ads</span>
            <span className="rounded-full bg-cyan/20 px-2 py-0.5 text-cyan">keyword ideas</span>
            <span className="rounded-full bg-highlight/20 px-2 py-0.5 text-highlight">growth</span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-foreground/10">
            <span className="bg-brand block h-full w-2/3 rounded-full" />
          </div>
        </FloatCard>
      </div>
    </div>
  );
}

export function Hero({ resume, photoPath }: { resume: ResumeLinks; photoPath: string | null }) {
  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="relative isolate overflow-hidden pb-20 pt-28 sm:pt-36 lg:pb-28 lg:pt-40"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="grid-backdrop absolute inset-0" />
        <div className="absolute -left-40 top-10 size-[32rem] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 size-[28rem] rounded-full bg-cyan/15 blur-[120px]" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-3.5 py-1.5 text-xs font-semibold text-cyan">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan" />
            </span>
            {site.availability}
          </p>

          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.28em] text-soft">
            {hero.eyebrow}
          </p>
          <h1
            id="home-title"
            className="mt-4 text-[2.6rem] font-extrabold leading-[1.05] text-balance sm:text-6xl xl:text-7xl"
          >
            Turning <span className="text-gradient">Digital Ideas</span> Into Measurable{" "}
            <span className="text-gradient">Growth.</span>
          </h1>

          <RoleRotator />

          <p className="mt-6 max-w-xl text-base leading-relaxed text-soft sm:text-lg">
            {hero.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild variant="brand" size="xl">
              <a href="#projects">
                Explore My Work
                <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="glass" size="xl">
              <a href={resume.download} download={resume.fileName}>
                <Download />
                Download My Resume
              </a>
            </Button>
            <Button asChild variant="ghost" size="xl" className="text-soft hover:text-foreground">
              <a href="#contact">Let's Connect</a>
            </Button>
          </div>

          <p className="mt-8 max-w-xl border-l-2 border-primary/60 pl-4 text-sm leading-relaxed text-muted-foreground">
            {hero.note}
          </p>
        </div>

        <HeroVisual photoPath={photoPath} />
      </div>
    </section>
  );
}
