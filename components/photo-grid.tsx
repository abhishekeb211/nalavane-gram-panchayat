import Image from "next/image";
import { tx } from "@/lib/format";
import {
  GALLERY_CELLS,
  GALLERY_EMPTY_SOURCE,
  GALLERY_PENDING,
  type ExplainerCredit,
  type GalleryPhotoCredit,
} from "@/lib/gallery";
import { localeHref } from "@/lib/site";
import type { Locale } from "@/lib/types";
import { ExternalAnchor } from "./bits";
import { ExplainerCard } from "./explainer-card";

function PhotoCredit({ locale, photo }: { locale: Locale; photo: GalleryPhotoCredit }) {
  return (
    <p className="photo-source">
      {tx(photo.note, locale)}{" "}
      {locale === "en" ? "Photographer" : "छायाचित्रकार"}:{" "}
      <ExternalAnchor href={photo.photographerHref}>{photo.photographer}</ExternalAnchor>
      . {locale === "en" ? "Licence" : "परवाना"}:{" "}
      <ExternalAnchor href={photo.licenceHref}>{photo.licence}</ExternalAnchor>
      . {locale === "en" ? "Source" : "स्रोत"}:{" "}
      <ExternalAnchor href={photo.sourceHref}>{tx(photo.sourceLabel, locale)}</ExternalAnchor>.
    </p>
  );
}

function GraphicCredit({ locale, credit }: { locale: Locale; credit: ExplainerCredit }) {
  const href = credit.sourceHref.startsWith("/") ? localeHref(locale, credit.sourceHref) : credit.sourceHref;
  const label = tx(credit.sourceLabel, locale);
  return (
    <p className="photo-source">
      {tx(credit.note, locale)}{" "}
      {locale === "en" ? "Source" : "स्रोत"}:{" "}
      {href.startsWith("http") ? <ExternalAnchor href={href}>{label}</ExternalAnchor> : <a href={href}>{label}</a>}.
    </p>
  );
}

export function PhotoGrid({
  locale,
  excludeIds,
}: {
  locale: Locale;
  excludeIds?: readonly string[];
}) {
  const excluded = excludeIds?.length ? new Set(excludeIds) : null;
  const cells = excluded ? GALLERY_CELLS.filter((cell) => !excluded.has(cell.id)) : GALLERY_CELLS;
  return (
    <ul className="photo-grid">
      {cells.map((cell) => (
        <li key={cell.id}>
          <figure className="photo-cell">
            {cell.photo ? (
              <Image
                className="photo-cell-img"
                src={cell.photo.src}
                alt={tx(cell.photo.alt, locale)}
                width={cell.photo.width}
                height={cell.photo.height}
                sizes="(min-width: 1000px) 320px, (min-width: 800px) 33vw, 50vw"
                style={{ width: "100%", height: "auto" }}
              />
            ) : cell.explainer ? (
              <ExplainerCard id={cell.explainer} locale={locale} />
            ) : (
              <div className="photo-cell-empty">
                <p>{tx(GALLERY_PENDING, locale)}</p>
              </div>
            )}
            <figcaption>
              <p className="photo-caption">{tx(cell.caption, locale)}</p>
              {cell.photo ? (
                <PhotoCredit locale={locale} photo={cell.photo} />
              ) : cell.explainerCredit ? (
                <GraphicCredit locale={locale} credit={cell.explainerCredit} />
              ) : (
                <p className="photo-source">{tx(GALLERY_EMPTY_SOURCE, locale)}</p>
              )}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
