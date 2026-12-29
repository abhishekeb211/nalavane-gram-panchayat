import { ui } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import type { Locale, LocalText } from "@/lib/types";

const OSM_SRC =
  "https://www.openstreetmap.org/export/embed.html?bbox=74.15,19.15,74.24,19.23&layer=mapnik&marker=19.1926,74.1954";

export type MapPlace = {
  id: string;
  name: LocalText;
  directionsUrl: string | null;
};

export function MapFrame({ locale, places }: { locale: Locale; places: MapPlace[] }) {
  const copy = ui(locale);

  return (
    <div className="map-block">
      <p className="map-caption">{copy.mapCaption}</p>
      <figure className="map-frame">
        <iframe title={copy.mapOsmTitle} src={OSM_SRC} loading="lazy" />
        <figcaption>
          <p className="map-selected-row">
            <span>
              {copy.mapSelected}: <strong>{copy.mapNalavane}</strong>
            </span>
            <span className="map-coords">19.1926° N, 74.1954° E</span>
          </p>
          <p className="actions">
            <a className="btn" href={SITE.maps} target="_blank" rel="noopener noreferrer">
              {copy.directions}
              <span className="visually-hidden"> ({copy.external})</span>
            </a>
          </p>
        </figcaption>
      </figure>
      <div className="map-places" role="group" aria-label={copy.mapNalavane}>
        <button type="button" aria-pressed="true">
          {copy.mapNalavane}
        </button>
      </div>
      <p className="map-note">{copy.mapNeighborsNote}</p>
      <ul className="map-links">
        {places.map((place) => {
          const name = locale === "en" ? place.name.en : place.name.mr;
          return (
            <li key={place.id}>
              {place.directionsUrl ? (
                <a href={place.directionsUrl} target="_blank" rel="noopener noreferrer">
                  {name}
                  <span className="visually-hidden"> ({copy.external})</span>
                </a>
              ) : (
                name
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
