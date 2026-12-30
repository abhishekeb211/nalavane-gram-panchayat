import Image from "next/image";
import type { ReactNode } from "react";
import { tx } from "@/lib/format";
import type { GalleryPhotoCredit } from "@/lib/gallery";
import type { Locale } from "@/lib/types";
import { ExternalAnchor } from "./bits";

export function MediaFigure({
  src,
  width,
  height,
  alt,
  caption,
  source,
  sizes,
  preload = false,
  cutout = false,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  source?: ReactNode;
  sizes?: string;
  preload?: boolean;
  cutout?: boolean;
}) {
  return (
    <figure className="media-block" style={{ maxWidth: `min(100%, ${width}px)` }}>
      <Image
        className={cutout ? "shot shot-cutout" : "shot"}
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes ?? `(min-width: 900px) ${Math.min(width, 600)}px, 100vw`}
        preload={preload}
      />
      {caption || source ? (
        <figcaption>
          {caption ? <p className="photo-caption">{caption}</p> : null}
          {source ? <p className="photo-source">{source}</p> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function LicensedFigure({
  locale,
  photo,
  sizes,
}: {
  locale: Locale;
  photo: GalleryPhotoCredit;
  sizes?: string;
}) {
  return (
    <MediaFigure
      src={photo.src}
      width={photo.width}
      height={photo.height}
      alt={tx(photo.alt, locale)}
      caption={tx(photo.note, locale)}
      sizes={sizes}
      source={
        <>
          {locale === "en" ? "Photographer" : "छायाचित्रकार"}:{" "}
          <ExternalAnchor href={photo.photographerHref}>{photo.photographer}</ExternalAnchor>
          . {locale === "en" ? "Licence" : "परवाना"}:{" "}
          <ExternalAnchor href={photo.licenceHref}>{photo.licence}</ExternalAnchor>
          . {locale === "en" ? "Source" : "स्रोत"}:{" "}
          <ExternalAnchor href={photo.sourceHref}>{tx(photo.sourceLabel, locale)}</ExternalAnchor>.
        </>
      }
    />
  );
}
