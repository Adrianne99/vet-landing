import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "md" | "sm";

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children?: ReactNode;
};

type AsAnchor = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    href: string;
  };

type AsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
  };

export type ButtonProps = AsAnchor | AsButton;

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-sans font-semibold tracking-tight whitespace-nowrap border border-transparent text-white! transition-[transform,box-shadow,background,border-color,color,filter] duration-200 hover:-translate-y-px hover:brightness-95";

const variantClass: Record<ButtonVariant, string> = {
  primary: "bg-brand-dark shadow-[0_12px_30px_-10px_rgba(62,151,115,0.5)]",
  secondary:
    "bg-ink border-ink shadow-[0_12px_30px_-12px_rgba(15,26,36,0.4)] hover:brightness-110",
};

const sizeClass: Record<ButtonSize, string> = {
  md: "h-13 px-6.5 text-[0.98rem]",
  sm: "h-10.5 px-5 text-sm",
};

function joinClasses(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className,
    children,
    ...rest
  } = props;

  const classes = joinClasses(
    base,
    variantClass[variant],
    sizeClass[size],
    className,
  );

  if ("href" in props && props.href) {
    return (
      <a
        className={classes}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </a>
    );
  }

  const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      className={classes}
      type={buttonRest.type ?? "button"}
      {...buttonRest}
    >
      {children}
    </button>
  );
}
