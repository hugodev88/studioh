import Image from "next/image";

export function PageHero({ eyebrow, title, highlighted, description }: { eyebrow: string; title: string; highlighted?: string; description: string }) {
  return (
    <section className="relative min-h-[470px] overflow-hidden border-b border-white/[0.07]">
      <div className="studio-grid absolute inset-0 opacity-50" />
      <div className="absolute right-[-8%] top-0 h-full w-[58%] opacity-55">
        <Image src="/images/hero-architecture.png" alt="" fill sizes="58vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0f19] via-[#0b0f19]/60 to-transparent" />
      </div>
      <div className="site-container relative flex min-h-[470px] items-center py-16">
        <div className="max-w-4xl">
          <p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-300"><span className="h-px w-10 bg-violet-400" />{eyebrow}</p>
          <h1 className="text-[clamp(3.25rem,7vw,6.2rem)] font-bold leading-[0.92] tracking-[-0.06em]">{title}{highlighted && <>{" "}<span className="violet-text">{highlighted}</span></>}</h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">{description}</p>
        </div>
      </div>
    </section>
  );
}
