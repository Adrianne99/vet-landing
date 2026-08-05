const columns = [
  {
    title: "For Clinics",
    links: [
      "Clinic Dashboard",
      "Verified Program",
      "Enterprise",
      "Integrations",
    ],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Press", "Contact", "Blog"],
  },
  {
    title: "Support",
    links: ["Help Center", "Community", "Privacy", "Terms", "Status"],
  },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#F4FBF7_0%,#E8F5EE_100%)] pt-20 pb-8 text-ink-soft"
    >
      {/* Playful ambient decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-brand opacity-[0.12] blur-[120px]" />
        <div className="absolute -bottom-32 right-[-10%] h-[420px] w-[420px] rounded-full bg-accent opacity-25 blur-[120px]" />

        {/* Floating paws */}
        <svg
          className="absolute top-14 right-[12%] h-10 w-10 rotate-[-14deg] opacity-40 animate-float-y"
          viewBox="0 0 40 40"
        >
          <PawShape />
        </svg>
        <svg
          className="absolute top-32 left-[6%] h-8 w-8 rotate-[20deg] opacity-35 animate-float-y [animation-delay:1.5s]"
          viewBox="0 0 40 40"
        >
          <PawShape />
        </svg>
        <svg
          className="absolute bottom-24 left-[45%] h-9 w-9 rotate-[8deg] opacity-30 animate-float-y [animation-delay:2.5s]"
          viewBox="0 0 40 40"
        >
          <PawShape />
        </svg>

        {/* Leaf accents */}
        <svg
          className="absolute top-8 left-[38%] h-16 w-16 rotate-[24deg] animate-float-y [animation-delay:1s]"
          viewBox="0 0 60 60"
        >
          <path
            d="M30 6c-14 6-22 18-22 30 12 0 24-8 30-22 4-8 4-14-8-8Z"
            fill="#8FD6B4"
            opacity="0.22"
          />
        </svg>
        <svg
          className="absolute bottom-32 right-[8%] h-14 w-14 rotate-[-30deg] animate-float-y [animation-delay:2s]"
          viewBox="0 0 60 60"
        >
          <path
            d="M30 6c-14 6-22 18-22 30 12 0 24-8 30-22 4-8 4-14-8-8Z"
            fill="#8FD6B4"
            opacity="0.2"
          />
        </svg>
      </div>

      <div className="container-app relative z-1">
        <div className="grid gap-14 border-b border-brand/20 pb-12.5 lg:grid-cols-[1.4fr_3fr]">
          {/* LEFT — Brand block */}
          <div>
            <div className="mb-4 inline-flex items-center justify-between gap-2.5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-brand to-brand-cta shadow-[0_8px_20px_-6px_rgba(92,182,143,0.55)]">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 21s-7-4.35-7-10a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 5.65-7 10-7 10Z"
                    fill="#fff"
                  />
                </svg>
              </span>
              <strong className="font-sans text-[1.4rem] font-extrabold text-ink">
                Vetmates
              </strong>
            </div>

            <p className="mb-6 max-w-80 text-[0.95rem] leading-relaxed text-ink-soft">
              Better care for every pet — every clinic, every day.
            </p>

            {/* Socials */}
            <div className="flex gap-2.5 mt-4">
              {[
                {
                  label: "Twitter",
                  svg: (
                    <path d="M22 5.8a8.4 8.4 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.3 8.3 0 0 1-2.6 1 4.1 4.1 0 0 0-7 3.7A11.7 11.7 0 0 1 3 4.9a4.1 4.1 0 0 0 1.3 5.5A4 4 0 0 1 2.4 10v.1a4.1 4.1 0 0 0 3.3 4 4.1 4.1 0 0 1-1.9.1 4.1 4.1 0 0 0 3.9 2.8A8.3 8.3 0 0 1 2 18.6a11.7 11.7 0 0 0 6.3 1.8c7.6 0 11.7-6.3 11.7-11.7v-.5A8.3 8.3 0 0 0 22 5.8Z" />
                  ),
                  fill: true,
                },
                {
                  label: "Instagram",
                  svg: (
                    <>
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                    </>
                  ),
                  fill: false,
                },
                {
                  label: "LinkedIn",
                  svg: (
                    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.7c0-1.4 0-3.2-2-3.2-2 0-2.3 1.5-2.3 3v5.9h-4V9Z" />
                  ),
                  fill: true,
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand/20 bg-white/70 text-brand-dark shadow-sm transition-[transform,background,color] duration-200 hover:-translate-y-0.5 hover:bg-brand hover:text-white"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill={s.fill ? "currentColor" : "none"}
                    stroke={s.fill ? undefined : "currentColor"}
                    strokeWidth={s.fill ? undefined : 2}
                  >
                    {s.svg}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT — Link columns */}
          <div className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 md:gap-6 md:justify-items-end md:text-right">
            {columns.map((c) => (
              <div key={c.title} className="flex flex-col gap-4">
                <h4 className=" font-sans text-[1rem] font-semibold tracking-[0.14em] uppercase text-brand-dark">
                  {c.title}
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-[0.92rem] font-medium text-ink-soft transition-colors hover:text-brand-dark"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-6.5">
          <small className="inline-flex items-center gap-2 text-[0.85rem] text-ink-mute">
            <span className="text-brand-dark">🐾</span>©{" "}
            {new Date().getFullYear()} Vetmates, Inc. Made with care.
          </small>
          <div className="flex gap-5">
            {["Privacy", "Terms", "Cookies"].map((l) => (
              <a
                key={l}
                href="#"
                className="text-[0.85rem] font-medium text-ink-mute transition-colors hover:text-brand-dark"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function PawShape() {
  return (
    <g fill="#3E9773">
      <ellipse cx="20" cy="26" rx="8" ry="9" />
      <ellipse cx="10" cy="16" rx="3.5" ry="4.5" />
      <ellipse cx="30" cy="16" rx="3.5" ry="4.5" />
      <ellipse cx="15" cy="8" rx="3" ry="4" />
      <ellipse cx="25" cy="8" rx="3" ry="4" />
    </g>
  );
}
