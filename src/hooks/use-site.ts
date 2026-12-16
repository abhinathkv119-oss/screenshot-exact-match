import { useEffect, useState } from "react";

import { supabase } from "@/integrations/supabase/client";
import { site } from "@/data/site";
import { fileUrl, type Profile } from "@/lib/portfolio";

/** Which section is currently in the middle of the screen. */
export function useActiveSection(ids: readonly string[]): string {
  const [active, setActive] = useState(ids[0] ?? "");

  useEffect(() => {
    const elements = ids.flatMap((id) => {
      const element = document.getElementById(id);
      return element ? [element] : [];
    });
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const element of elements) observer.observe(element);
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

export function useScrolled(threshold = 12): boolean {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > threshold);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [threshold]);
  return scrolled;
}

/** True only for the signed-in site owner. Used to reveal owner shortcuts; data stays protected server-side. */
export function useIsOwner(): boolean {
  const [isOwner, setIsOwner] = useState(false);
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const { data } = await supabase.auth.getSession();
      const userId = data.session?.user.id;
      if (!userId) return;
      const { data: hasRole } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
      if (!cancelled) setIsOwner(hasRole === true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);
  return isOwner;
}

export type ResumeLinks = { view: string; download: string; fileName: string; isPlaceholder: boolean };

/** The uploaded resume when there is one, otherwise the placeholder PDF. */
export function getResumeLinks(profile: Profile): ResumeLinks {
  if (profile.resume_path) {
    const fileName = profile.resume_file_name ?? site.placeholderResume.fileName;
    return {
      view: fileUrl(profile.resume_path),
      download: fileUrl(profile.resume_path, fileName),
      fileName,
      isPlaceholder: false,
    };
  }
  return {
    view: site.placeholderResume.href,
    download: site.placeholderResume.href,
    fileName: site.placeholderResume.fileName,
    isPlaceholder: true,
  };
}
