import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<"img">, "src"> & {
  src: string;
  /** Picture for landscape screens, where the scene has one. */
  wide?: string;
};

/** A picture with a lighter copy for phones: `name-m.webp`, made by scripts/phone-images.py. */
export default function Pic({ src, wide, alt = "", ...rest }: Props) {
  return (
    <picture>
      {wide && <source media="(min-aspect-ratio: 1/1)" srcSet={wide} />}
      <source media="(max-width: 767px)" srcSet={src.replace(/\.webp$/, "-m.webp")} />
      <img src={src} alt={alt} decoding="async" draggable={false} {...rest} />
    </picture>
  );
}
