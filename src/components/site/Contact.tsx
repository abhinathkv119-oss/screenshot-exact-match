import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  CircleAlert,
  CircleCheck,
  Facebook,
  Github,
  Instagram,
  Link2,
  Linkedin,
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
  Send,
  UserRound,
} from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/data/site";
import { submitContactMessage } from "@/lib/contact.functions";
import { contactSchema, type ContactInput } from "@/lib/contact.schema";
import { safeUrl, type Profile } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

import { Reveal, Section, SectionHeading } from "./primitives";

export function socialLinks(profile: Profile) {
  return [
    { label: "LinkedIn", icon: Linkedin, url: safeUrl(profile.linkedin_url) },
    { label: "Instagram", icon: Instagram, url: safeUrl(profile.instagram_url) },
    { label: "Facebook", icon: Facebook, url: safeUrl(profile.facebook_url) },
    { label: "GitHub", icon: Github, url: safeUrl(profile.github_url) },
  ];
}

function InfoRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
      <span className="grid size-11 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-cyan [&_svg]:size-4.5">
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </dt>
        <dd className="mt-0.5 break-words text-sm font-medium text-soft">{children}</dd>
      </div>
    </div>
  );
}

function Pending() {
  return <span className="font-normal italic text-muted-foreground">To be added soon</span>;
}

const linkClass = "underline decoration-cyan/50 underline-offset-4 hover:text-foreground";

