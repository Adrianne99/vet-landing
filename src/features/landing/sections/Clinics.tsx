import { Button } from "../../../components/ui/Button";
import firstClinic from "../../../assets/images/firstclinic.jpg";
import secondClinic from "../../../assets/images/secondclinic.jpg";
import thirdClinic from "../../../assets/images/thirdclinic.jpg";

const clinics = [
  {
    name: "Arevalo's Animal Clinic",
    location: "Manila, Philippines",
    rating: 4.9,
    reviews: 1240,
    services: ["24/7 ER", "Grooming", "Pet Shop"],
    image: firstClinic,
  },
  {
    name: "Carveldon Veterinary Center",
    location: "Pasay City, Philippines",
    rating: 4.8,
    reviews: 862,
    services: ["Wellness", "Grooming Salon", "Supplies"],
    image: secondClinic,
  },
  {
    name: "Fischer Veterinary Clinic",
    location: "Austin, TX",
    rating: 4.9,
    reviews: 2103,
    services: ["Surgery", "Dental", "Wellness"],
    image: thirdClinic,
  },
];

export default function Clinics() {
  return (
    <section id="clinics" className="relative py-[clamp(70px,9vw,130px)]">
      <div className="container-app">
        <div className="mx-auto mb-15 max-w-180 flex flex-col items-center gap-4 text-center">
          <span className="eyebrow">Verified network</span>
          <h2 className="mt-4 font-sans text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.028em] text-ink">
            Featured clinics your pet can trust.
          </h2>
          <p className="mt-4.5 text-[1.075rem] leading-[1.6] text-ink-mute">
            Every clinic is licensed, credential-checked, and continuously rated
            by real pet owners. No mystery — just great care.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6.5 sm:grid-cols-2 lg:grid-cols-3">
          {clinics.map((c) => (
            <article
              key={c.name}
              className="group flex flex-col overflow-hidden rounded-lg border border-line bg-white shadow-sm transition-[transform,box-shadow,border-color] duration-350 hover:-translate-y-1 hover:border-brand/25 hover:shadow-lg"
            >
              <div className="relative aspect-4/3 overflow-hidden">
                <img
                  src={c.image}
                  alt={`${c.name} interior`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-600 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-brand py-1.5 pl-2 pr-2.75 font-sans text-[0.75rem] font-semibold tracking-[0.02em] text-white shadow-[0_6px_14px_-4px_rgba(92,182,143,0.5)]">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M20 6 9 17l-5-5"
                      stroke="#fff"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Verified
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-2.5 p-5.5 pb-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-sans text-[1.1rem] font-bold leading-tight text-ink">
                    {c.name}
                  </h3>
                  <div className="inline-flex items-center gap-1 font-sans text-[0.9rem] font-semibold text-ink">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="#f5b800"
                      aria-hidden="true"
                    >
                      <path d="m12 2 2.9 6.9 7.1.6-5.4 4.7 1.6 7L12 17.8 5.8 21.2l1.6-7L2 9.5l7.1-.6L12 2Z" />
                    </svg>
                    <span>{c.rating}</span>
                    <small className="font-medium text-ink-mute">
                      ({c.reviews.toLocaleString()})
                    </small>
                  </div>
                </div>

                <p className="inline-flex items-center gap-1.5 text-[0.9rem] text-ink-mute">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <circle
                      cx="12"
                      cy="10"
                      r="2.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                  </svg>
                  {c.location}
                </p>

                <ul className="mb-3.5 mt-1.5 flex flex-wrap gap-1.5">
                  {c.services.map((s) => (
                    <li
                      key={s}
                      className="rounded-full bg-brand-light px-2.75 py-1.25 font-sans text-[0.78rem] font-semibold text-brand-dark"
                    >
                      {s}
                    </li>
                  ))}
                </ul>

                <Button
                  href="#book"
                  variant="secondary"
                  size="sm"
                  className="mt-auto self-start"
                >
                  View clinic
                </Button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#all-clinics"
            className="inline-flex items-center gap-2 font-sans font-semibold text-ink transition-colors hover:text-brand-dark"
          >
            Explore all 480 verified clinics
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
          </a>
        </div>
      </div>
    </section>
  );
}
