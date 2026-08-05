import { useEffect, useState } from "react";
import { Button } from "../../../components/ui/Button";
import { ContactModal } from "../../../components/ui/ContactModal";
import Logo from "../../../assets/logos/official-logo.png";

const links = [
  { href: "#top", label: "Home" },
  { href: "#services", label: "Features" },
  { href: "#records", label: "How It Works" },
  { href: "#clinics", label: "Veterinarians" },
  { href: "#testimonials", label: "Testimonials" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-100 transition-[background,box-shadow,backdrop-filter,padding] duration-400 ease-out",
          scrolled
            ? "py-2.5 bg-white/75 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_1px_0_0_rgba(15,26,36,0.05),0_10px_40px_-16px_rgba(15,26,36,0.08)]"
            : "py-4",
        ].join(" ")}
      >
        <div className="container-app flex items-center gap-8">
          {/* Brand */}
          <a
            href="#top"
            aria-label="Vetmate home"
            className="group inline-flex items-center gap-2.5 text-ink"
          >
            <img src={Logo} alt="Vetmates Logo" className="w-16" />
            <span className="font-sans text-[1.35rem] font-extrabold tracking-tight">
              Vetmates
            </span>
          </a>

          {/* Desktop nav — pill container (transparent when scrolled) */}
          <nav
            aria-label="Primary"
            className={[
              "mx-auto hidden items-center gap-1 rounded-full px-1.5 py-1.5 transition-[background,border-color,box-shadow] duration-300 lg:inline-flex",
              scrolled
                ? "border border-transparent bg-transparent shadow-none"
                : "border border-line/60 bg-white/60 shadow-[0_1px_0_0_rgba(255,255,255,0.5)_inset,0_2px_10px_-4px_rgba(15,26,36,0.05)] backdrop-blur-md",
            ].join(" ")}
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative inline-flex items-center rounded-full px-3.5 py-1.5 font-sans text-[0.88rem] font-medium text-ink-soft transition-colors duration-200 hover:bg-white hover:text-ink hover:shadow-sm"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="ml-auto hidden items-center gap-2 lg:flex">
            <Button size="sm" onClick={() => setContactOpen(true)}>
              Contact us
            </Button>
          </div>

          {/* Mobile hamburger */}
          <div className="ml-auto flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-line/60 bg-white/70 text-ink shadow-sm backdrop-blur-sm transition-colors hover:bg-white"
            >
              <span className="relative h-4 w-5">
                <span
                  className={[
                    "absolute left-0 top-0 h-0.5 w-5 rounded-sm bg-ink transition-transform duration-300",
                    open ? "translate-y-1.5 rotate-45" : "",
                  ].join(" ")}
                />
                <span
                  className={[
                    "absolute left-0 top-1.5 h-0.5 w-5 rounded-sm bg-ink transition-opacity duration-300",
                    open ? "opacity-0" : "opacity-100",
                  ].join(" ")}
                />
                <span
                  className={[
                    "absolute left-0 top-3 h-0.5 w-5 rounded-sm bg-ink transition-transform duration-300",
                    open ? "-translate-y-1.5 -rotate-45" : "",
                  ].join(" ")}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay + panel */}
      <div
        aria-hidden={!open}
        onClick={() => setOpen(false)}
        className={[
          "fixed inset-0 z-90 bg-ink/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
      />
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={[
          "fixed inset-x-4 top-20 z-95 origin-top overflow-hidden rounded-3xl border border-line/70 bg-white/95 shadow-[0_30px_60px_-20px_rgba(15,26,36,0.25)] backdrop-blur-xl transition-[opacity,transform] duration-300 lg:hidden",
          open
            ? "opacity-100 translate-y-0 scale-100"
            : "pointer-events-none -translate-y-2 scale-95 opacity-0",
        ].join(" ")}
      >
        <div className="flex flex-col p-3">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="group relative flex items-center justify-between rounded-2xl px-4 py-3.5 font-sans text-[1rem] font-medium text-ink transition-colors hover:bg-brand-light"
              style={{ transitionDelay: open ? `${i * 30}ms` : "0ms" }}
            >
              {l.label}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-ink-mute transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:text-brand-dark"
              >
                <path
                  d="M9 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          ))}
          <div className="mt-2 border-t border-line/60 px-2 pt-3">
            <Button
              className="w-full"
              onClick={() => {
                setOpen(false);
                setContactOpen(true);
              }}
            >
              Contact us
            </Button>
          </div>
        </div>
      </nav>

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </>
  );
}
