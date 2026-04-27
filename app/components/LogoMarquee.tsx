"use client";

const logos = [
  "Dropbox",
  "Webflow",
  "Spotify",
  "Motorola",
  "Remessa",
  "Slack",
  "Figma",
  "Notion",
];

export function LogoMarquee() {
  return (
    <section className="bg-cream pb-16 pt-10">
      <div className="container-page flex flex-col items-center">
        <span className="chip mb-10">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-peach-500)]" />
          500+ brands paying creators with paymetopost
        </span>

        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <div className="pmp-marquee flex w-max gap-16 pr-16">
            {[...logos, ...logos].map((l, i) => (
              <span
                key={`${l}-${i}`}
                className="text-display flex items-center gap-2 whitespace-nowrap text-2xl text-[var(--color-ink-soft)]/70 grayscale transition hover:grayscale-0"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#ffb7c8] to-[#ff7a2a] text-xs font-bold text-white">
                  {l[0]}
                </span>
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
