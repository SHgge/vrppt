import type { ReactNode, RefObject } from "react";
import { useMagnetic } from "../../hooks/useMagnetic";

type Variant = "primary" | "secondary" | "ghost" | "light";
type Size = "md" | "lg";

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Elastic magnetic hover (desktop only). Best on key CTAs. */
  magnetic?: boolean;
};

type ButtonAsButton = CommonProps & {
  href?: undefined;
  onClick?: () => void;
  type?: "button" | "submit";
  ariaLabel?: string;
};

type ButtonAsLink = CommonProps & {
  href: string;
  external?: boolean;
  ariaLabel?: string;
};

type Props = ButtonAsButton | ButtonAsLink;

const base =
  "relative inline-flex items-center justify-center gap-2 rounded-full font-semibold " +
  "transition-all duration-300 will-change-transform active:translate-y-px disabled:opacity-50";

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

const variants: Record<Variant, string> = {
  primary:
    "cta-sheen bg-orange text-navy-950 shadow-glow-orange hover:brightness-110",
  secondary:
    "glass text-fg hover:bg-surface/10 hover:-translate-y-0.5 hover:shadow-elev-2",
  ghost: "text-mist hover:bg-surface/5 hover:text-fg",
  light:
    "bg-surface/10 text-fg ring-1 ring-inset ring-line/20 backdrop-blur " +
    "hover:-translate-y-0.5 hover:bg-surface/15",
};

export default function Button(props: Props) {
  const { children, variant = "primary", size = "md", className = "" } = props;
  const mag = useMagnetic<HTMLElement>();
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  const fx = props.magnetic
    ? {
        onPointerMove: mag.onPointerMove,
        onPointerLeave: mag.onPointerLeave,
        style: { transition: "transform 0.4s var(--ease-spring)" },
      }
    : {};

  if (props.href !== undefined) {
    const { href, external, ariaLabel } = props;
    return (
      <a
        ref={props.magnetic ? (mag.ref as RefObject<HTMLAnchorElement>) : undefined}
        href={href}
        aria-label={ariaLabel}
        className={cls}
        {...fx}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={props.magnetic ? (mag.ref as RefObject<HTMLButtonElement>) : undefined}
      type={props.type ?? "button"}
      onClick={props.onClick}
      aria-label={props.ariaLabel}
      className={cls}
      {...fx}
    >
      {children}
    </button>
  );
}
