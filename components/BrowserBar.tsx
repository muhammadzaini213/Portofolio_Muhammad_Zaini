/** Bilah atas ala jendela browser, dengan alamat situsnya. */
export function BrowserBar({ link }: { link: string | null }) {
  const host = link && URL.canParse(link) ? new URL(link).hostname.replace(/^www\./, "") : null;

  return (
    <div aria-hidden className="flex items-center gap-1.5 px-4 h-9 bg-[#1f1f1f] border-b border-white/10">
      <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
      <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
      <span className="w-2.5 h-2.5 rounded-full bg-[#fed001]" />
      {host && (
        <span className="ml-3 min-w-0 truncate rounded-full bg-white/5 px-4 py-0.5 font-mono text-[11px] text-white/60">{host}</span>
      )}
    </div>
  );
}
