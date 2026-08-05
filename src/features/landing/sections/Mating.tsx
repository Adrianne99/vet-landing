import { useState } from "react";
import { Button } from "../../../components/ui/Button";

const pets = [
  {
    name: "Luna",
    breed: "Golden Retriever",
    age: "2 yrs",
    location: "Brooklyn, NY",
    distance: "1.2 mi",
    image:
      "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=700&q=80",
    verified: true,
  },
  {
    name: "Milo",
    breed: "Ragdoll Cat",
    age: "3 yrs",
    location: "Portland, OR",
    distance: "3.4 mi",
    image:
      "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=700&q=80",
    verified: true,
  },
  {
    name: "Ollie",
    breed: "French Bulldog",
    age: "4 yrs",
    location: "Miami, FL",
    distance: "2.0 mi",
    image:
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=700&q=80",
    verified: true,
  },
];

const scatteredPositions = [
  "top-2 left-2 -rotate-3 z-2",
  "bottom-2 right-2 rotate-3 z-3",
];

type Pet = (typeof pets)[number];

function PetCard({ pet, active = true }: { pet: Pet; active?: boolean }) {
  return (
    <article
      aria-hidden={!active}
      className="group/card relative flex h-full flex-col overflow-hidden rounded-3xl border border-line/70 bg-white shadow-[0_10px_28px_-14px_rgba(15,26,36,0.18)]"
    >
      <div className="relative aspect-4/5 overflow-hidden">
        <img
          src={pet.image}
          alt={pet.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover "
        />

        {pet.verified && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 font-sans text-[0.72rem] font-semibold text-brand-dark shadow-sm">
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M20 6 9 17l-5-5"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Verified
          </span>
        )}

        <button
          type="button"
          aria-label={`Save ${pet.name}`}
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink-soft shadow-sm transition-colors duration-200 hover:text-[#e0576b]"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 21s-7-4.35-7-10a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 5.65-7 10-7 10Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <span className="absolute bottom-4 left-4 inline-flex items-center gap-1 rounded-full bg-ink/85 px-3 py-1.5 font-sans text-[0.72rem] font-medium text-white">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 21s-7-4.35-7-10a7 7 0 1 1 14 0c0 5.65-7 10-7 10Z"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle
              cx="12"
              cy="11"
              r="2.5"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
          {pet.distance}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-1 p-5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-sans text-[1.15rem] font-bold leading-tight text-ink">
            {pet.name}
          </h3>
          <span className="font-sans text-[0.85rem] font-medium text-ink-mute">
            {pet.age}
          </span>
        </div>
        <p className="text-[0.95rem] text-ink-soft">{pet.breed}</p>
        <p className="text-[0.82rem] text-ink-mute">{pet.location}</p>
      </div>
    </article>
  );
}

export default function Mating() {
  const [index, setIndex] = useState(0);
  const total = pets.length;
  const goTo = (i: number) => setIndex(((i % total) + total) % total);
  const prev = () => goTo(index - 1);
  const next = () => goTo(index + 1);

  return (
    <section id="mating" className="relative py-[clamp(70px,9vw,130px)]">
      <div className="container-app flex flex-col gap-[clamp(30px,6vw,80px)] lg:grid lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
        {/* Mobile-only eyebrow (sits above the carousel on mobile) */}
        <span className="eyebrow w-fit lg:hidden">Pet mating marketplace</span>

        {/* MOBILE / TABLET — carousel */}
        <div className="relative mx-auto w-full max-w-md lg:hidden">
          <div
            className="overflow-hidden rounded-3xl"
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured pets"
          >
            <div
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {pets.map((p, i) => (
                <div key={p.name} className="w-full shrink-0">
                  <PetCard pet={p} active={i === index} />
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={prev}
            aria-label="Previous pet"
            className="absolute -left-2 top-[38%] z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line/70 bg-white/95 text-ink shadow-[0_10px_24px_-10px_rgba(15,26,36,0.25)] backdrop-blur-sm transition-[transform,color,background] duration-200 hover:-translate-x-0.5 hover:-translate-y-1/2 hover:text-brand-dark sm:-left-5"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M15 6l-6 6 6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next pet"
            className="absolute -right-2 top-[38%] z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line/70 bg-white/95 text-ink shadow-[0_10px_24px_-10px_rgba(15,26,36,0.25)] backdrop-blur-sm transition-[transform,color,background] duration-200 hover:translate-x-0.5 hover:-translate-y-1/2 hover:text-brand-dark sm:-right-5"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="mt-5 flex items-center justify-center gap-2">
            {pets.map((p, i) => (
              <button
                key={p.name}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to ${p.name}`}
                aria-current={i === index}
                className={
                  "h-2 rounded-full transition-[width,background-color] duration-300 " +
                  (i === index
                    ? "w-7 bg-brand-dark"
                    : "w-2 bg-line-strong hover:bg-ink-mute")
                }
              />
            ))}
          </div>
        </div>

        {/* DESKTOP — scattered stack (2 cards + playful accents) */}
        <div className="relative hidden h-140 lg:order-2 lg:block">
          {/* Soft brand halo behind cards — plain radial gradient, no blur filter */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 inset-y-16 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(143,214,180,0.32)_0%,rgba(184,232,208,0.14)_50%,transparent_75%)]"
          />

          {/* Cards */}
          {pets.slice(0, 2).map((p, i) => (
            <div
              key={p.name}
              className={
                "group absolute w-[64%] transition-transform duration-300 ease-out hover:z-20 hover:rotate-0 hover:-translate-y-1 " +
                scatteredPositions[i]
              }
            >
              <PetCard pet={p} />
              {i === 0 && (
                <span className="absolute -top-3 -left-3 z-10 inline-flex rotate-[-8deg] items-center gap-1 rounded-full bg-[#FFD87A] px-3 py-1 font-sans text-[0.72rem] font-bold text-ink shadow-md">
                  ✨ New
                </span>
              )}
              {i === 1 && (
                <span className="absolute -top-3 -right-3 z-10 inline-flex rotate-[6deg] items-center gap-1 rounded-full bg-[#FF9AA2] px-3 py-1 font-sans text-[0.72rem] font-bold text-white shadow-md">
                  ♥ Popular
                </span>
              )}
            </div>
          ))}

          {/* Static playful accents */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute top-[46%] left-[46%] z-4 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rotate-12"
            viewBox="0 0 40 40"
          >
            <g fill="#3E9773" opacity={0.55}>
              <ellipse cx="20" cy="26" rx="8" ry="9" />
              <ellipse cx="10" cy="16" rx="3.5" ry="4.5" />
              <ellipse cx="30" cy="16" rx="3.5" ry="4.5" />
              <ellipse cx="15" cy="8" rx="3" ry="4" />
              <ellipse cx="25" cy="8" rx="3" ry="4" />
            </g>
          </svg>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[8%] right-[6%] inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[1.1rem] shadow-md"
          >
            🐾
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[12%] left-[10%] inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[0.95rem] shadow-md"
          >
            💕
          </span>
        </div>

        {/* Text block — under images on mobile, under eyebrow on desktop */}
        <div className="flex flex-col gap-4 lg:order-1">
          {/* Desktop-only eyebrow */}
          <span className="eyebrow hidden w-fit lg:inline-flex">
            Pet mating marketplace
          </span>

          <h2 className="font-sans text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.028em] text-ink">
            Meet ethical, health-certified matches for your pet.
          </h2>
          <p className="text-[1.05rem] leading-[1.65] text-ink-mute">
            Every listing is reviewed for temperament, breed authenticity, and
            up-to-date veterinary records. Because good families start with good
            matches.
          </p>

          <ul className="mt-2 mb-2 flex flex-col gap-3">
            {[
              "Genetic screening on every listing",
              "Verified breeders and pet parents",
              "Direct clinic collaboration",
            ].map((line) => (
              <li
                key={line}
                className="inline-flex items-center gap-3 text-[0.98rem] text-ink-soft"
              >
                <BoneIcon />
                {line}
              </li>
            ))}
          </ul>

          <div className="mt-2 flex flex-wrap gap-3.5">
            <Button href="#mating">Find a Mate</Button>
            <a
              href="#list"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full px-6.5 font-sans text-[0.98rem] font-semibold tracking-tight whitespace-nowrap text-ink transition-colors hover:text-brand-dark"
            >
              List your pet →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function BoneIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0 -rotate-45 text-brand"
      fill="currentColor"
    >
      <rect x="4" y="10" width="16" height="4" rx="2" />
      <circle cx="5" cy="9" r="3" />
      <circle cx="5" cy="15" r="3" />
      <circle cx="19" cy="9" r="3" />
      <circle cx="19" cy="15" r="3" />
    </svg>
  );
}
