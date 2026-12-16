import { site } from "@/data/site";
import { fileUrl } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

/** Profile photo, or a monogram placeholder until a photo is uploaded from the owner area. */
export function Portrait({
  photoPath,
  priority = false,
  className,
}: {
  photoPath: string | null;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-primary/30 bg-card shadow-glow",
        className,
      )}
    >
      {photoPath ? (
        <img
          src={fileUrl(photoPath)}
          alt={`Portrait of ${site.name}, ${site.shortTitle}`}
          width={640}
          height={800}
          {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
          className="size-full object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={`${site.name} — profile photo coming soon`}
          className="relative grid size-full place-items-center bg-[radial-gradient(circle_at_30%_20%,color-mix(in_oklab,var(--primary)_45%,transparent),transparent_60%),radial-gradient(circle_at_80%_90%,color-mix(in_oklab,var(--cyan)_35%,transparent),transparent_55%)]"
        >
          <div className="grid-backdrop absolute inset-0" />
          <div className="relative text-center">
            <span className="text-gradient font-display text-7xl font-extrabold tracking-tighter sm:text-8xl">
              {site.monogram}
            </span>
            <p className="mt-3 font-display text-sm font-bold tracking-[0.3em] text-soft">
              {site.name.toUpperCase()}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">Photo coming soon</p>
          </div>
        </div>
      )}
    </div>
  );
}
