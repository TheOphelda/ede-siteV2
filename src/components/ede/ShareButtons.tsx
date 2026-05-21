import { useCallback, useMemo, useState } from "react";
import { Facebook, Linkedin, Link2 } from "lucide-react";

function buildShareLinks(fullUrl: string, title: string) {
  const encodedUrl = encodeURIComponent(fullUrl);
  const encodedTitle = encodeURIComponent(title);
  const text = encodeURIComponent(`${title} ${fullUrl}`);
  return {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    whatsapp: `https://wa.me/?text=${text}`,
    addtoany: `https://www.addtoany.com/share#url=${encodedUrl}&title=${encodedTitle}`,
  };
}

type Props = { path: string; title: string };

export function ShareButtons({ path, title }: Props) {
  const [copied, setCopied] = useState(false);
  const fullUrl = useMemo(() => {
    if (typeof window !== "undefined") return `${window.location.origin}${path}`;
    return `https://www.cabinetede.com${path}`;
  }, [path]);
  const links = useMemo(() => buildShareLinks(fullUrl, title), [fullUrl, title]);

  const copyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copier le lien :", fullUrl);
    }
  }, [fullUrl]);

  const more = useCallback(async () => {
    if (navigator.share) await navigator.share({ title, url: fullUrl });
    else window.open(links.addtoany, "_blank", "noopener,noreferrer");
  }, [fullUrl, links.addtoany, title]);

  return (
    <aside className="rounded-xl border border-border bg-surface px-5 py-4">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Partager sur...</h2>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <a href={links.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1877F2] text-white hover:opacity-90">
          <Facebook className="h-4 w-4" />
        </a>
        <a href={links.twitter} target="_blank" rel="noopener noreferrer" aria-label="X"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-white hover:opacity-90 text-xs font-bold">𝕏</a>
        <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A66C2] text-white hover:opacity-90">
          <Linkedin className="h-4 w-4" />
        </a>
        <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white hover:opacity-90 text-sm font-bold">W</a>
        <button type="button" onClick={more} aria-label="Plus d'options"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-forest text-white hover:opacity-90 text-lg leading-none">⋯</button>
        <button type="button" onClick={copyLink}
          className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-navy hover:bg-white">
          <Link2 className="h-3.5 w-3.5" />
          {copied ? "Copié !" : "Copier le lien"}
        </button>
      </div>
    </aside>
  );
}
