# YouTube Video Data, Transcripts & Glimpses

Used agent-reach for YouTube (yt-dlp). Both films have no manual or automatic captions (`yt-dlp --list-subs` and `--write-sub --write-auto-sub`). OpenCLI is not installed, so the caption retry in agent-reach's video guide stopped there.

`agent-reach transcribe` failed on both URLs with this exact error:

`no provider key configured (need one of: groq_api_key, openai_api_key)`

Audio-only m4a files were then downloaded with yt-dlp (no full video kept) and transcribed in Marathi with faster-whisper medium. The text is uncorrected speech-to-text. Spellings, amounts, and personal details in it are not checked facts.

## Video 1: Dushkalgrasta Nalawane te Jalyukta Nalawane

- **URL:** https://youtu.be/x8NpiIChmvg
- **Title:** Dushkalgrasta Nalawane te Jalyukta Nalawane दुष्काळग्रस्त नळवणे ते जलयुक्त नळवणे
- **Uploader:** Tushar Deshmukh
- **Upload Date:** 2017-10-12
- **Duration:** 19:57
- **Transcript status:** Succeeded. 188 timestamped lines, from about 00:00:00.720 to 00:19:17.100.
- **Files:** `text/transcripts/x8NpiIChmvg.txt` and `text/transcripts/x8NpiIChmvg.json` (`start` and `text` only).
- **What the engine returned:** The opening line is "यशो गाथा, दुष्काळग्रस्त ते जलयुक्त नळवणे गावाची." The narration, in uneven Marathi, is about sarpanch Tushar Deshmukh, a drought-prone village, water work, Morshet and Palasthika tanks, Jalyukt Shivar, and Kulswami Khanderaya. Some middle stretches came out in English or as mixed nonsense. Those stretches are engine errors. Rupee amounts, population figures, and job details in the transcript are not taken as village records.
- **Glimpses:** Kept in `images/video-stills/jalyukta-nalavane_x8NpiIChmvg/`: `glimpse_02_149s.jpg` (misty tank, trees in the water, stone bank, credit ग्रामपंचायत नळवणे SB Production Pvt. Ltd.) and thumbnail `thumbnail-planting.webp` (schoolgirls planting a sapling, same credit). The pure-black `glimpse_01_0s.jpg` and byte-identical duplicates `glimpse_03_299s.jpg` through `glimpse_08_1046s.jpg` were removed.

## Video 2: Lokmat Sarpanch of the Year - Tushar Deshmukh, Nalavane

- **URL:** https://youtu.be/ihWR7TjF5JQ
- **Title:** Lokmat sarpanch of the year - Tushar Deshmukh, Nalavane# लोकमत सरपंच ऑफ द इयर- तुषार देशमुख, नळवणे
- **Uploader:** Tushar Deshmukh
- **Upload Date:** 2018-01-17
- **Duration:** 1:05
- **Description:** `Lokmat# sarpanch of the year# award# best sarpanch# aadarsh sarpanch# Nalavane# Nalawane# Junner# junnar# Pune#`
- **Transcript status:** Succeeded. 10 timestamped lines, from 00:00:00.000 to 00:00:46.980.
- **Files:** `text/transcripts/ihWR7TjF5JQ.txt`, `text/transcripts/ihWR7TjF5JQ.json`, and `text/transcripts/ihWR7TjF5JQ-description.txt`.
- **What the engine returned:** A short Marathi voiceover, phonetically spelled, about a drought-prone plateau village and a two-year change. The last line is recognized as "सर्पंज आफ दियार तुशार तानाजी देश्मुक्स" (Sarpanch of the Year, Tushar Deshmukh). The frames show the Lokmat stage but do not print his name. "Tanaji" is only what the engine heard.
- **Glimpses:** Seven unique files kept in `images/video-stills/lokmat-sarpanch_ihWR7TjF5JQ/` (`glimpse_01_0s.jpg` through `glimpse_07_48s.jpg`), plus thumbnail `thumbnail-stage.webp`. They show the audience and then the लोकमत सरपंच stage: a certificate, an orange shawl, and a trophy. Byte-identical duplicate `glimpse_08_56s.jpg` (same as `glimpse_07_48s.jpg`) was removed. Line-by-line notes are in `text/image-and-glimpse-catalog.md`.
