"use client";

import { useState } from "react";
import { ui } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import type { Locale, LocalText } from "@/lib/types";

const OSM_SRC =
  "https://www.openstreetmap.org/export/embed.html?bbox=74.15,19.15,74.24,19.23&layer=mapnik&marker=19.1926,74.1954";
const NALAVANE_ID = "nalavane";

export type MapPlace = {
  id: string;
  name: LocalText;
  directionsUrl: string | null;
};

export function MapFrame({ locale, places }: { locale: Locale; places: MapPlace[] }) {
  const copy = ui(locale);
  const [selectedId, setSelectedId] = useState(NALAVANE_ID);
  const selected = places.find((place) => place.id === selectedId);
  const googleDirections = selected?.directionsUrl || SITE.maps;
  const selectedLabel = selected ? (locale === "en" ? selected.name.en : selected.name.mr) : copy.mapNalavane;

  return (
    <div className="map-block">
      <p className="map-caption">{copy.mapCaption}</p>
      <figure className="map-frame">
        <iframe title={copy.mapOsmTitle} src={OSM_SRC} loading="lazy" />
        <figcaption>
          <p>
            {copy.mapSelected}: {selectedLabel}
          </p>
          <p className="actions">
            <a className="btn" href={googleDirections} target="_blank" rel="noopener noreferrer">
              {copy.directions}
              <span className="visually-hidden"> ({copy.external})</span>
            </a>
          </p>
        </figcaption>
      </figure>
      <div className="map-places" role="group" aria-label={copy.mapChoose}>
        <button
          type="button"
          aria-pressed={selectedId === NALAVANE_ID}
          onClick={() => setSelectedId(NALAVANE_ID)}
        >
          {copy.mapNalavane}
        </button>
        {places.map((place) => (
          <button
            key={place.id}
            type="button"
            aria-pressed={selectedId === place.id}
            onClick={() => setSelectedId(place.id)}
          >
            {locale === "en" ? place.name.en : place.name.mr}
          </button>
        ))}
      </div>
    </div>
  );
}
