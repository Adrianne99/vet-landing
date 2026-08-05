import { Button } from "../../../components/ui/Button";

type Service = {
  icon: React.ReactNode;
  title: string;
  body: string;
  cardBg: string;
  shadow: string;
};

const services: Service[] = [
  {
    cardBg: "#5CA97D",
    shadow: "0 10px 24px -10px rgba(92,169,125,0.55)",
    icon: (
      <path
        d="M8 3v3M16 3v3M4 9h16M5 6h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
    title: "Veterinary Booking",
    body: "Same-day and scheduled visits with fully verified clinics near you.",
  },
  {
    cardBg: "#E38B67",
    shadow: "0 10px 24px -10px rgba(227,139,103,0.55)",
    icon: (
      <path
        d="M12 3v18M3 12h18M7 7l10 10M17 7 7 17"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
    ),
    title: "Emergency Care",
    body: "24/7 urgent consultations. Get help the moment your pet needs it.",
  },
  {
    cardBg: "#D07575",
    shadow: "0 10px 24px -10px rgba(208,117,117,0.55)",
    icon: (
      <path
        d="M9 12h6M12 9v6M4 6h16v12H4z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
    title: "Vaccination Tracker",
    body: "Smart reminders so no shot, deworming, or booster ever slips.",
  },
  {
    cardBg: "#7A9E5A",
    shadow: "0 10px 24px -10px rgba(122,158,90,0.55)",
    icon: (
      <path
        d="M12 20a8 8 0 1 0-6-13.3M4 4v5h5M12 8v4l3 2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
    title: "Medical Records",
    body: "Every visit, lab result, and prescription — all in one calm timeline.",
  },
  {
    cardBg: "#D19B4A",
    shadow: "0 10px 24px -10px rgba(209,155,74,0.55)",
    icon: (
      <path
        d="M12 6a4 4 0 0 1 4 4c0 3-4 8-4 8s-4-5-4-8a4 4 0 0 1 4-4Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
    title: "Pet Mating Platform",
    body: "Ethical, verified breeder network with health-certified matches.",
  },
  {
    cardBg: "#9384C7",
    shadow: "0 10px 24px -10px rgba(147,132,199,0.55)",
    icon: (
      <path
        d="M12 2 3 7l9 5 9-5-9-5Zm0 10L3 17l9 5 9-5-9-5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
    title: "Clinic Dashboard",
    body: "Powerful tools for veterinarians and hospital admins to run better.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-muted pt-[clamp(70px,9vw,120px)] pb-[clamp(90px,11vw,150px)]"
    >
      {/* Soft ambient tint — no glass, no dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-32 -left-32 h-[380px] w-[380px] rounded-full bg-brand opacity-[0.08] blur-[120px]" />
        <div className="absolute -bottom-32 -right-32 h-[380px] w-95 rounded-full bg-accent opacity-[0.12] blur-[120px]" />
      </div>

      <div className="container-app relative z-1">
        <div className="grid gap-12 lg:grid-cols-[minmax(240px,320px)_1fr] lg:gap-14 xl:gap-16">
          {/* LEFT — Title block */}
          <div className="relative pt-2 gap-4 flex flex-col">
            <span className="eyebrow w-fit">What we offer</span>

            <h2 className="my-5 font-sans text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.06] tracking-[-0.038em] text-ink whitespace-nowrap">
              How we{" "}
              <span className="relative inline-block text-brand">
                help.
                <svg
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-1.5 h-3 w-full overflow-visible"
                  viewBox="0 0 120 12"
                >
                  <path
                    d="M2 6 C 20 1, 40 11, 60 6 S 100 1, 118 6"
                    stroke="#8FD6B4"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>
            </h2>

            <p className="mt-7 max-w-90 text-[clamp(1rem,1.15vw,1.075rem)] leading-[1.7] text-ink-mute">
              From routine checkups to lifelong records — a modern healthcare
              platform designed for pets, owners, and the clinics that care for
              them.
            </p>

            <Button href="#book" variant="secondary" className="mt-2 w-fit">
              Learn more
              <svg
                width="16"
                height="16"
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

            {/* Paw doodles */}
            <svg
              aria-hidden="true"
              className="mt-8 h-11 w-11 rotate-[-15deg] animate-float-y absolute right-0 lg:relative"
              viewBox="0 0 40 40"
            >
              <PawShape color="#D4A054" opacity={0.75} />
            </svg>
            <svg
              aria-hidden="true"
              className="ml-14 -mt-3 h-9 w-9 rotate-18 animate-float-y [animation-delay:1.5s]"
              viewBox="0 0 40 40"
            >
              <PawShape color="#D4A054" opacity={0.6} />
            </svg>
          </div>

          {/* RIGHT — 3-col colored cards, gap-4 */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <article
                key={s.title}
                className="group relative flex flex-col gap-3 overflow-hidden rounded-xl p-6 transition-[transform,box-shadow] duration-350 hover:-translate-y-1"
                style={{ backgroundColor: s.cardBg, boxShadow: s.shadow }}
              >
                {/* Playful oversized paw silhouette in the corner */}
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-6 -bottom-4 h-32 w-32 rotate-12 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110"
                  viewBox="0 0 40 40"
                >
                  <g fill="#ffffff" opacity={0.14}>
                    <ellipse cx="20" cy="26" rx="8" ry="9" />
                    <ellipse cx="10" cy="16" rx="3.5" ry="4.5" />
                    <ellipse cx="30" cy="16" rx="3.5" ry="4.5" />
                    <ellipse cx="15" cy="8" rx="3" ry="4" />
                    <ellipse cx="25" cy="8" rx="3" ry="4" />
                  </g>
                </svg>

                <div
                  aria-hidden="true"
                  className="relative inline-flex h-12 w-12 items-center justify-center rounded-lg bg-white/25 text-white ring-1 ring-white/30 transition-transform duration-350 group-hover:scale-105"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24">
                    {s.icon}
                  </svg>
                </div>

                <h3 className="relative font-sans text-[1.05rem] font-bold leading-tight text-white!">
                  {s.title}
                </h3>

                <p className="relative text-[0.88rem] leading-[1.55] text-white">
                  {s.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PawShape({
  color = "#8FD6B4",
  opacity = 0.4,
}: {
  color?: string;
  opacity?: number;
}) {
  return (
    <g fill={color} opacity={opacity}>
      <ellipse cx="20" cy="26" rx="8" ry="9" />
      <ellipse cx="10" cy="16" rx="3.5" ry="4.5" />
      <ellipse cx="30" cy="16" rx="3.5" ry="4.5" />
      <ellipse cx="15" cy="8" rx="3" ry="4" />
      <ellipse cx="25" cy="8" rx="3" ry="4" />
    </g>
  );
}
