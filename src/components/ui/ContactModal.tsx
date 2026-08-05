import { useEffect, useState, type FormEvent } from "react";
import { Button } from "./Button";
import Logo from "../../assets/logos/official-logo.png";

type ContactModalProps = {
  open: boolean;
  onClose: () => void;
};

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open, onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => setSent(false), 300);
      return () => clearTimeout(t);
    }
  }, [open]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={[
          "fixed inset-0 z-[110] bg-ink/50 backdrop-blur-sm transition-opacity duration-300",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
      />

      {/* Dialog wrapper */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        aria-hidden={!open}
        className={[
          "fixed left-1/2 top-1/2 z-[120] w-[min(92vw,480px)] -translate-x-1/2 -translate-y-1/2 transition-[opacity,transform] duration-300 ease-out",
          open
            ? "opacity-100 scale-100"
            : "pointer-events-none scale-95 opacity-0",
        ].join(" ")}
      >
        {/* Decorative blobs behind the card */}
        <svg
          aria-hidden="true"
          viewBox="0 0 200 200"
          className="pointer-events-none absolute -top-16 -left-14 h-44 w-44"
        >
          <path
            d="M46.4,-58C58.4,-49.2,64.7,-32.4,68.1,-15.1C71.5,2.3,72.1,20.2,63.5,32.4C54.9,44.5,37.1,50.9,20.7,54.9C4.3,58.9,-10.7,60.5,-25.5,57.1C-40.4,53.7,-55,45.3,-63.1,32.3C-71.2,19.4,-72.7,1.9,-68.9,-13.7C-65.1,-29.3,-56,-42.9,-43.5,-52C-31,-61,-15.5,-65.6,1.4,-67.3C18.2,-69,36.5,-67.9,46.4,-58Z"
            transform="translate(100 100)"
            fill="#8FD6B4"
            opacity="0.55"
          />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 200 200"
          className="pointer-events-none absolute -bottom-14 -right-12 h-40 w-40"
        >
          <path
            d="M39.7,-56.6C50.6,-49,58.6,-36.5,63.2,-22.4C67.8,-8.3,69.1,7.5,64.4,20.9C59.7,34.4,49,45.5,36.1,53.2C23.2,61,8.1,65.4,-8.4,66.4C-24.9,67.4,-42.9,64.9,-52.6,54.7C-62.3,44.5,-63.6,26.5,-64.6,9.5C-65.6,-7.5,-66.4,-23.6,-59.1,-34.6C-51.7,-45.6,-36.3,-51.6,-22.1,-58C-8,-64.5,4.9,-71.4,17,-70C29.1,-68.5,40.5,-58.7,39.7,-56.6Z"
            transform="translate(100 100)"
            fill="#FFD7B5"
            opacity="0.65"
          />
        </svg>

        {/* Card */}
        <div className="relative overflow-hidden rounded-3xl border border-line/60 bg-white p-7 shadow-[0_30px_70px_-20px_rgba(15,26,36,0.35)] sm:p-9">
          {/* Faint paw decoration */}
          <svg
            aria-hidden="true"
            viewBox="0 0 40 40"
            className="pointer-events-none absolute -right-3 top-3 h-16 w-16 rotate-12 opacity-10"
          >
            <g fill="#3E9773">
              <ellipse cx="20" cy="26" rx="8" ry="9" />
              <ellipse cx="10" cy="16" rx="3.5" ry="4.5" />
              <ellipse cx="30" cy="16" rx="3.5" ry="4.5" />
              <ellipse cx="15" cy="8" rx="3" ry="4" />
              <ellipse cx="25" cy="8" rx="3" ry="4" />
            </g>
          </svg>

          {/* Close */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact form"
            className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-light/60 text-ink transition-colors hover:bg-brand-light"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </button>

          {!sent ? (
            <>
              <div className="mb-5 flex items-center gap-2">
                <img src={Logo} alt="Vetmates Logo" className="w-12" />
                <span className="eyebrow">Say hi</span>
              </div>
              <div className="flex flex-col gap-4 mb-4">
                <h2
                  id="contact-title"
                  className="mb-2 font-sans text-[1.75rem] font-bold leading-tight tracking-tight text-ink"
                >
                  Let's talk pets.
                </h2>
                <p className="my-6 text-[0.95rem] leading-relaxed text-ink-mute">
                  Questions, partnerships, or just want to share pictures of
                  your pet? We're all ears.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                <Field label="Your name" name="name" placeholder="Jane Doe" />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="jane@example.com"
                />
                <label className="flex flex-col gap-1.5">
                  <span className="font-sans text-[0.8rem] font-semibold text-ink-soft">
                    Message
                  </span>
                  <textarea
                    name="message"
                    required
                    rows={3}
                    placeholder="Tell us a little about your pet..."
                    className="resize-none rounded-2xl border border-line bg-white/80 px-4 py-3 font-sans text-[0.95rem] text-ink placeholder:text-ink-mute/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-light"
                  />
                </label>

                <Button type="submit" className="mt-2 w-full">
                  Send message →
                </Button>
              </form>
            </>
          ) : (
            <div className="flex flex-col items-center gap-3 py-6 text-center">
              <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-light text-3xl">
                🎉
              </span>
              <h2
                id="contact-title"
                className="font-sans text-[1.5rem] font-bold text-ink"
              >
                Message sent!
              </h2>
              <p className="text-[0.95rem] text-ink-mute">
                We'll get back to you within 24 hours. Give your pet a treat
                while you wait.
              </p>
              <Button onClick={onClose} className="mt-3">
                Close
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-sans text-[0.8rem] font-semibold text-ink-soft">
        {label}
      </span>
      <input
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="rounded-full border border-line bg-white/80 px-4 py-2.5 font-sans text-[0.95rem] text-ink placeholder:text-ink-mute/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-light"
      />
    </label>
  );
}
