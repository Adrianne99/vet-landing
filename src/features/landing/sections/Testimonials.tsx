const testimonials = [
  {
    quote:
      "Vetmates changed how we care for Cooper. The AI caught an ear issue early and we booked our vet in one tap. It just works.",
    name: "Sarah Whitfield",
    role: "Pet Owner · Golden Retriever",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote:
      "As a clinic owner, the dashboard is genuinely a joy to use. Bookings up 34% and admin time cut in half.",
    name: "Dr. Marcus Reyes, DVM",
    role: "Willow Creek Veterinary",
    avatar:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote:
      "Everything about Vetmates feels considered — the timeline, the reminders, the tone. I trust it with my pets, which is saying a lot.",
    name: "Amina Osei",
    role: "Pet Owner · 2 Ragdolls",
    avatar:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=200&q=80",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative bg-white py-[clamp(70px,9vw,130px)]"
    >
      <div className="container-app">
        <div className="mx-auto mb-15 max-w-180 text-center flex flex-col gap-4">
          <span className="eyebrow w-fit mx-auto">
            Loved by families & vets
          </span>
          <h2 className="mt-4 font-sans text-[clamp(1.9rem,3.4vw,3.5rem)] font-bold leading-[1.1] tracking-[-0.028em] text-ink">
            Compassion, in every corner of the product.
          </h2>
          <p className="mt-4.5 text-[1.075rem] leading-[1.6] text-ink-mute">
            Real stories from pet parents and clinics who chose calm, careful
            care.
          </p>
        </div>

        <div className="mx-auto grid max-w-155 grid-cols-1 gap-5.5 lg:max-w-none lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure
              key={t.name}
              className={
                "relative flex flex-col gap-4.5 rounded-lg border border-line p-7.5 shadow-sm transition-[transform,box-shadow,border-color] duration-350 hover:-translate-y-1 hover:border-brand/25 hover:shadow-lg " +
                (i === 1
                  ? "bg-[linear-gradient(180deg,#f4fbf8,#ffffff)]"
                  : "bg-white")
              }
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="opacity-85"
              >
                <path
                  d="M9 7H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2H4v2h1a4 4 0 0 0 4-4V7Zm12 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2h-1v2h1a4 4 0 0 0 4-4V7Z"
                  fill="#1FAF8B"
                />
              </svg>
              <blockquote className="font-sans text-[1.05rem] font-medium leading-[1.55] tracking-[-0.005em] text-ink">
                {t.quote}
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt=""
                  className="h-11 w-11 rounded-full object-cover"
                />
                <div>
                  <strong className="block font-sans text-[0.93rem] font-semibold text-ink">
                    {t.name}
                  </strong>
                  <small className="text-[0.82rem] text-ink-mute">
                    {t.role}
                  </small>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
