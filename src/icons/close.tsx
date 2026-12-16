import type { SVGProps } from "react";

export type CloseIconProps = Omit<SVGProps<SVGSVGElement>, "width" | "height"> & {
  size?: number;
  title?: string;
};

/** A bare cross: close the drawer. Decorative unless given a title. */
export function CloseIcon({ size = 16, title, ...props }: CloseIconProps) {
  return (
    <svg
      data-slot="icon-close"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
