import { Button } from "../../../components/ui/Button";

type TimelineType = "vaccine" | "checkup" | "lab" | "dental";

const dotStyles: Record<TimelineType, string> = {
  vaccine: "bg-brand-light shadow-[0_0_0_2px_#1faf8b]",
  checkup: "bg-brand-light shadow-[0_0_0_2px_#52d6b6]",
  lab: "bg-[#dbeafe] shadow-[0_0_0_2px_#3b82f6]",
  dental: "bg-[#fef3c7] shadow-[0_0_0_2px_#f59e0b]",
};

const timeline: {
  type: TimelineType;
  title: string;
  sub: string;
  date: string;
}[] = [
  {
    type: "vaccine",
    title: "Rabies Booster",
    sub: "Dr. Amelia Chen · Meridian Animal Hospital",
    date: "Mar 12",
  },
  {
    type: "checkup",
    title: "Annual Wellness Exam",
    sub: "Weight 4.2 kg · All normal",
    date: "Feb 04",
  },
  {
    type: "lab",
    title: "Blood Panel — Full",
    sub: "Results within normal range",
    date: "Jan 22",
  },
  {
    type: "dental",
    title: "Dental Cleaning",
    sub: "Under sedation · uneventful",
    date: "Nov 18",
  },
];

export default function Records() {
  return (
    <section
      id="records"
      className="relative overflow-hidden bg-[linear-gradient(160deg,#EAF7F0_0%,#F4FBF7_45%,#FFF6E7_100%)] py-[clamp(110px,13vw,180px)]"
    >
      {/* Top curvy edge */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-px z-1 block h-[clamp(50px,7vw,110px)] w-full"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
      >
        <path
          d="M0,0 L1440,0 L1440,55 C 1240,90 980,15 720,55 C 460,95 200,10 0,55 Z"
          fill="#f7f8fa"
        />
      </svg>

      {/* Bottom curvy edge */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px z-1 block h-[clamp(50px,7vw,110px)] w-full"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
      >
        <path
          d="M0,0 L0,55 C 200,10 460,95 720,55 C 980,15 1240,90 1440,55 L 1440,100 L 0,100 Z"
          fill="#ffffff"
        />
      </svg>

      {/* Playful ambient decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Floating paws */}
        <svg
          className="absolute top-[12%] left-[6%] h-10 w-10 rotate-[-16deg] opacity-40 animate-float-y"
          viewBox="0 0 40 40"
        >
          <PawShape />
        </svg>
        <svg
          className="absolute top-[70%] left-[8%] h-9 w-9 rotate-[20deg] opacity-35 animate-float-y [animation-delay:1.5s]"
          viewBox="0 0 40 40"
        >
          <PawShape />
        </svg>
        <svg
          className="absolute top-[20%] right-[8%] h-11 w-11 rotate-[12deg] opacity-35 animate-float-y [animation-delay:2.5s]"
          viewBox="0 0 40 40"
        >
          <PawShape />
        </svg>

        {/* Leaves */}
        <svg
          className="absolute top-[35%] right-[12%] h-16 w-16 rotate-[24deg] animate-float-y [animation-delay:1s]"
          viewBox="0 0 60 60"
        >
          <path
            d="M30 6c-14 6-22 18-22 30 12 0 24-8 30-22 4-8 4-14-8-8Z"
            fill="#8FD6B4"
            opacity="0.24"
          />
        </svg>
        <svg
          className="absolute bottom-[18%] left-[38%] h-14 w-14 rotate-[-30deg] animate-float-y [animation-delay:2s]"
          viewBox="0 0 60 60"
        >
          <path
            d="M30 6c-14 6-22 18-22 30 12 0 24-8 30-22 4-8 4-14-8-8Z"
            fill="#8FD6B4"
            opacity="0.22"
          />
        </svg>
      </div>

      <div className="container-app relative z-2 grid items-center gap-[clamp(30px,6vw,80px)] lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col gap-4">
          <span className="eyebrow w-fit">Medical records</span>
          <h2 className="mt-4.5 mb-4.5 font-sans text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.028em] text-ink">
            One calm timeline. Every visit, remembered.
          </h2>
          <p className="mb-7.5 text-[1.05rem] leading-[1.65] text-ink-mute">
            Vaccinations, prescriptions, weight trends, and lab results — all
            organized in a beautifully clear timeline you can share with any
            clinic in one tap.
          </p>

          <div className="mb-8 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            {[
              { title: "Fully portable", sub: "Share with any vet, anywhere" },
              { title: "Bank-grade security", sub: "End-to-end encrypted" },
              { title: "Owner-controlled", sub: "You decide who sees what" },
            ].map((s) => (
              <div
                key={s.title}
                className="rounded-md border border-line bg-white p-4"
              >
                <strong className="mb-1 block font-sans text-[0.95rem] font-semibold text-ink">
                  {s.title}
                </strong>
                <span className="text-[0.83rem] text-ink-mute">{s.sub}</span>
              </div>
            ))}
          </div>

          <Button href="#records" className="w-fit">
            Explore records
          </Button>
        </div>

        <div className="rounded-lg border border-line bg-white p-6.5 shadow-sm">
          <div className="grid grid-cols-[52px_1fr_auto] items-center gap-3.5 border-b border-line pb-5">
            <img
              src="https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=200&q=80"
              alt="Cat pet avatar"
              className="h-13 w-13 rounded-full object-cover"
            />
            <div>
              <strong className="block font-sans text-base font-bold text-ink">
                Whiskers
              </strong>
              <small className="text-[0.85rem] text-ink-mute">
                Ragdoll · 4 years · 4.2 kg
              </small>
            </div>
            <span className="rounded-full bg-[rgba(34,197,94,0.12)] px-3 py-1.25 font-sans text-[0.78rem] font-semibold text-[#15803d]">
              Healthy
            </span>
          </div>

          <ul className="relative flex flex-col gap-4.5 pt-5 before:absolute before:left-2 before:top-7.5 before:bottom-2.5 before:w-0.5 before:bg-line before:content-['']">
            {timeline.map((t) => (
              <li
                key={t.title}
                className="relative grid grid-cols-[22px_1fr_auto] items-center gap-3.5"
              >
                <span
                  className={
                    "relative z-1 h-4.5 w-4.5 rounded-full border-3 border-white " +
                    dotStyles[t.type]
                  }
                />
                <div>
                  <strong className="block font-sans text-[0.95rem] font-semibold text-ink">
                    {t.title}
                  </strong>
                  <small className="text-[0.82rem] text-ink-mute">
                    {t.sub}
                  </small>
                </div>
                <time className="font-sans text-[0.82rem] font-medium text-ink-mute">
                  {t.date}
                </time>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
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