function Field({
  label,
  error,
  optional = false,
  children,
}: {
  label: string;
  error: string | undefined;
  optional?: boolean;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => React.ReactNode;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div>
      <Label htmlFor={id} className="text-sm text-soft">
        {label}
        {optional ? <span className="ml-1 text-muted-foreground">(optional)</span> : null}
      </Label>
      <div className="mt-2">
        {children({
          id,
          "aria-invalid": error !== undefined,
          ...(error !== undefined ? { "aria-describedby": errorId } : {}),
        })}
      </div>
      {error !== undefined ? (
        <p id={errorId} className="mt-1.5 flex items-center gap-1.5 text-sm text-destructive">
          <CircleAlert aria-hidden="true" className="size-3.5 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

const inputClass =
  "h-12 rounded-xl border-input bg-background/60 px-4 text-base aria-invalid:border-destructive md:text-base";

function ContactForm({ presetSubject }: { presetSubject: string }) {
  const startedAt = useRef(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const [sent, setSent] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { fullName: "", email: "", phone: "", subject: "", message: "" },
  });
  const { errors } = form.formState;

  useEffect(() => {
    startedAt.current = Date.now();
  }, [sent]);

  useEffect(() => {
    if (presetSubject) {
      form.setValue("subject", presetSubject, { shouldValidate: false });
      setSent(false);
    }
  }, [presetSubject, form]);

  const submit = useServerFn(submitContactMessage);
  const mutation = useMutation({
    mutationFn: (values: ContactInput) =>
      submit({
        data: {
          ...values,
          website: honeypot.current?.value ?? "",
          elapsedMs: Math.max(0, Date.now() - startedAt.current),
        },
      }),
    onMutate: () => setFailure(null),
    onSuccess: (result) => {
      if (result.ok) {
        setSent(true);
        form.reset();
      } else {
        setFailure(result.error);
      }
    },
    onError: () =>
      setFailure("Your message could not be sent. Please check your connection and try again."),
  });

  if (sent) {
    return (
      <div role="status" className="grid place-items-center gap-4 py-10 text-center">
        <span className="grid size-16 place-items-center rounded-full border border-cyan/40 bg-cyan/10 text-cyan">
          <CircleCheck aria-hidden="true" className="size-8" />
        </span>
        <h3 className="text-2xl font-extrabold">Message received</h3>
        <p className="max-w-sm text-sm leading-relaxed text-soft">
          Thank you for reaching out. Your message has been delivered to {site.name}.
        </p>
        <Button type="button" variant="glass" size="pill" onClick={() => setSent(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit((values) => mutation.mutate(values))}
      className="grid gap-5"
      aria-label="Contact form"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" error={errors.fullName?.message}>
          {(props) => (
            <Input {...props} {...form.register("fullName")} autoComplete="name" className={inputClass} />
          )}
        </Field>
        <Field label="Email Address" error={errors.email?.message}>
          {(props) => (
            <Input
              {...props}
              {...form.register("email")}
              type="email"
              autoComplete="email"
              className={inputClass}
            />
          )}
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone Number" optional error={errors.phone?.message}>
          {(props) => (
            <Input
              {...props}
              {...form.register("phone")}
              type="tel"
              autoComplete="tel"
              className={inputClass}
            />
          )}
        </Field>
        <Field label="Subject" error={errors.subject?.message}>
          {(props) => <Input {...props} {...form.register("subject")} className={inputClass} />}
        </Field>
      </div>
      <Field label="Message" error={errors.message?.message}>
        {(props) => (
          <Textarea
            {...props}
            {...form.register("message")}
            rows={6}
            className={cn(inputClass, "h-auto min-h-36 py-3")}
          />
        )}
      </Field>

      {/* Spam trap: hidden from people, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          Website
          <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {failure !== null ? (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-soft"
        >
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-destructive" />
          {failure}
        </p>
      ) : null}

      <Button type="submit" variant="brand" size="xl" disabled={mutation.isPending} className="w-full sm:w-fit">
        {mutation.isPending ? <LoaderCircle className="animate-spin" /> : <Send />}
        {mutation.isPending ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}

export function Contact({ profile, presetSubject }: { profile: Profile; presetSubject: string }) {
  const socials = socialLinks(profile);
  const liveSocials = socials.filter((social) => social.url !== null);
  const linkedin = socials[0]?.url ?? null;
  const instagram = socials[1]?.url ?? null;
  const otherLinks = profile.other_links.flatMap((link) => {
    const url = safeUrl(link.url);
    return url ? [{ label: link.label, url }] : [];
  });

  return (
    <Section id="contact">
      <SectionHeading
        id="contact-title"
        eyebrow="Contact"
        title="Let's Connect & Grow Together"
        description="Have an opportunity, project, or collaboration in mind? I'd love to connect with you."
      />

      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal className="glass rounded-3xl p-6 sm:p-8">
          <h3 className="text-xl font-bold">Contact information</h3>
          <dl className="mt-6 grid gap-5">
            <InfoRow icon={<UserRound />} label="Name">
              {site.name}
            </InfoRow>
            <InfoRow icon={<MapPin />} label="Location">
              {site.location}
            </InfoRow>
            <InfoRow icon={<Mail />} label="Email">
              {profile.email ? (
                <a href={`mailto:${profile.email}`} className={linkClass}>
                  {profile.email}
                </a>
              ) : (
                <Pending />
              )}
            </InfoRow>
            <InfoRow icon={<Phone />} label="Phone">
              {profile.phone ? (
                <a href={`tel:${profile.phone.replace(/[^0-9+]/g, "")}`} className={linkClass}>
                  {profile.phone}
                </a>
              ) : (
                <Pending />
              )}
            </InfoRow>
            <InfoRow icon={<Linkedin />} label="LinkedIn">
              {linkedin ? (
                <a href={linkedin} target="_blank" rel="noreferrer" className={linkClass}>
                  View LinkedIn profile
                </a>
              ) : (
                <Pending />
              )}
            </InfoRow>
            <InfoRow icon={<Instagram />} label="Instagram">
              {instagram ? (
                <a href={instagram} target="_blank" rel="noreferrer" className={linkClass}>
                  View Instagram profile
                </a>
              ) : (
                <Pending />
              )}
            </InfoRow>
            <InfoRow icon={<Link2 />} label="Other portfolio links">
              {otherLinks.length > 0 ? (
                <ul className="space-y-1">
                  {otherLinks.map((link) => (
                    <li key={link.url}>
                      <a href={link.url} target="_blank" rel="noreferrer" className={linkClass}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <Pending />
              )}
            </InfoRow>
          </dl>

          {liveSocials.length > 0 ? (
            <ul className="mt-8 flex gap-3 border-t border-border pt-6">
              {liveSocials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.url ?? undefined}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${site.name} on ${social.label}`}
                    className="grid size-11 place-items-center rounded-full border border-border bg-foreground/5 text-soft transition-all hover:-translate-y-0.5 hover:border-cyan/60 hover:text-cyan"
                  >
                    <social.icon aria-hidden="true" className="size-4.5" />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </Reveal>

        <Reveal delay={0.08} className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
          <h3 className="text-xl font-bold">Send me a message</h3>
          <p className="mb-6 mt-2 text-sm text-muted-foreground">
            Fill in the form and I'll get back to you.
          </p>
          <ContactForm presetSubject={presetSubject} />
        </Reveal>
      </div>

      <Reveal className="mt-12">
        <div className="bg-brand relative overflow-hidden rounded-3xl p-8 text-primary-foreground sm:p-12">
          <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h3 className="text-2xl font-extrabold sm:text-3xl">
                Looking for an Aspiring Digital Marketer?
              </h3>
              <p className="mt-3 text-base font-medium">
                Let's connect and discuss internship, entry-level opportunities, or digital
                marketing collaborations.
              </p>
            </div>
            <Button
              asChild
              size="xl"
              className="bg-background text-foreground shadow-none hover:bg-background/90"
            >
              <a href="#contact-title">
                <Mail />
                Get in Touch
              </a>
            </Button>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
