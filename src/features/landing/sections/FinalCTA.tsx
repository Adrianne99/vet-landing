export default function FinalCTA() {
  return (
    <section id="download" className="px-0 py-[clamp(70px,9vw,130px)]">
      <div className="container-app">
        <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#0f5f4c_0%,#14866a_45%,#1faf8b_100%)] shadow-[0_40px_80px_-30px_rgba(20,134,106,0.45)]">
          {/* Ambient glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_25%,rgba(255,255,255,0.22),transparent_55%),radial-gradient(circle_at_85%_75%,rgba(82,214,182,0.4),transparent_55%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-16 h-96 w-96 rounded-full bg-white/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-brand/25 blur-3xl"
          />

          <div className="relative grid gap-10 p-[clamp(28px,5vw,72px)] lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
            {/* LEFT — Copy + store badges */}
            <div className="flex flex-col gap-4">
              <span className="w-fit inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 font-sans text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md before:h-1.5 before:w-1.5 before:rounded-full before:bg-white before:content-['']">
                Ready when you are
              </span>

              <h2 className="mt-6 font-sans text-[clamp(2rem,3.8vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.032em] text-white!">
                Give your pet the calm, caring experience they deserve.
              </h2>

              <p className=" max-w-125 text-[1.05rem] leading-[1.65] text-white/85">
                Book verified vets, keep every record safe, and get help the
                moment you need it — all in one beautifully simple app.
              </p>

              {/* Store download badges */}
              <div className="mt-2 flex flex-wrap gap-3">
                <a
                  href="#playstore"
                  aria-label="Get it on Google Play"
                  className="group inline-flex items-center gap-3 rounded-2xl bg-ink px-5 py-3 shadow-[0_10px_24px_-10px_rgba(0,0,0,0.5)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-ink/95"
                >
                  <svg
                    width="26"
                    height="28"
                    viewBox="0 0 512 555"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <path
                      d="M22.3 12.5C13.4 21.7 8 36 8 54.5v445.9c0 18.6 5.4 32.8 14.3 42L24 543.7 273.6 294.1v-5.9L22.3 12.5z"
                      fill="#00D2FF"
                    />
                    <path
                      d="M356.2 377.5L273.6 294.9v-5.9l82.6-82.6 1.9 1.1 97.9 55.6c28 15.8 28 41.7 0 57.6l-97.9 55.6-1.9 1.2z"
                      fill="#FFCE00"
                    />
                    <path
                      d="M358.1 376.4l-84.5-84.5L22.3 543.2c9.2 9.8 24.5 11 41.7 1.2l294.1-168z"
                      fill="#FF3A44"
                    />
                    <path
                      d="M358.1 178.7L64 10.6C46.8.8 31.5 2 22.3 11.8L273.6 263.1l84.5-84.4z"
                      fill="#00F076"
                    />
                  </svg>
                  <div className="flex flex-col items-start leading-tight">
                    <span className="font-sans text-[0.62rem] uppercase tracking-[0.14em] text-white/75">
                      Get it on
                    </span>
                    <span className="font-sans text-[1rem] font-semibold text-white">
                      Google Play
                    </span>
                  </div>
                </a>
              </div>

              <p className="mt-6 text-[0.88rem] text-white/75">
                No credit card. Free forever plan for owners.
              </p>
            </div>

            {/* RIGHT — Phone mockup */}
            <div className="relative flex min-h-130 items-center justify-center lg:justify-end">
              {/* Playful decorations */}
              <svg
                aria-hidden="true"
                className="absolute top-4 left-4 h-10 w-10 rotate-[-20deg] opacity-70 animate-float-y"
                viewBox="0 0 40 40"
              >
                <g fill="#ffffff" opacity={0.45}>
                  <ellipse cx="20" cy="26" rx="8" ry="9" />
                  <ellipse cx="10" cy="16" rx="3.5" ry="4.5" />
                  <ellipse cx="30" cy="16" rx="3.5" ry="4.5" />
                  <ellipse cx="15" cy="8" rx="3" ry="4" />
                  <ellipse cx="25" cy="8" rx="3" ry="4" />
                </g>
              </svg>
              <svg
                aria-hidden="true"
                className="absolute bottom-6 right-2 h-14 w-14 rotate-18 opacity-70 animate-float-y [animation-delay:1.5s]"
                viewBox="0 0 40 40"
              >
                <g fill="#ffffff" opacity={0.4}>
                  <ellipse cx="20" cy="26" rx="8" ry="9" />
                  <ellipse cx="10" cy="16" rx="3.5" ry="4.5" />
                  <ellipse cx="30" cy="16" rx="3.5" ry="4.5" />
                  <ellipse cx="15" cy="8" rx="3" ry="4" />
                  <ellipse cx="25" cy="8" rx="3" ry="4" />
                </g>
              </svg>
              {/* Sparkle dots */}
              <span
                aria-hidden="true"
                className="absolute top-16 right-8 h-2.5 w-2.5 rounded-full bg-white/70 animate-float-y [animation-delay:0.8s]"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-20 left-8 h-2 w-2 rounded-full bg-white/50 animate-float-y [animation-delay:2.2s]"
              />

              <div className="relative rotate-[-4deg] transition-transform duration-500 hover:rotate-0">
                {/* Floating rating chip — top-right, clear of phone */}
                <div className="absolute -top-6 -right-10 z-20 hidden rotate-6 rounded-2xl bg-white p-3 pr-4 shadow-[0_18px_36px_-12px_rgba(0,0,0,0.4)] sm:block animate-float-y [animation-delay:0.4s]">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF6E0]">
                      <span className="text-[1rem] leading-none text-[#f5b800]">
                        ★
                      </span>
                    </div>
                    <div className="leading-tight">
                      <div className="font-sans text-[0.9rem] font-bold text-ink">
                        4.9 rating
                      </div>
                      <div className="font-sans text-[0.7rem] text-ink-mute">
                        12,000+ reviews
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating record chip — mid-left, above the app preview card */}
                <div className="absolute top-1/2 -left-16 z-20 hidden rotate-[-5deg] -translate-y-1/2 rounded-2xl bg-white p-3 pr-4 shadow-[0_18px_36px_-12px_rgba(0,0,0,0.4)] sm:block animate-float-y [animation-delay:1.2s]">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8F5EE]">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M20 6 9 17l-5-5"
                          stroke="#3E9773"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div className="leading-tight">
                      <div className="font-sans text-[0.85rem] font-bold text-ink">
                        Vaccine tracked
                      </div>
                      <div className="font-sans text-[0.7rem] text-ink-mute">
                        Reminder set · Aug 24
                      </div>
                    </div>
                  </div>
                </div>

                {/* Phone frame */}
                <div className="relative h-115 w-57.5 rounded-[42px] border-8 border-ink bg-ink shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)]">
                  <div className="absolute inset-0 overflow-hidden rounded-[34px]">
                    <img
                      src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=600&q=80"
                      alt="Vetmates app on a phone"
                      className="h-full w-full object-cover"
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,26,36,0)_0%,rgba(15,26,36,0.15)_50%,rgba(15,26,36,0.7)_100%)]" />

                    {/* Notch */}
                    <div className="absolute top-1.5 left-1/2 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-ink" />

                    {/* Status bar */}
                    <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 pt-2 font-sans text-[0.68rem] font-semibold text-white">
                      <span>9:41</span>
                      <span className="pl-24">100%</span>
                    </div>

                    {/* App content preview */}
                    <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/95 p-3 backdrop-blur-md">
                      <div className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-brand-dark">
                        Next appointment
                      </div>
                      <div className="mt-1 font-sans text-[0.85rem] font-bold text-ink">
                        Dr. Chen · Fri 10:30
                      </div>
                      <div className="mt-0.5 font-sans text-[0.7rem] text-ink-mute">
                        Wellness checkup
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
