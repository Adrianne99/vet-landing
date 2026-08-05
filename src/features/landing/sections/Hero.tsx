import heroBg from "../../../assets/logos/bg.jpg";
import { Button } from "../../../components/ui/Button";

export default function Hero() {
  return (
    <section
      id="top"
      aria-label="Hero"
      className="relative flex flex-col justify-center overflow-hidden bg-white bg-cover bg-center bg-no-repeat pt-28 pb-28 sm:pt-32 lg:h-[95vh] lg:min-h-180 lg:pt-[clamp(120px,14vw,170px)] lg:pb-[clamp(80px,10vw,140px)]"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Warm cream wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(180deg,rgba(255,246,231,0.92)_0%,rgba(253,242,224,0.86)_45%,rgba(255,240,220,0.9)_75%,rgba(234,247,240,0.85)_100%)]"
      />

      {/* Mint-tinted bottom glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[220px] bg-[radial-gradient(ellipse_60%_120%_at_30%_100%,rgba(143,214,180,0.28)_0%,rgba(184,232,208,0.15)_30%,rgba(184,232,208,0)_60%),radial-gradient(ellipse_55%_110%_at_78%_100%,rgba(143,214,180,0.22)_0%,rgba(184,232,208,0.1)_35%,rgba(184,232,208,0)_60%)]"
      />

      {/* Decorative background layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-40 -right-35 h-[520px] w-[520px] rounded-full bg-brand opacity-30 blur-[90px]" />
        <div className="absolute -bottom-45 -left-30 h-[420px] w-[420px] rounded-full bg-accent opacity-35 blur-[90px]" />
        <div className="absolute top-[45%] left-[45%] h-[300px] w-[300px] rounded-full bg-brand-light opacity-70 blur-[60px]" />

        <svg
          className="absolute top-[18%] left-[6%] h-11 w-11 -rotate-[18deg] opacity-60 animate-float-y"
          viewBox="0 0 40 40"
        >
          <PawShape />
        </svg>
        <svg
          className="absolute top-[65%] left-[3%] h-11 w-11 rotate-[24deg] opacity-60 animate-float-y [animation-delay:1.5s]"
          viewBox="0 0 40 40"
        >
          <PawShape />
        </svg>
        <svg
          className="absolute top-[12%] right-[42%] h-11 w-11 rotate-[12deg] opacity-60 animate-float-y [animation-delay:3s]"
          viewBox="0 0 40 40"
        >
          <PawShape />
        </svg>
        <svg
          className="absolute bottom-[22%] right-[6%] h-20 w-20 rotate-[20deg] animate-float-y"
          viewBox="0 0 60 60"
        >
          <path
            d="M30 6c-14 6-22 18-22 30 12 0 24-8 30-22 4-8 4-14-8-8Z"
            fill="#8FD6B4"
            opacity="0.28"
          />
        </svg>
        <svg
          className="absolute top-[8%] right-[8%] h-20 w-20 -rotate-[30deg] animate-float-y [animation-delay:2s]"
          viewBox="0 0 60 60"
        >
          <path
            d="M30 6c-14 6-22 18-22 30 12 0 24-8 30-22 4-8 4-14-8-8Z"
            fill="#8FD6B4"
            opacity="0.22"
          />
        </svg>
      </div>

      {/* Layered cloud transition — 4 progressive puff layers cream → mint → pale → services grey */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px z-2 h-[clamp(160px,18vw,240px)] w-full [filter:drop-shadow(0_-6px_12px_rgba(143,214,180,0.18))]"
      >
        <svg
          className="block h-full w-full"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="cloudCream" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5E6C8" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#EAF7F0" stopOpacity="0.7" />
            </linearGradient>
            <linearGradient id="cloudMint" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B8E8D0" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#EAF7F0" stopOpacity="0.85" />
            </linearGradient>
          </defs>

          {/* Layer 1 — warm cream (highest, softest) */}
          <path
            d="M0,50 C 90,10 180,90 300,50 C 420,10 520,90 660,50 C 800,10 900,90 1020,50 C 1140,20 1260,90 1440,60 L 1440,200 L 0,200 Z"
            fill="url(#cloudCream)"
          />
          {/* Layer 2 — mint tint */}
          <path
            d="M0,90 C 90,30 180,130 300,80 C 420,30 520,130 660,80 C 800,30 900,130 1020,80 C 1140,40 1260,110 1440,80 L 1440,200 L 0,200 Z"
            fill="url(#cloudMint)"
          />
          {/* Layer 3 — pale mint-grey blend */}
          <path
            d="M0,120 C 80,70 180,150 280,110 C 380,70 480,150 580,110 C 680,70 780,150 880,110 C 980,70 1080,150 1200,110 C 1300,80 1400,140 1440,110 L 1440,200 L 0,200 Z"
            fill="#dfece7"
            fillOpacity="0.9"
          />
          {/* Layer 4 — solid services grey (front, tightest) */}
          <path
            d="M0,145 C 80,95 160,170 260,125 C 360,80 440,160 560,125 C 680,90 760,170 880,125 C 1000,80 1080,160 1200,125 C 1300,95 1380,150 1440,125 L 1440,200 L 0,200 Z"
            fill="#f7f8fa"
          />
        </svg>
      </div>

      {/* Grid — both columns vertically centered; content on the left stays left-aligned */}
      <div className="container-app relative z-1 grid grid-cols-1 items-center gap-[clamp(30px,4vw,60px)] lg:grid-cols-[1.15fr_1fr]">
        {/* LEFT — Copy */}
        <div className="animate-rise flex flex-col gap-7">
          <span className="inline-flex w-fit items-center gap-2.5 rounded-full border border-line bg-white px-4 py-2 font-sans text-[0.82rem] font-semibold text-ink shadow-sm">
            <span className="h-2 w-2 rounded-full bg-brand shadow-[0_0_0_4px_rgba(143,214,180,0.25)]" />
            Made with love for pet parents
          </span>

          <h1 className="font-sans text-[clamp(2rem,7vw,4.5rem)] font-extrabold leading-[1.06] tracking-[-0.038em] text-ink">
            <span className="block sm:whitespace-nowrap">The Smarter Way</span>
            <span className="block sm:whitespace-nowrap">
              for{" "}
              <span className="relative inline-block text-brand">
                Your Pets.
                <svg
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-1.5 h-3.5 w-full overflow-visible"
                  viewBox="0 0 280 14"
                >
                  <path
                    d="M4 9 C 70 2, 150 2, 276 8"
                    stroke="#8FD6B4"
                    strokeWidth="6"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>
            </span>
          </h1>

          <p className="max-w-130 text-[clamp(1rem,1.2vw,1.1rem)] leading-[1.7] text-ink-mute">
            VetMates helps fur parents connect with trusted veterinarians, book
            appointments instantly, organize pet records, and receive health
            reminders — all in one beautiful mobile experience.
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-5 max-sm:flex-col max-sm:items-stretch">
            <Button
              href="#book"
              className="h-14 px-7.5 text-base max-sm:w-full max-sm:justify-center"
            >
              Get Started Free
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Button>

            <div className="inline-flex items-center gap-3.5 max-sm:justify-center max-sm:flex-wrap">
              <div aria-hidden="true" className="inline-flex">
                {[
                  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80",
                  "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=120&q=80",
                  "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&q=80",
                  "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=120&q=80",
                ].map((src, i) => (
                  <img
                    key={src}
                    src={src}
                    alt=""
                    className={
                      "h-10 w-10 rounded-full border-2.5 border-white object-cover shadow-sm " +
                      (i > 0 ? "-ml-3" : "")
                    }
                  />
                ))}
              </div>
              <div>
                <div
                  aria-label="5 out of 5 stars"
                  className="mb-0.5 tracking-[2px] leading-none text-[0.9rem] text-[#f5b800]"
                >
                  ★★★★★
                </div>
                <div className="font-sans text-[0.9rem] font-medium text-ink-mute">
                  Trusted by{" "}
                  <strong className="font-bold text-ink">12,000+</strong> Fur
                  Parents
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — Real cats + dogs, facing camera */}
        <div className="animate-rise">
          <div className="relative mx-auto aspect-4/5 max-w-[520px]">
            {/* Soft mint halo */}
            <div
              aria-hidden="true"
              className="absolute inset-x-[10%] inset-y-[12%] z-0 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(143,214,180,0.5)_0%,rgba(184,232,208,0.28)_45%,rgba(234,247,240,0)_72%)] blur-[36px]"
            />

            {/* Main photo — dog + cat together, camera-facing */}
            <figure className="absolute inset-[6%_10%_20%_6%] z-2 overflow-hidden rounded-[32px] rotate-[-2deg] shadow-[0_36px_70px_-20px_rgba(15,26,36,0.28),0_16px_28px_-12px_rgba(62,151,115,0.22)] ring-4 ring-white">
              <img
                src="https://images.unsplash.com/photo-1444212477490-ca407925329e?auto=format&fit=crop&w=1200&q=80"
                alt="A happy dog and cat looking at the camera together"
                loading="eager"
                className="h-full w-full object-cover"
              />
            </figure>

            {/* Secondary photo — cat close-up, offset bottom-right */}
            <figure className="absolute right-0 bottom-0 z-3 h-[45%] w-[52%] overflow-hidden rounded-[26px] rotate-[4deg] shadow-[0_28px_50px_-18px_rgba(15,26,36,0.28),0_10px_18px_-8px_rgba(62,151,115,0.2)] ring-4 ring-white">
              <img
                src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80"
                alt="A curious cat facing the camera"
                loading="eager"
                className="h-full w-full object-cover"
              />
            </figure>

            {/* Small polaroid photo — puppy face, offset top-left */}
            <figure className="absolute left-0 top-0 z-3 h-[32%] w-[38%] overflow-hidden rounded-[20px] -rotate-[6deg] shadow-[0_20px_40px_-16px_rgba(15,26,36,0.25)] ring-4 ring-white">
              <img
                src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80"
                alt="A puppy facing the camera"
                loading="eager"
                className="h-full w-full object-cover"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

function PawShape() {
  return (
    <g fill="#8FD6B4" opacity="0.4">
      <ellipse cx="20" cy="26" rx="8" ry="9" />
      <ellipse cx="10" cy="16" rx="3.5" ry="4.5" />
      <ellipse cx="30" cy="16" rx="3.5" ry="4.5" />
      <ellipse cx="15" cy="8" rx="3" ry="4" />
      <ellipse cx="25" cy="8" rx="3" ry="4" />
    </g>
  );
}
