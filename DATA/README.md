# Nalavane Village Data Repository (`DATA/`)

Organized, self-contained archive of **PDFs, required images, human-readable text documents, transcripts, and structured bilingual (Marathi + English) JSON datasets** for **Nalavane (नळवणे), Taluka Junnar, District Pune, Maharashtra (PIN 412410)**.

All website code, build files, dependencies, duplicate/downscaled images, and prototype dummy/sample records have been removed.

---

## Directory Structure

```text
DATA/
├── README.md                          # This index
├── pdfs/                              # Original PDF documents (2)
├── images/                            # All unique, required images (25 files, zero duplicates)
│   ├── photos/                        # Office, village, map & Wikimedia reference photos (6)
│   ├── press-clippings/               # Full original newspaper clippings (5)
│   ├── press-photos-cropped/          # Clean ad-free photos cropped from clippings (4)
│   └── video-stills/                  # YouTube thumbnails & 1080p video frames (10)
│       ├── jalyukta-nalavane_x8NpiIChmvg/
│       └── lokmat-sarpanch_ihWR7TjF5JQ/
├── text/                              # Human-readable Markdown briefs, catalogs & transcripts
│   ├── village-profile.md
│   ├── nalavane-info-and-gr-2026.md
│   ├── tourism-development-flora.md
│   ├── video-transcripts-and-summary.md
│   ├── image-and-glimpse-catalog.md
│   └── transcripts/                   # Raw speech-to-text transcripts & video description (5)
└── records/                           # Structured JSON datasets
    ├── curated/                       # Clean bilingual (MR/EN) structured datasets (8)
    └── sources/                       # Raw source transcriptions & scraped public records (5)
```

---

## 1. PDFs (`pdfs/`)

| File | Description |
| :--- | :--- |
| `pdfs/Nalavane_Info.pdf` | Scanned 9-page village brief (*गावाची संक्षिप्त माहिती – नळवणे*, no text layer; transcribed in `records/sources/village-brief-and-gr_2026-12-25.json`). |
| `pdfs/मुख्यमंत्री समृद्ध अभियान 202627 gr.pdf` | Government of Maharashtra Rural Development Department GR (`मुसपंअ-2026/प्र.क्र.399`, 11 Oct 2026) for *Mukhyamantri Samruddha Panchayat Raj Abhiyan 2026–27*. |

---

## 2. Images (`images/`)

### `images/photos/` (6 files)
- `office-boards-sarpanch-gramsevak.jpeg` — Painted Sarpanch & Gram Sevak term boards at Nalavane GP office (`774×1032`).
- `junnar-taluka-road-map-punediary.jpeg` — Junnar taluka road map (`1052×700`, watermarked `www.punediary.com`; reference only).
- `samruddha-questionnaire-row-1-4.jpeg` — Printed Samruddha Abhiyan questionnaire row `१.४` (`1080×410`).
- `khandoba-nalawane.jpg` — Idol of Khandoba labelled Nalawane (`1280×1024`, Wikimedia Commons, Dr.sachin23, CC BY-SA 3.0).
- `junnar-city.jpg` — Aerial photograph of Junnar town (`1144×856`, Wikimedia Commons, Elroy Serrao, CC BY-SA 2.0).
- `junnar-tehsil.png` — Pune district map highlighting Junnar taluka (`1003×1001`, Wikimedia Commons, Suresh Andhale, Public Domain).

### `images/press-clippings/` (5 files — full original clippings)
- `2026-06-28_pudhari-morshet-tank.jpeg` — Pudhari (Pune Gramin, 28 Jun 2026, p. 3): Morshet percolation tank deepening.
- `2026-06-28_pudhari-palasthika-tank.jpeg` — Pudhari (Pune Gramin, 28 Jun 2026, p. 3): Palasthika percolation tank capacity.
- `2026-11-21_punyanagari-drip-irrigation.jpeg` — Punyanagari (Pimpri Chinchwad, 21 Nov 2026, p. 2): Drip & sprinkler sets for 33 farmers (Lupin Foundation).
- `2026-11_belhe-drip-whirlpool-csr.jpeg` — Belhe dateline clipping: Drip/sprinkler sets via Lupin Foundation & Whirlpool of India (80% CSR / 20% farmer).
- `2026-12-12_punyanagari-champashashthi.jpeg` — Punyanagari (Pimpri Chinchwad, 12 Dec 2026, p. 3): Shri Kulswami Khanderaya temple 20th anniversary & Champashashthi programme.

