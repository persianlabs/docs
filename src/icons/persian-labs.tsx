import type { SVGProps } from "react";

export type PersianLabsLogoProps = Omit<SVGProps<SVGSVGElement>, "width" | "height"> & {
  size?: number;
  title?: string;
};

/** Persian Labs mark, traced from persian-labs.ir/public/logo.svg. Inherits currentColor. */
export function PersianLabsLogo({ size = 24, title, ...props }: PersianLabsLogoProps) {
  return (
    <svg
      data-slot="icon-persian-labs"
      width={size}
      height={size}
      viewBox="0 0 1024 1024"
      fill="none"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path d="M210 842V330C210 286 226 251 258 219L382 95V842H210Z" fill="currentColor" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M382 95H608C754 95 848 187 848 326C848 465 754 557 608 557H382V405H594C661 405 696 375 696 326C696 277 661 247 594 247H382V95Z"
        fill="currentColor"
      />
    </svg>
  );
}
