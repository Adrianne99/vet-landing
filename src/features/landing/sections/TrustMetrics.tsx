const metrics = [
  { value: "12,000+", label: "Happy pet owners" },
  { value: "480", label: "Verified clinics" },
  { value: "98%", label: "Satisfaction rating" },
  { value: "24/7", label: "AI care assistant" },
];

export default function TrustMetrics() {
  return (
    <section className="relative z-6 -mt-25 pb-10">
      <div className="container-app">
        <div className="relative mx-auto grid max-w-235 grid-cols-2 gap-2 overflow-hidden rounded-lg border border-line bg-white px-5 py-5.5 shadow-[0_24px_46px_-18px_rgba(15,26,36,0.14),0_8px_18px_-10px_rgba(15,26,36,0.07)] md:grid-cols-4">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(143,214,180,0.06),transparent_60%)]" />
          {metrics.map((m, i) => (
            <div
              key={m.label}
              className={
                "relative px-3 py-1.5 text-center " +
                (i > 0
                  ? "md:before:absolute md:before:left-0 md:before:top-3 md:before:bottom-3 md:before:w-px md:before:bg-line md:before:content-['']"
                  : "")
              }
            >
              <div className="font-sans text-[clamp(1.4rem,2.4vw,1.9rem)] font-extrabold leading-none tracking-[-0.03em] text-ink">
                {m.value}
              </div>
              <div className="mt-1.5 font-sans text-[0.78rem] font-medium text-ink-mute">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