### `images/press-photos-cropped/` (4 files — clean ad-free cropped photos)
- `morshet-tank.jpg` (`938×488`)
- `palasthika-tank.jpg` (`1267×680`)
- `drip-irrigation.jpg` (`730×268`)
- `champashashthi-kirtan.jpg` (`474×468`)

### `images/video-stills/` (10 files — thumbnails + full 1920×1080 frames)
- `jalyukta-nalavane_x8NpiIChmvg/` — `thumbnail-planting.webp` (`1280×720`) and `glimpse_02_149s.jpg` (`1920×1080`). *(Solid black 0s frame removed.)*
- `lokmat-sarpanch_ihWR7TjF5JQ/` — `thumbnail-stage.webp` (`1280×720`) and `glimpse_01_0s.jpg` through `glimpse_07_48s.jpg` (`1920×1080`).

See `text/image-and-glimpse-catalog.md` and `records/curated/image-credits.json` for full licences, captions, and visual descriptions.

---

## 3. Text Documents & Transcripts (`text/`)

| File | Description |
| :--- | :--- |
| `text/village-profile.md` | Overview of official codes, Census 2011 demographics, geography, watershed works, temples, and nearby villages. |
| `text/nalavane-info-and-gr-2026.md` | Notes on `Nalavane_Info.pdf` and the 2026–27 Samruddha Abhiyan GR. |
| `text/tourism-development-flora.md` | Research report on nearby Junnar forts/ghats/temples, regional infrastructure, and local flora/fruits. |
| `text/video-transcripts-and-summary.md` | Metadata and transcription notes for both YouTube videos (`x8NpiIChmvg` and `ihWR7TjF5JQ`). |
| `text/image-and-glimpse-catalog.md` | Catalog of all photos, clippings, cropped press photos, and video stills. |
| `text/transcripts/` | Uncorrected Marathi speech-to-text transcripts (`x8NpiIChmvg.{txt,json}`, `ihWR7TjF5JQ.{txt,json}`) and `ihWR7TjF5JQ-description.txt`. |

---

## 4. Structured JSON Records (`records/`)

### Curated Bilingual Datasets (`records/curated/` — Marathi + English)
| File | Contents |
| :--- | :--- |
| `records/curated/village-profile.json` | Village codes, office address/email, official Maharashtra portal links, geography, land use, Census 2011 demographics, Census directory, MGNREGA/GPDP notes, dated office-bearer records, painted office-board lists, and verification checklist. |
| `records/curated/village-brief.json` | Bilingual structured summary of `Nalavane_Info.pdf` (facts, cross-source conflicts, page-5 form, water status, hamlet-wise status, works & schemes). |
| `records/curated/facilities.json` | Village facilities (Anganwadi, schools, health, post office, bank, shops/hotels, cooperative/dairy, handpumps). |
| `records/curated/neighbouring-places.json` | 13 neighbouring villages with straight-line distances, compass bearings, directions, and Google Maps links. |
| `records/curated/services-and-schemes.json` | Maharashtra RTS Act Gram Panchayat service charter (timelines, fees, appeals, required documents), Mahabhulekh notes, relevant schemes, and Samruddha Abhiyan 2026–27 criteria. |
| `records/curated/water-story-and-tourism.json` | Water story film/press cards and tourism entries (Nalavane village & nearby Junnar region). |
| `records/curated/regional-news-and-works.json` | Sourced regional press records (2023–2026) and the Zilla Parishad Sai-temple road tender record. |
| `records/curated/image-credits.json` | Photographer credits, Creative Commons / PD licences, source URLs, dimensions, and bilingual alt/captions for images. |

### Raw Source Transcriptions (`records/sources/`)
| File | Contents |
| :--- | :--- |
| `records/sources/office-boards-and-gr_2026-12-18.json` | Transcriptions of the painted office boards, questionnaire row 1.4 photo, GR header/signature, and taluka road map note. |
| `records/sources/village-brief-and-gr_2026-12-25.json` | Page-by-page Marathi transcription of `pdfs/Nalavane_Info.pdf` (pages 1–9) and 2026–27 GR annexure marks breakdown. |
| `records/sources/media-and-clippings.json` | Full Marathi OCR/transcriptions, claims, and descriptions of all newspaper clippings, video thumbnails, frames, and transcripts. |
| `records/sources/tourism-sourced.json` | Strictly sourced temple & heritage claims from press clippings and Pilgrim Data Services. |
| `records/sources/scraped-sources-raw.json` | Raw scraped text snapshots from Census 2011, VillageInfo, OneFiveNine, PilgrimData, and Marathi Wikipedia. |
