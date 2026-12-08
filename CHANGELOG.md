# Changelog — Karaoke Live Station

All notable changes to Karaoke Live Station.

Format follows [Keep a Changelog](https://keepachangelog.com/)-style sections.

---

## [Unreleased]

_(empty)_

## [2.3.11] — STT Vocal Stem + Backend Chip + Mac Zip Honesty — 2026-12-08

Release **v2.3.11** closes the top honesty gaps from the software feature review: wire `sttPreferVocalStem` to real AI vocals export (Demucs stem / MDX residual) with mix fallback; show session-truth `sttBackend` (CUDA/BLAS) in Downloads like Instrumental `ortBackend`; align Mac packaging language and `AppUpdateChecker` with unsigned arm64 **zip** reality (no false `.dmg` preference). Soft-fail, UPPERCASE, display exclusivity unchanged. Package **2.3.11**.

### Added
- **IT:** Export stem vocale AI (`*.vocals.wav`) durante la separazione strumentale; STT preferisce lo stem quando `sttPreferVocalStem` è attivo (AI), altrimenti mix.
- **EN:** AI vocals stem export (`*.vocals.wav`) during instrumental separation; STT prefers the stem when `sttPreferVocalStem` is on (AI), else mix.
- **IT/EN/ES/FR:** Chip Download `sttBackend` (CUDA / BLAS/CPU) + notice soft fallback CUDA→BLAS.

### Changed
- **IT/EN:** `AppUpdateChecker` preferisce `arm64-mac.zip` prima di eventuali `.dmg` legacy; README/manuali dichiarano zip unsigned Apple Silicon only.
- App version **2.3.11** in `package.json` / lockfile / CHANGELOG / RELEASE_NOTES / manuals.

### Fixed
- **IT/EN:** Toggle “preferisci stem vocale” non era più UI-only (`vocalStemPath: null` hard-coded).
- **IT/EN:** Soft fallback CUDA→BLAS STT non era visibile in Downloads (solo `ortBackend` strumentale).

### Breaking Changes
- None. Prefer-stem off keeps STT-before-instrumental on original mix. Soft-fail / burn-in vs Stage exclusivity unchanged.

## [2.3.10] — STT Karaoke UPPERCASE Display — 2026-10-20

Release **v2.3.10** shows STT karaoke lyrics in **UPPERCASE** on both Stage overlay and ASS burn-in (same `karaokeDisplayText` helper). Stored `.karaoke.json` casing, BPE merge, syllable timings, display-mode exclusivity, and soft-fail unchanged. Includes v2.3.9 (cublasLt companion). Package **2.3.10**.

### Changed
- **IT:** Testo karaoke STT (overlay Stage + burn-in ASS `\kf`) visualizzato in **MAIUSCOLO**.
- **EN:** STT karaoke text (Stage overlay + ASS `\kf` burn-in) rendered in **UPPERCASE**.
- App version **2.3.10** in `package.json` / lockfile / CHANGELOG / RELEASE_NOTES / Settings footer / README.

### Fixed
- None (display-only casing; Accanto → ACCANTO at render/ASS emit).

### Breaking Changes
- None. Sidecar JSON keeps original Whisper casing; merge/timings/displayMode/soft-fail unchanged. Win CUDA cublasLt (#96 / v2.3.9) unchanged.

## [2.3.9] — Windows CUDA cublasLt companion — 2026-10-19

Release **v2.3.9** completes the Windows CUDA STT redistributable chain: v2.3.7 installed `cublas64_11.dll` but that DLL hard-imports **`cublasLt64_11.dll`**, which the official whisper zip also omits — probe still hit `STATUS_DLL_NOT_FOUND` and soft-fell back to CPU BLAS. Now both companions are copied from a local CUDA 11.x Toolkit or fetched (Lt via NuGet fragments, SHA-256 verified). Soft-fail, STT ETA UI, Whisper model Settings (#94), and pipeline order unchanged. Package **2.3.9**.

### Fixed
- **IT/EN:** Windows CUDA STT: dopo `cublas64_11.dll` manca ancora `cublasLt64_11.dll` (~544 MB) → DLL_NOT_FOUND → fallback BLAS. Ora si assicura anche cublasLt (Toolkit o NuGet f00+f01).
- **IT/EN:** After `cublas64_11.dll`, missing `cublasLt64_11.dll` still forced BLAS; companion install now covers the full ggml-cuda → cublas → cublasLt chain.

### Changed
- App version **2.3.9** in `package.json` / lockfile / CHANGELOG / RELEASE_NOTES / Settings footer.

### Breaking Changes
- None. ETA UI and Whisper model Settings unchanged. First CUDA ensure may download ~544 MB for cublasLt when Toolkit 11.x is absent.

## [2.3.8] — Settings Whisper Model Download — 2026-10-19

Release **v2.3.8** completes **Impostazioni → Libreria & Download** Whisper STT management: **Scarica / Download** for catalog sizes not yet on disk (tiny→large-v3), status/size, Remove, and **In use** vs factory **Default (medium)**. Same `WhisperCppManager` / userData path; offline after download; no cloud STT. Package **2.3.8**.

### Added
- **IT:** Pulsante **Scarica** per ogni modello Whisper non presente (conferma taglia → `ensureModel`); badge **In uso** sul modello STT corrente; progresso download in riga.
- **EN:** **Download** action per missing Whisper STT model (size confirm → `ensureModel`); **In use** badge for current `sttModelId`; per-row download progress.
- **IT/EN/ES/FR:** i18n keys `sttDownload*` / `sttModelCurrentBadge` (+ ES/FR catch-up for ready/delete strings).

### Changed
- App version **2.3.8** in `package.json` / lockfile / CHANGELOG / RELEASE_NOTES / Settings footer / manuals / README.
- Settings Whisper copy clarifies on-demand download from Options (not only first STT job).

### Fixed
- Settings STT list was delete-only for missing sizes — download other catalog models from Options without inventing a second UI.

### Breaking Changes
- None. Factory default remains **medium**. DLL packaging, GPU ETA (#95), display-mode exclusivity, soft-fail, STT-before-instrumental unchanged.

## [2.3.7] — Fix STT ETA display + Windows CUDA companion — 2026-10-19

Release **v2.3.7** fixes two STT regressions from v2.3.5: Downloads **ETA** now visible during `stt_transcribing`, and Windows **CUDA** STT no longer soft-falls back to CPU because `cublas64_11.dll` was missing from the official whisper zip. Soft-fail, pipeline order, display mode (#93), and #91 DLL packaging unchanged. Package **2.3.7**.

### Fixed
- **IT:** Menu Download: ETA STT nascosta perché `showEta` accettava solo `downloading` / `removing_vocals` — ora include `stt_transcribing`.
- **EN:** Downloads menu hid STT ETA (`showEta` only allowed `downloading` / `removing_vocals`) — now includes `stt_transcribing`.
- **IT/EN:** Windows CUDA STT: lo zip ufficiale `whisper-cublas-11.8` omette `cublas64_11.dll` (import hard di `ggml-cuda.dll`) → probe DLL_NOT_FOUND → fallback BLAS. Ora si copia da CUDA Toolkit o si scarica il companion redistributable accanto a `whisper-cli.exe`.
- **IT/EN:** Download strumentale DSP+STT ora inoltra i knobs GPU/CPU; `karaoke-stt:ensure-binary` rispetta Settings (non prefetche BLAS).

### Changed
- App version **2.3.7** in `package.json` / lockfile / CHANGELOG / RELEASE_NOTES / Settings footer.

### Breaking Changes
- None. Soft-fail STT, STT-before-instrumental, medium default, burn-in/stage display mode, #91 Win DLL copy unchanged.

## [2.3.6] — STT Display Mode + Word Merge + ASS Karaoke — 2026-10-19

Release **v2.3.6** adds mutually exclusive STT display (**burn-in** vs **Stage overlay**), BPE→word merge with fill-a-tempo syllables, and ASS `\kf` karaoke parity. Soft-fail, STT-before-instrumental, and Win DLL/CUDA (#91/#92) unchanged. Package **2.3.6**.

### Added
- **IT:** Sotto-scelta STT **Parole su video** / **Solo Stage** + checkbox **Salva scelta** (`sttDisplayMode`, default burn-in); Impostazioni Libreria espone lo stesso default.
- **EN:** STT sub-choice **Words on video** / **Stage overlay only** + **Remember choice** (`sttDisplayMode`, default burn-in); Library Settings mirrors the default.
- **IT/EN:** Merge BPE (leading space / Ġ) → parole ortografiche + `syllables[]` con timestamp Whisper originali (fill a tempo).
- **IT/EN:** ASS burn-in con `\kf` dalla stessa segmentazione Stage; Stage sopprime l’overlay quando `displayMode === 'burn-in'`.
- **IT/EN:** Hint lingua Whisper `-l` per traccia (lingua UI quando nota; altrimenti auto). Mild highpass ffmpeg su WAV STT.

### Changed
- App version **2.3.6** in `package.json` / lockfile / CHANGELOG / RELEASE_NOTES / Settings footer / manuals.
- `burnInAss` gated by `sttDisplayMode` (no longer hard-coded `true`).

### Fixed
- **IT/EN:** Frammenti BPE mostrati come parole separate (“Acc anto”) — ora uniti in “Accanto”.

### Breaking Changes
- None. Legacy `.karaoke.json` without `displayMode` keep dual display (locked option A). Soft-fail STT, pipeline order, medium default, #91 Win DLL and #92 ETA/GPU backends unchanged.

## [2.3.5] — STT ETA + GPU/CPU (whisper.cpp) — 2026-10-19

Release **v2.3.5** aligns karaoke STT UX with Instrumental AI: Downloads **ETA** during transcription, and the same GPU toggle / discrete preference / CPU cores mapped to **whisper.cpp** backends (Windows CUDA cuBLAS vs OpenBLAS multi-thread). Does **not** use ORT WebGPU for STT. Package **2.3.5**.

### Added
- **IT:** ETA STT nel menu Download (progresso `whisper-cli -pp`, stessa formula velocità dell’AI strumentale).
- **EN:** STT ETA in the Downloads menu (whisper-cli `-pp` progress, same velocity formula as Instrumental AI).
- **IT:** STT riusa `aiEnableGpu` / preferenza discreta / `aiCpuThreads`: su Windows GPU+discreta → zip `whisper-cublas-11.8`; altrimenti BLAS CPU con `-t` / `-ng`. Fallback soft CUDA→BLAS. Marker `.whisper-backend.json`.
- **EN:** STT reuses `aiEnableGpu` / discrete preference / `aiCpuThreads`: on Windows GPU+discrete → `whisper-cublas-11.8` zip; else BLAS CPU with `-t` / `-ng`. Soft CUDA→BLAS fallback. `.whisper-backend.json` marker.

### Changed
- App version **2.3.5** in `package.json` / lockfile / CHANGELOG / RELEASE_NOTES / Settings footer / manuals.
- Settings STT honesty note: whisper.cpp backends ≠ ORT WebGPU.

### Fixed
- **IT/EN:** Progress STT era silenzioso (`-np` senza `-pp`) → niente %/ETA utili durante la trascrizione.

### Breaking Changes
- None. Soft-fail STT, pipeline order, medium default, and #91 Win DLL packaging preserved for BLAS **and** CUDA zips.

## [2.3.4] — Windows whisper-cli Runtime DLLs — 2026-10-19

Release **v2.3.4** shipping the Windows whisper.cpp packaging fix: extract copies runtime DLLs next to `whisper-cli.exe`, install probe rejects `STATUS_DLL_NOT_FOUND`, and broken exe-only installs are auto-repaired. Package **2.3.4**.

### Fixed
- **IT:** Windows STT: lo zip `whisper-blas-bin-x64` installava solo `whisper-cli.exe` senza le DLL (`libopenblas`, `ggml*`, `whisper.dll`) → exit `3221225781` (`STATUS_DLL_NOT_FOUND`) e Stage senza testo; ora tutte le DLL runtime vengono copiate in `<userData>/bin/` accanto all’exe.
- **EN:** Windows STT: the `whisper-blas-bin-x64` zip installed only `whisper-cli.exe` without runtime DLLs (`libopenblas`, `ggml*`, `whisper.dll`) → exit `3221225781` (`STATUS_DLL_NOT_FOUND`) and blank Stage lyrics; all runtime DLLs are now copied into `<userData>/bin/` next to the exe.
- **IT:** Il probe post-download non marca più “ready” un exe grande che fallisce con DLL mancanti; installazioni rotte (solo exe) vengono rimosse e riscaricate al prossimo STT.
- **EN:** Post-download probe no longer marks a large exe “ready” when DLL load fails; broken exe-only installs are removed and re-fetched on the next STT run.

### Changed
- App version **2.3.4** in `package.json` / lockfile / CHANGELOG / RELEASE_NOTES / Settings footer / manuals.

### Breaking Changes
- None.

## [2.3.3] — STT Stage Sidecar + ASS Burn-in — 2026-10-19

Release **v2.3.3** shipping Stage STT generation fix (`whisper-cli` `-ojf`), structured STT troubleshooting logs, soft-fail UX, hardened sidecar promote, and ASS hardsub burn-in on the instrumental MP4. Package **2.3.3**.

### Fixed
- **IT:** Stage STT vuoto: `whisper-cli` riceveva il flag invalido `-ow` (exit 0 senza JSON) → nessun `.karaoke.json` e overlay Stage blank; ora `-ojf` + rifiuto transcript vuoto + filtro token speciali.
- **EN:** Blank Stage STT: `whisper-cli` got invalid `-ow` (exit 0, no JSON) → no `.karaoke.json` and empty Stage overlay; now `-ojf` + reject empty transcripts + filter special tokens.
- **IT:** Soft-fail STT non più silenzioso: warning nel menu Download + toast ambra quando lo strumentale completa senza testo karaoke.
- **EN:** STT soft-fail is no longer silent: Downloads menu warning + amber toast when the instrumental completes without karaoke lyrics.
- **IT:** `saveToLibrary` / `saveToQueueCache`: promozione sidecar **prima** di unlink del temp se la destinazione esiste già.
- **EN:** `saveToLibrary` / `saveToQueueCache`: promote sidecars **before** unlinking temp when the destination already exists.

### Added
- **IT:** Burn-in ASS dallo script STT durante il remux strumentale (stesso path ffmpeg `subtitles=` dei sottotitoli YouTube); overlay Stage resta dal sidecar `.karaoke.json`.
- **EN:** ASS burn-in from the STT script during instrumental remux (same ffmpeg `subtitles=` path as YouTube subs); Stage overlay still uses the `.karaoke.json` sidecar.

### Changed
- **IT/EN:** Structured STT troubleshooting logs (DEBUG/INFO/WARN/ERROR) with `downloadId` correlation: whisper ensure/spawn/exit tails, JSON/word counts, soft-fail vs success, sidecar promote, Stage script hit/miss.
- **IT/EN:** Sidecar path always beside media (hardened; `.kls-karaoke` remains durable secondary copy).
- App version **2.3.3** in `package.json` / lockfile / CHANGELOG / RELEASE_NOTES / Settings footer / manuals.

### Breaking Changes
- None.

## [2.3.2] — STT Pipeline Order (Whisper Before Instrumental) — 2026-10-19

Release **v2.3.2** shipping the #88 STT pipeline order fix already on `main` (`e7f7d5e`): Download Strumentale runs Whisper on the **original** video **before** vocal removal / remux, then promotes karaoke sidecars beside the final instrumental. Package **2.3.2**.

### Fixed
- **IT:** Pipeline Download Strumentale + STT: Whisper sul video originale **prima** della rimozione voci / remux; sidecar `.karaoke.json` (e `.ass` se presente) promosso accanto allo strumentale finale e spostato con `saveToLibrary` / `saveToQueueCache` (Stage non orfano).
- **EN:** Download Strumentale + STT pipeline: Whisper on the **original** video **before** vocal removal / remux; `.karaoke.json` sidecar (and `.ass` if present) promoted beside the final instrumental and moved with `saveToLibrary` / `saveToQueueCache` (Stage no longer orphaned).

### Changed
- App version **2.3.2** in `package.json` / lockfile / CHANGELOG / RELEASE_NOTES / Settings footer.

### Breaking Changes
- None.

## [2.3.1] — Cancel Stuck AI + STT Source + Discrete GPU — 2026-10-19

Release **v2.3.1** shipping the #86 fixes already on `main` (`c530b845`): cancel no longer leaves Instrumental AI stuck, karaoke STT runs from original/demux audio (not instrumental), and discrete/high-performance GPU preference is cross-platform. Package **2.3.1**.

### Fixed
- **IT:** Cancel mid-conversione AI strumentale non lascia più il Hidden Renderer ORT “appeso” fino al relaunch: `dispose()` della finestra nascosta + `requestId` monotono + single-flight.
- **EN:** Cancel mid Instrumental AI no longer leaves the Hidden Renderer ORT job stuck until relaunch: dispose the hidden window + monotonic `requestId` + single-flight.
- **IT:** STT karaoke non usa più audio strumentale: Whisper riceve mix originale / WAV demux (mai `*.instrumental*`); sidecar accanto allo strumentale; guard IPC; preferenza stem vocale onesta (mix finché l’export vocals non esiste).
- **EN:** Karaoke STT no longer feeds instrumental-only audio: Whisper gets original mix / demux WAV (never `*.instrumental*`); sidecar beside instrumental; IPC guard; honest vocal-stem preference (mix until vocals export exists).
- **IT/EN:** Preferenza GPU discreta / high-performance cross-platform (Win/macOS/Linux) via `force_high_performance_gpu` / `force_low_power_gpu` + lista adapter + badge adapter effettivo (non NVIDIA-only).

### Changed
- App version **2.3.1** in `package.json` / lockfile / CHANGELOG / RELEASE_NOTES / Settings footer.

### Breaking Changes
- None.

## [2.3.0] — Karaoke STT Overlay (whisper.cpp) — 2026-10-18

Release **v2.3.0** adds offline word-level karaoke STT via **whisper.cpp** for Download Strumentale and Stage overlay. Models download on-demand under `<userData>/models/whisper/` only (never in the installer); default model **`medium`** (Predefinito). Package **2.3.0**.

### 🎤 Karaoke STT
- **IT:** Terza scelta nel modal Download Strumentale: nessun sottotitolo / sottotitoli YouTube / **genera testo karaoke (STT)**. Job offline whisper.cpp → sidecar `TimedKaraokeScript` + overlay Stage parola-per-parola. Burn-in ASS rimandato (v1.1). Stem vocale AI best-effort.
- **EN:** Third choice in Download Instrumental modal: no subs / YouTube subs / **generate karaoke text (STT)**. Offline whisper.cpp job → `TimedKaraokeScript` sidecar + Stage word overlay. ASS burn-in deferred (v1.1). AI vocal stem best-effort.
- **IT/EN:** Settings → Libreria: picker `tiny`→`large-v3`, size on disk, **Rimuovi** per-modello + elimina tutti (conferma); post-delete riapre dialog HW/size. Dialog attivazione obbligatorio se modello assente. Warning honesty sul canto.

### Changed
- App version **2.3.0** in `package.json` / lockfile / CHANGELOG / RELEASE_NOTES / Settings footer.
- Manuals IT/EN/ES/FR + README: STT path, model storage, Stage overlay.

### Breaking Changes
- None.

## [2.2.1] — Audit Remediation (UX / Docs / Perf) — 2026-10-18

Release **v2.2.1** shipping the post-**2.2.0** audit remediation already on `main` (#83). Aligns operator docs and runtime UX with Signalsmith DSP, Studio Desk default Regia, cookie-required YouTube downloads, download Cancel during login, and honest GPU capability vs session backend. Package **2.2.1**.

### Fixed
- **IT:** Cancel/Clear durante login cookie YouTube non era più no-op: job registrato pre-spawn con status `awaiting_auth`; Cancel chiude la finestra login e la porta in primo piano.
- **EN:** Cancel/Clear during YouTube cookie login is no longer a no-op: job registered pre-spawn with `awaiting_auth`; Cancel closes the login window and brings it to front.
- **IT/EN:** Disallineamenti doc↔codice (Bungee morto in prosa operatore, badge download obsoleto, temi/cookie/GPU) + i18n errori cookie / modal Assegna Cantante.
- **IT/EN:** Doc↔code mismatches (dead operator-facing Bungee naming, obsolete download badge, themes/cookies/GPU) + i18n cookie errors / Assign Singer modal.

### Changed
- **IT:** Manuali (it/en/es/fr + `USER_MANUAL.md`): §4.3 Signalsmith + media-rate tempo; §6.4 solo menu Download; §13.1 **10** temi / Studio Desk default Regia; cookie path + troubleshooting; honesty GPU.
- **EN:** Manuals (it/en/es/fr + `USER_MANUAL.md`): §4.3 Signalsmith + media-rate tempo; §6.4 Downloads menu only; §13.1 **10** themes / Studio Desk default Control; cookie path + troubleshooting; GPU honesty.
- **IT/EN:** Badge GPU Impostazioni = capacità (probe); chip Download = backend sessione (`ortBackend` / thread) durante rimozione AI; toast fallback Hi-Fi→SoundTouch; `embedded={isStudioDesk}`; persist `missingTrackIds` + snapshot download IPC; toast Accedi su search auth fail; Loader su delete busy.
- **IT/EN:** Settings GPU badge = capability (probe); Downloads chip = session backend (`ortBackend` / threads) during AI removal; Hi-Fi→SoundTouch fallback toast; `embedded={isStudioDesk}`; persist `missingTrackIds` + download snapshot IPC; Sign-in toast on search auth fail; Loader on destructive delete busy.
- App version **2.2.1** in `package.json` / lockfile / CHANGELOG / RELEASE_NOTES / Settings footer.

### ⚡ Performance & Concurrency
- **IT/EN:** Guest approve → `getTrackById` / `searchTracks` (no full catalog dump); Key/BPM FFT in `worker_threads` + ZIP analysis async inflate; MIDI parse Web Worker; vocal-remover disconnect-when-off; virt prefix memo; Hidden Renderer `removeListener` on dispose.

### 🧹 Refactoring & Cleanup
- **IT/EN:** Removed unused `BungeePitchShifterNode` alias; Database/LibraryScanner warn → Logger/`onWarn` (GuestPortal port-probe stderr kept intentional).

### Breaking Changes
- None.

## [2.2.0] — YouTube Cookie Auth + macOS yt-dlp Packaging — 2026-10-18

Release **v2.2.0** with automated YouTube cookie login for yt-dlp, macOS packaging/runtime hardening for downloads, and unsigned Mac Gatekeeper docs. Package **2.2.0**.

### 🔐 YouTube / yt-dlp Auth
- **IT:** Login YouTube automatico in una `BrowserWindow` Electron con session partition dedicata; export Netscape `cookies.txt` in `<userData>/youtube/` e passaggio trasparente a yt-dlp via `--cookies`. Riapertura login su 401/403/cookie scaduti. Pulsanti in Impostazioni → Libreria & Download.
- **EN:** Automated YouTube login in a dedicated Electron `BrowserWindow` with a partitioned session; Netscape `cookies.txt` export under `<userData>/youtube/` and transparent yt-dlp `--cookies`. Re-opens login on 401/403/expired cookies. Settings → Library & Download controls.

### 🍎 macOS Downloads
- **IT:** La zip macOS pubblicata in **v2.1.0** risultava priva di `Contents/Resources/bin/yt-dlp` (l’artifact CI era corretto). Aggiunto gate `scripts/verify-packaged-bins.js` post-`electron-builder`, filtri `extraResources` espliciti, clear quarantena macOS (`xattr`) dopo seed/download, avvio più rapido di `YtDlpUpdater` se il binario manca. README: procedura build unsigned / Gatekeeper.
- **EN:** The published **v2.1.0** macOS zip was missing `Contents/Resources/bin/yt-dlp` (CI artifact was correct). Added post-`electron-builder` gate `scripts/verify-packaged-bins.js`, explicit `extraResources` filters, macOS quarantine clearing (`xattr`) after seed/download, faster `YtDlpUpdater` startup when the binary is missing. README: unsigned build / Gatekeeper procedure.

### Changed
- App version **2.2.0** in `package.json` / CHANGELOG / RELEASE_NOTES / Settings footer.

### Breaking Changes
- None.

## [2.1.0] — Update Checker + Pitch Restore + MIDI Gating & Search Fixes — 2026-09-21

Release **v2.1.0** with software update checker, queue pitch restoration on restart, Studio DSP typography polish, MIDI library gating, and local search reveal fixes. Package **2.1.0**.

### 🔄 App Updates
- **IT:** Controllo automatico aggiornamenti GitHub all'avvio (debounce 24h) e manuale in Impostazioni Generali con modale interattiva di notifica e link diretto al rilascio.
- **EN:** Automatic GitHub update check at startup (24h debounce) and manual check in General Settings with interactive release notification modal.

### 🎵 Playback & DSP
- **IT:** Ripristino automatico della tonalità (Pitch Offset) al riavvio dell'applicazione per i brani in coda; audio graph e DSP inizializzati con il valore corretto anziché la tonalità originale (0 ST).
- **EN:** Automatic pitch offset restoration on app restart for queued tracks; audio graph and DSP start with the queued pitch rather than resetting to 0 ST.

### 🎛️ UI & Regia Studio
- **IT:** Ingrandimento e centraggio delle scritte BPM e tonalità sotto le rispettive etichette VELOCITÀ e TONALITÀ; altezza del pannello allineata con i tasti del player.
- **EN:** Enlarged and centered BPM and pitch readouts beneath SPEED and PITCH labels; panel height aligned with player buttons.

### 📁 MIDI & Library
- **IT:** I brani MIDI/KAR locali permanenti non mostrano più il pulsante «Salva in libreria»; preservata la sorgente `'midi'` durante i salvataggi e nella deduplica locale.
- **EN:** Permanent local MIDI/KAR tracks no longer show «Save to library»; `'midi'` source preserved during saves and in catalog deduplication.
- **IT:** Risoluzione «Mostra in Libreria Locale» per titoli contenenti underscore (`_`), trattini (`-`) e caratteri speciali tramite correzione FTS5 (`tracks_fts MATCH ?`) e fallback LIKE multi-token con escaping sicuro.
- **EN:** Fix for «Show in Local Library» on titles with underscores, hyphens, and punctuation via corrected FTS5 syntax and multi-token LIKE fallback with wildcard escaping.

### Changed
- App version **2.1.0** in `package.json` / lockfile / CHANGELOG / RELEASE_NOTES / Settings footer.

### Breaking Changes
- None.

## [2.0.0] — Studio Desk default + Stage/Library/Queue UX — 2026-09-20

New GitHub Release **v2.0.0** after PRs **#77**–**#80** (new tag; does **not** touch `v1.5.0` / `v1.4.0` / `v1.3.0` / `v1.2.0` / `v1.1.0`). Builds on `v1.5.0` baseline (#72 + #74 + #76). Package **2.0.0**.

### 🎛️ UI & Regia
- **IT:** Tema **Studio Desk** polish UX + **default Regia** `studio-desk` (primo in picker; altri temi « (Legacy)»); meter MIDI note-on; card libreria; relaunch al cambio tema. Persistenza: `themeHost` già salvato conservato. (PR #77)
- **EN:** **Studio Desk** UX polish + **default Control Room** `studio-desk` (first in picker; other themes « (Legacy)»); MIDI note-on meters; library cards; relaunch on theme change. Persistence: existing saved `themeHost` kept. (PR #77)
- **IT:** Pulsante **Mostra in Libreria Locale** su ogni riga della Coda (cerca/scorre/evidenzia; file mancante → modale esistente). (PR #79)
- **EN:** **Show in Local Library** control on each Queue row (search/scroll/highlight; missing file → existing modal). (PR #79)
- **IT:** Badge velocità/tonalità sul Palco in forma parentesi (`1.00x (103 BPM)`, `0 (D)`). (PR #78)
- **EN:** Stage speed/pitch badges in parentheses form (`1.00x (103 BPM)`, `0 (D)`). (PR #78)

### Fixed
- **IT:** Palco / Live sul secondo monitor (Stage posizionato sul display non primario); fallback CSS `#000`. (PR #78)
- **EN:** Stage / Live on secondary monitor (Stage placed on non-primary display); CSS `#000` fallback. (PR #78)
- **IT:** **Aggiorna Libreria** ricalcola flag «file mancante»; overlay DnD Library/Coda non resta bloccato. (PR #80)
- **EN:** **Refresh Library** re-checks missing-file flags; Library/Queue OS DnD overlays no longer stick. (PR #80)

### Changed
- App version **2.0.0** in `package.json` / lockfile / CHANGELOG / RELEASE_NOTES / Settings footer. (this release)

### Breaking Changes
- None (default theme change for new installs / fresh settings only; persisted `themeHost` preserved).

## [1.5.0] — Hot-paths + Studio Desk opt-in + Key/BPM UX — 2026-09-20

Overwrite of GitHub Release **v1.5.0** after PRs **#72** + **#74** + **#76** (same version; does **not** touch `v1.4.0` / `v1.3.0` / `v1.2.0` / `v1.1.0`). Builds on `v1.4.0` baseline. Package stays **1.5.0**.

### 🎛️ UI & Regia
- **IT:** Tema opt-in **Studio Desk** (`studio-desk`): layout Regia Studio (logo+menu, player, MIDI on-demand) e palette cyan/purple; i temi esistenti restano selezionabili e ripristinano la Regia classica. Default invariato (`dark-stage`). (PR #76)
- **EN:** Opt-in **Studio Desk** theme (`studio-desk`): Studio Regia layout (logo+menu, player, on-demand MIDI) and cyan/purple palette; existing themes stay selectable and restore classic Regia. Default unchanged (`dark-stage`). (PR #76)
- **IT:** Chip Key/BPM sempre visibili in Libreria, Coda, Regia e Palco (placeholder «—» se mancanti); etichetta **BPM** accanto al tempo; dialogo istanza singola «Software già in esecuzione» (+ EN/ES/FR). (PR #74)
- **EN:** Always-visible Key/BPM chips in Library, Queue, Control, and Stage (“—” placeholder when unknown); **BPM** unit beside tempo; single-instance dialog “Software already running” (+ IT/ES/FR). (PR #74)

### Fixed
- **IT/EN:** Key/BPM non più nascosti da rendering condizionale / overflow sulle sole tracce analizzate. (PR #74)

### ⚡ Performance & Concurrency
- **IT:** Dedup download via SQL mirato (`findLocalMediaDedupCandidates`) al posto di `getAllTracks()`; Guest Portal su FTS/`searchTracks` + lookup id; inflate ZIP asincrono (`inflateRaw`); yield FFT durante analisi Key/BPM; `pendingById` Map e Set `missingTrackIds` in UI. (PR #72)
- **EN:** Download dedup via targeted SQL (`findLocalMediaDedupCandidates`) instead of `getAllTracks()`; Guest Portal on FTS/`searchTracks` + id lookup; async ZIP inflate (`inflateRaw`); FFT yield during Key/BPM analysis; `pendingById` Map and UI `missingTrackIds` Set. (PR #72)

### 📦 Dependencies
- **IT/EN:** Removed unused `clsx`, `tailwind-merge`, `autoprefixer`, `postcss` (Tailwind v4 via `@tailwindcss/vite`). Lockfile regenerated. (PR #72)

### 🧹 Refactoring & Cleanup
- **IT/EN:** Surgical Map/Set indexing in download dedup; GuestServer callback contract updated (no full-catalog dump). No UI redesign; playback/AI/library contracts preserved. (PR #72)

### 🪵 Logging & Observability
- **IT:** Migrazione `console.*` → Logger strutturato (DownloadManager, ZipCdgCache, TrackAnalysis, AudioGraph, Library/Control/store, Signalsmith); DEBUG su `before-quit` e extract ZIP; maschera campi secret nel Logger. (PR #72)
- **EN:** Migrated `console.*` → structured Logger (DownloadManager, ZipCdgCache, TrackAnalysis, AudioGraph, Library/Control/store, Signalsmith); DEBUG on `before-quit` and ZIP extract; Logger sensitive-key masking. (PR #72)

### 🧪 Tests
- **IT/EN:** New source-lock suite for orphan deps, SQL dedup, guest FTS, async ZIP, FFT yield, logger masking (414 tests green). (PR #72)

### 📚 Documentation & AI Context
- **IT/EN:** README deps stack + AI Context hot-path notes; RELEASE_NOTES IT/EN for **v1.5.0**. (PR #72 + this release)

### Changed
- App version **1.5.0** in `package.json` / lockfile / CHANGELOG / RELEASE_NOTES / Settings footer. (this release)

### Breaking Changes
- None.

## [1.4.0] — Signalsmith Hi-Fi DSP + ZIP CD+G + AI WebGPU + Library Phase 2 — 2026-09-20

Overwrite of GitHub Release **v1.4.0** after PRs **#52**–**#70** (same version; does **not** touch `v1.3.0` / `v1.2.0` / `v1.1.0`). Builds on `v1.3.0` baseline. Package stays **1.4.0** (no 1.5.0).

### Added
- **Library Phase 2 (14k scale)** — Delta rescan (`fileMtimeMs`/`fileSizeBytes`), async `opendir` walk + `library:scan-progress`, FTS5 Local search, keyset `getTracksPage` so empty Local never IPC-dumps the full catalog. ZIP CD inspect deferred off the hot walk. (PR #70)
- **Signalsmith Stretch Hi-Fi pitch DSP (default)** — `SignalsmithPitchShifterNode` (thin `BungeePitchShifterNode` alias) wraps npm `signalsmith-stretch` (MIT AudioWorklet). Settings id `dspEngine: 'signalsmith'` (legacy `bungee` migrates). Tempo via media `playbackRate` + `preservesPitch`; pitch via `schedule({ semitones })`. Mute watchdog → dry pass-through + SoundTouch emergency. Notice: `public/workers/SIGNALSMITH_NOTICE.md`. Lab: `scripts/lab-signalsmith-pitch.js`. MIDI/KAR unchanged (SpessaSynth). (PR #66 / #70; supersedes Bungee Wasm from #52/#56/#60/#63)
- **Bungee default pitch/speed DSP** — *(historical #52 path; removed in #66)* Wasm AudioWorklet phase vocoder (`bungee_processor.js` + `bungee.wasm`, MPL-2.0). Settings `dspEngine: 'bungee' | 'soundtouch'` (default `bungee`). Control pitch UI ±8 / ±4. True bypass when pitch 0 && speed 1.00x. Silent fallback to SoundTouch if init fails. (PR #52)
- **Instrumental subtitles confirmation modal** — Clicking Scarica strumentale opens `InstrumentalSubtitlesModal` (title/artist + amber ASR warning) before download. Actions: with subtitles / instrumental only / cancel (Esc / outside). Optional remember → `instrumentalSubtitlesPolicy: 'ask' | 'always' | 'never'`. `DownloadOptions.includeSubtitles` opt-in; normal download unchanged. (PR #53)
- **Native `.zip` CD+G karaoke packs** — Library scan/import discovers ZIP archives that contain an MP3/WAV + `.cdg` pair (Central Directory inspect). Playback extracts on demand to `userData/temp/zip_cache/<trackId>/`, serves via `karaoke://local/`, and cleans up on dequeue / app quit. Title/artist from the ZIP filename. (PR #54)
- **Key + BPM detection** — Catalog columns `initialKey` / `initialBpm`; async chromagram/onset analysis (MIDI tempo + key-signature meta; audio via FFmpeg PCM). Regia pitch/speed pills show live `base→result` / `bpm→eff` beside existing ±/reset controls (label-only fallback when unknown). Shared helpers in `musicalKeys.ts` (`transposeKey`, `effectiveBpm`). (PR #54)
- **AI GPU-First** — Settings → Library & Download: `aiEnableGpu` (default on) + live GPU badge (green name / amber CPU multithread). IPC `system:get-gpu-status`. ORT providers `webgpu`→`wasm` when enabled+supported; else WASM + `aiCpuThreads`. (PR #55)
- **HTDemucs advanced settings** — When Download Instrumental method is HTDemucs: `demucsShifts` (0|1|2), `demucsSegmentSize` (5–20 s), `demucsOverlap` (0.10–0.50). Payload omitted for MDX (and vice versa). (PR #55)
- **`scripts/verify-ai-options-pipeline.js`** — GPU providers, threads, MDX/Demucs payload separation, coerce Roformer/DSP → Karaoke 2, locale Basic Algorithm strings; wired into `npm test`. (PR #55)
- **Safety-First modularization** — ControlWindow hooks (`useControlPlayback`, `useKeyboardShortcuts`) + `PlayerDeckControls` + `QueueList`; SettingsModal per-tab components; library list windowed virtualization for 16k+ catalogs; dual-audience TSDoc on new exports. (PR #57)
- **AI worker WebGPU telemetry + honest WASM UI** — Instrumental AI reports actual `ortBackend` (`webgpu`|`wasm`) + `ortFallbackReason` to logs/progress (no silent WASM fallback). Stderr parse for ORT `webgpu` / `backend not found`. Diagnostic `scripts/probe-worker-webgpu.js`. Shared `aiWorkerWebGpu` probe skips WebGPU when `navigator.gpu` is missing in `utilityProcess`. Settings GPU badge stays amber WASM when the AI worker cannot host WebGPU (hardware GPU name shown as note only — never false “GPU active”). (PR #60)
- **Settings: Download Instrumental subtitles policy** — Library & Download exposes `instrumentalSubtitlesPolicy` (`ask` / `always` / `never`), same meaning as the modal “Remember my choice”; operators can change or clear the remembered preference later without redesign. (PR #61)
- **Hidden Renderer WebGPU for Instrumental AI** — When Settings GPU is on and `requestAdapter()` succeeds, ORT WebGPU runs in a Hidden BrowserWindow (`workerKind=hidden-renderer`); otherwise existing `utilityProcess` WASM + `aiCpuThreads`. Probe HTML under `userData` (asar-safe); live adapter probe (not sticky snapshot). Settings badge green only when Hidden Renderer adapter OK. (PR #63)
- **Large-library DnD + search hot paths** — Benchmark-first (`scripts/benchmark-large-library.js`) Set-based Library drop dedup, `addToQueueBatch`, scanner `dirCache`, `queuedTrackIds` Set, `titleNorm`/`artistNorm` indexes + `searchTracks`, `getTracksByLocalPaths` / `getTracksMissingThumbnails`, `library:track-updated` thumb backfill (no full-catalog storm). Targets 10k–50k catalogs without UI freeze. (PR #64)
- **AI WebGPU `/all` + Hidden Renderer → utilityProcess fallback** — Import `onnxruntime-web/all` so Electron registers the WebGPU EP. Hidden Renderer never runs in-process multithreaded WASM after WebGPU failure; posts `gpu-fallback-requested` and main re-routes the job to `utilityProcess` (native WASM threads, no SAB deadlock). (PR #66)
- **App quit cleanup + WebGPU device/session watchdog** — Control close: Stage → dispose Hidden Renderer → cancel downloads/search → `app.quit()`. `before-quit`: same dispose + guestServer/temp/zip/`db.close()`. Probe requires `requestAdapter` + `requestDevice` (5s race). 15s watchdog on WebGPU `InferenceSession.create` (MDX + HTDemucs) → `GpuFallbackRequestedError` → utilityProcess WASM. WebGPU uses JSEP `wasmPaths` only (never CPU `wasmBinary`). (PR #68)

### Changed
- **DSP Settings id `signalsmith`** — Legacy `bungee` migrates via `coerceDspPitchEngine` (no settings wipe). `SignalsmithPitchShifterNode` replaces Bungee naming; thin alias kept. (PR #70)
- SoundTouch WSOLA remains selectable as emergency/light engine (hard ±4 ST); no longer the sole media pitch path. (PR #52 / #66)
- README / RELEASE_NOTES attribution for Signalsmith (MIT) + `public/workers/SIGNALSMITH_NOTICE.md` (replaces Bungee MPL notice / Wasm assets removed in #66). (PR #52 → #66)
- **yt-dlp instrumental `--sub-langs`** — Extended from `.*-orig` to `.*-orig,default` (still no bare `all`; 429-safe). Auto-subs flags only when `instrumental && includeSubtitles === true`. (PR #53)
- **Download Instrumental method selector** — AI only: `aiMdxKaraoke2` | `aiHtDemucs` (default Karaoke 2). Removed DSP and BS-Roformer from the download Settings UI. Live Regia vocal remover DSP modes unchanged. (PR #55)
- **Experimental → Basic Algorithm** — Live vocal remover labels in it/en/es/fr (`Algoritmo Base` / `Basic Algorithm` / `Algoritmo Básico` / `Algorithme de Base`); removed Experimental tags from stable HTDemucs blurbs. (PR #55)
- Granular Zustand selectors in extracted Control hooks/components; AudioGraphManager.dispose disconnects Web Audio nodes before `AudioContext.close`; user manuals (it/en/es/fr) chapter parity for OS DnD import, recursive library scan, Bungee/SoundTouch DSP, AppImage SoundFont seeding. (PR #57)
- **Settings AI layout** — Library & Download: GPU card is toggle + badge only; AI instrumental CPU cores live in a sibling CPU card; MDX `mdxEnableOrt` (ONNX Runtime CPU acceleration) grouped into that CPU card (MDX-only visibility unchanged). No settings key / IPC / default changes. (PR #59)
- MDX/HTDemucs try WebGPU-only then WASM (avoids ORT silently stripping webgpu from a combined EP list). InstrumentalProcessor/AiSeparator no longer log `ortNumThreads: 1` when threads are unresolved/null. `probeGpuStatus.isSupported` means Hidden Renderer / worker ORT WebGPU capability (not Chromium hardware presence alone). (PR #60 / #63 / #68)
- Default Hi-Fi engine is **Signalsmith Stretch**; SoundTouch labeled emergency/light in Settings (it/en/es/fr). Removed `bungee_processor.js` / `bungee.wasm` / `BUNGEE_NOTICE.md`. (PR #66)
- App version **1.4.0** in `package.json` / lockfile / CHANGELOG / RELEASE_NOTES / Settings footer. (this release)

### Fixed
- **Signalsmith → SoundTouch pitch bounds** — Fallback / manual SoundTouch clamps UI + live pitch/speed to ±4 ST / 0.75–1.25×; shortcuts honor engine range; Settings syncs via fallback handler. (PR #70)
- **WebGPU → WASM CPU threads** — UtilityProcess re-route reasserts Settings `aiCpuThreads` (`resolveAiCpuThreads`); logs/badge show effective WASM thread count. (PR #70)
- **WebGPU hardware bind + Signalsmith worklet load** — Pre-import `ort.all.bundle.min.mjs` in Hidden Renderer; JSEP `wasmPaths` wasm-only + `powerPreference: 'high-performance'`; Chromium WebGPU flags; static `signalsmith_processor.js` + `ensureWorkletModuleLoaded`; utilityProcess `location.origin` banner. (`ae0135d`)
- **Orphan processes after closing Regia** — Hidden Renderer stayed open so `window-all-closed` / `before-quit` never ran (guestServer + GPU helpers lingered). Control `closed` now disposes Hidden Renderer and calls `app.quit()`. (PR #68)
- **Indefinite freeze on “Creating ORT session (WebGPU)”** — Adapter-only probe was a false positive; `InferenceSession.create` had no timeout; embedding CPU `wasmBinary` broke JSEP. Fixed via `requestDevice` probe, 15s create watchdog → utilityProcess WASM, and JSEP-only `wasmPaths` on WebGPU. (PR #68)
- **Bungee pitch + time-stretch no-op** — *(historical #56; Wasm path removed in #66)* AudioWorklet processor: drop `export default`, Emscripten `ENVIRONMENT_IS_WORKER` detects `AudioWorkletGlobalScope`. `BungeePitchShifterNode.create` waits for Wasm `initialized` (timeout → SoundTouch). Graph re-applies pitch **and** speed on wire; Bungee keeps `HTMLMediaElement.playbackRate = 1.0` (WASM owns tempo, no double rate / chipmunk); SoundTouch still uses element rate. Bypass exits for pitch≠0 **or** speed≠1.0. (PR #56)
- **Per-engine speed UI matrix** — Hi-Fi (`bungee` id) Control 0.50–1.50 (absolute 0.50–2.00); SoundTouch Control 0.75–1.25 (absolute 0.50–1.50). `getSpeedRangeForEngine` / `clampSpeedForEngine`; engine switch re-clamps (e.g. 0.60→0.75). (PR #56 / #66)
- **Bungee `BungeeModule._malloc is not a function`** — *(historical #60; Wasm path removed in #66)* Emscripten MODULARIZE locals (`_malloc` / `HEAPF32`) mirrored onto the Module object. (PR #60)
- **Bungee negative-pitch mute / grain drop** — *(historical #63 FIFO; superseded by Signalsmith in #66)* 8192-frame scratch + stereo output FIFO. (PR #63)
- **Pitch mute on negative semitones** — Replaced broken Bungee Wasm Stretcher with Signalsmith Stretch; mute watchdog auto-falls back to SoundTouch without stopping playback. (PR #66)
- **AI WebGPU missing / WASM freeze in Hidden Renderer** — Bare `onnxruntime-web` resolved to `ort.node.min.js` (no WebGPU EP); after failure, in-process multithreaded WASM deadlocked without COI. Fixed via `onnxruntime-web/all` + utilityProcess re-route. (PR #66)
- **Large-library UI freeze on OS DnD / Local search** — O(N×M) drop dedup, full-catalog import path lookup, accent search without norm indexes, analysis `queue.some`, and uncached scanner readdir replaced with Set/`WHERE IN`/norm indexes/`dirCache` hot paths (25k-safe benchmarks). (PR #64)

### Breaking Changes
- Persisted Download Instrumental methods that were DSP or `aiBsRoformer` coerce to `aiMdxKaraoke2`. (PR #55)
- Missing `dspEngine` in persisted settings coerces to `signalsmith`; legacy `bungee` migrates to `signalsmith`; missing `instrumentalSubtitlesPolicy` coerces to `ask`. (PR #52 / #53 / #70)

## [1.3.0] — Startup maximize / Stage launch / AI CPU cores / Settings layout — 2026-09-19

Code version bump to **1.3.0** (draft PR — **no GitHub release tag until Luca Si**). Builds on `v1.2.0` baseline.

### Added
- **Maximize Regia on launch** — `autoMaximizeControlOnLaunch` (default `true`) calls `BrowserWindow.maximize()` on Control (not exclusive fullscreen). Prefs mirrored to `userData/launch-prefs.json` for boot before Control hydrates. (this PR)
- **Stage on/off at launch** — `autoOpenStageOnLaunch` (default `true`); when false, skips `createStageWindow` at startup. Reopen via **P** / **F2**, header button, `window:reopen-stage`, or alias `stage:open`. (this PR)
- **AI CPU cores (Download Instrumental)** — `aiCpuThreads: number | null` (`null` = all detected cores). Settings → Library & Download: available-core count, slider + numeric 1..N, reset-to-max. ORT `numThreads` clamped; `simd = true`; providers `webgpu`→`wasm` fallback. (this PR)

### Changed
- **SettingsModal layout** — `max-w-5xl` / `h-[88vh]`, left sidebar ~220px, content grids; footer shows **v1.3.0**. (this PR)
- **Instrumental + MDX + AI cores** moved from Audio → **Library & Download** (under download storage). Audio keeps SoundFont, CUE/Master, A/V sync, live Rimozione Vocale DSP, normalization, auto-advance. (this PR)
- App version **1.3.0** in `package.json` / lockfile / CHANGELOG / RELEASE_NOTES / Settings footer. (this PR)

### Fixed
- None.

### Breaking Changes
- None (persisted settings: missing `aiCpuThreads` → all cores; missing launch flags → true).

## [1.2.0] — Drag & Drop, scan, SoundFont, missing files, yt-dlp `.*-orig` — 2026-09-18

Overwrite of GitHub Release `v1.2.0` after PRs **#48** + **#49** (on top of batch #40–#44 + #46–#47; #45 skipped). Same version number; does **not** touch `v1.1.0`.

### Added
- **Missing local media handling** — IPC `library:check-file-exists` → `{ exists, path }` (preload `checkFileExists` → boolean). Library enqueue and Control play/jump/auto-advance probe local paths before AudioGraph/`<video>`; on miss: pause/reset, mark `missingTrackIds` (rose-500/70 + FileX/AlertCircle), open `MissingFileModal` with **Elimina** / **Lascia in elenco**. Mid-play USB unplug / deleted file opens the same modal via `<video onError>`. Never auto-deletes catalog/queue. Remote/YouTube without `localFilePath` and empty/web URLs skip fs. (PR #49)
- **OS filesystem Drag & Drop import** — Drop karaoke media onto Local Library (catalog) or Control queue (catalog + enqueue). Formats: `.mp4`/`.webm`/`.mkv`/`.avi`, `.mp3`+`.cdg`, `.mid`/`.kar`. IPC `library:import-files`, preload `library.importFiles` + `webUtils.getPathForFile`, batch SQLite transaction for multi-file, video thumbnails with yields between files. Overlay only when `dataTransfer.types` includes `Files` (queue reorder unchanged). (PR #47)
- **SoundFont dropdown** — Settings → Audio lists bundled/present banks; **Altro…** opens a file picker for an external `.sf2` / `.sf3`. Selection persists in `midiSoundFontPath` and loads via existing AudioGraphManager / SpessaSynth path (scheduler / latencyHint unchanged). (PR #44)
- **Critical domain invariants source-lock** — `scripts/verify-critical-invariants.js` (pitch-0 SoundTouch bypass, volume², AI MessageEvent unwrap, SIAE ≥120s, queue_cache-only GC, SpessaSynth 5 ms + `latencyHint: 'playback'`, ASAR unpack for `better-sqlite3` / `ffmpeg-static`); wired into `npm test` together with `verify-ai-vocal-path.js`. (PR #41)
- **README AI Context & Critical Invariants** — dual-audience block (human + agents) documenting frozen IPC/Zustand/SQLite contracts and the six absolute guardrails; expanded library citation table. (PR #41)

### Changed
- **Large library scan latency** — Folder scan batch-upserts tracks in one SQLite transaction (prepared statements reused) and no longer runs sync FFmpeg per video on the main thread. Cached/DB thumbnails are reused; missing thumbs generate asynchronously via `execFile` and refresh Local via existing `library:reindexed`. Single-file `download:save-to-library` still generates a sync thumb. IPC contracts unchanged. (PR #46)
- **Library / Web search** — Removed the “Cantante assegnato…” preselect field. Singer assignment happens only in the add-to-queue modal (enqueue / assign). Regia theme chrome unchanged. (PR #43)
- **Safety-First documentation pass (slice 1)** — high-density Why/TSDoc on hot audio, store GC, DownloadManager delete guard, AI worker unwrap, and preload Watchlist surfaces. No IPC / Zustand / SQLite schema / Control↔Stage sync behavior changes. (PR #41)
- **Download completed overlay** — Removed the green dismissible Library overlay badge; completion / errors remain in the header Downloads menu. (PR #42)

### Fixed
- **Download Instrumental yt-dlp HTTP 429** — `--sub-langs all,-live_chat` requested ~130 subtitle languages and YouTube rate-limited the whole download. Use `.*-orig` (original-language auto-subs only; valid Python regex — not bare `*-orig`). (PR #48)
- **AppImage SoundFont path** — Bundled `GeneralUser-GS.sf2` is seeded to `<userData>/soundfonts/` (like ORT/yt-dlp). Persisted `/tmp/.mount_*` AppImage paths are treated as ephemeral and re-resolved on startup so `karaoke://local` no longer 404s. Packaging: top-level `extraResources` ships `public/soundfonts` + `public/ort` **once** (platform blocks only add `bin/` — avoids electron-builder EEXIST/EBUSY double-link). (PR #44)
- **yt-dlp `--sub-langs` invalid regex** — Replaced `en.*,it.*,es.*,fr.*,*-orig` with a valid selector; later tightened to `.*-orig` (PR #48). Log non-zero exit / spawn failures to the structured Logger as well as the Download panel. (PR #40)

### Breaking Changes
- None.

## [1.1.0] — yt-dlp error -1 Download Instrumental (refresh) — 2026-09-18

Overwrite of GitHub Release `v1.1.0` after PR #39 (opaque yt-dlp exit `-1` / relative `-o` staging for Download Instrumental).

### Fixed
- **Download Instrumental yt-dlp “error code -1”** — spawn OS failures (libuv negated errno; EPERM → `-1`) were overwritten by the `close` handler’s opaque message. Preserve the real spawn error; surface yt-dlp `ERROR:` lines on non-zero exits. Use a **relative** `-o` template (`{downloadId}.%(ext)s`) with existing `cwd=userData/temp` (same staging files / AI handoff; no YouTube title in the template).

## [1.1.0] — MDX advanced ETA settings + revert Indigo Regia (refresh) — 2026-09-18

Overwrite of GitHub Release `v1.1.0` after PR #38 (revert Indigo Regia / assigned-singer UX from #36) + PR #35 (UVR-MDX-NET advanced ETA settings for Download Instrumental).

### Added
- **UVR-MDX-NET advanced ETA settings** — When Download Instrumental method is UVR-MDX-NET Karaoke 2 (`aiMdxKaraoke2`), Settings → Audio shows **Impostazioni Avanzate UVR-MDX-NET (Ottimizzazione ETA)** with segment size (default 256), fractional overlap (default 0.25 → `mdxStepSamples`), and an honest ORT WASM CPU acceleration toggle (graph opts + SIMD; ORT remains required). Knobs persist in AppSettings and are omitted from the AI worker payload for Demucs / Roformer / DSP.

### Changed
- **MDX demix hop** — Runtime overlap is the Settings fraction (not hardcoded UVR “Default” `chunk_size - n_fft`); UVR Default remains available via `mdxStepSamples('default')` for geometry helpers / exports.
- **UI** — Reverted Dark Stage Indigo Regia chrome and Library/Web assigned-singer preselect removal (PR #36 via #38).

### Fixed
- None for this change set.

### Breaking Changes
- None.
## [1.1.0] — Stop web search + AI worker MessageEvent IPC (refresh) — 2026-09-18

Overwrite of GitHub Release `v1.1.0` after PR #32 (Interrompi ricerca / cancel stuck YouTube web search) + PR #33 (utilityProcess parentPort MessageEvent unwrap so Instrumental AI `separate` runs).

### Fixed
- **Web search stuck on “Ricerca in corso…”** — no way to recover without restarting. Added **Stop search** (IT/EN/ES/FR): IPC cancel kills the in-flight yt-dlp process tree, clears loading / load-more UI, and ignores late results; a new search aborts any previous child.
- **Instrumental AI silent no-op after ready ping** — child `parentPort.on('message')` receives Electron `{ data, ports }`, not the bare `{ type:'separate', … }` payload, so the worker ignored jobs (`lastPhase: null`, false `ort_silence_timeout`). Unwrap MessageEvent `.data` (bare payloads still work for fork fallback); log worker stdio; lazy-import demucs for HTDemucs only.

## [1.1.0] — Recursive library scan + UVR Default AI chunking (refresh) — 2026-09-18

Overwrite of GitHub Release `v1.1.0` after PR #30 (recursive library subfolder scan) + PR #31 (UVR-aligned MDX chunking / ORT keep-alive).

### Fixed
- **Instrumental AI stuck → timeout** — UVR-MDX Karaoke 2 now uses UVR GUI **Default** overlap (`step = chunk_size - n_fft`) with zero-pad/trim/Hann OLA instead of ~50% triangular windows (~2× fewer ORT runs). Parent keep-alive + 45 min ORT-silence ceiling avoid false idle kills while WASM blocks IPC during `session.run`. Clearer stall/timeout logs; FFT scratch lanes + plan warm-up.
- **Library scan misses subfolders** — Refresh Library / startup reindex and download “already on disk” matching now walk all relative subdirectories under `libraryPath` (same audio/video / Instrumental / incomplete-file filters; path-based ids avoid double-count).

## [1.1.0] — AI extract race + web delete sync + download warnings (refresh) — 2026-09-17

Overwrite of GitHub Release `v1.1.0` after PR #27 (Instrumental AI worker ready race) + PR #28 (Web search after library delete) + PR #29 (manual download warnings in Downloads menu).

### Fixed
- **Instrumental AI extract WAV never written** — parent waited a fixed 50ms before posting `separate`; ORT import often took longer, so the utility worker missed the job and never wrote `{id}.instrumental.extract.wav`. Now gates on the worker ready ping, verifies the output WAV, and uses instrumental method coerce.
- **Web search still “in library” after delete** — deleting a track cleared the DB/file and Local list, but Web results kept the post-download `local_library` patch, so only Delete showed. Delete now reverts matching web rows (YouTube id / path / `${ytId}_` filename) back to `youtube` so Download (+ Instrumental) reappear without restart or re-search.
- **Manual download warnings outside Downloads menu** — `alreadyLocal` and in-flight download errors toasted outside the header menu; they now render on Downloads rows (amber, auto-open) like Instrumental phase / queued labels.

## [1.1.0] — AI instrumental debug logs + Actions Node 24 (refresh) — 2026-09-17

Overwrite of GitHub Release `v1.1.0` after PR #25 (Actions Node 24) + PR #26 (Instrumental AI debug / WAV naming).

### Fixed
- **Instrumental extract WAV naming** — demux extract is `{id}.extract.wav` from the source MP4 stem (not `{id}.instrumental.extract.wav`); AI output remains `{id}.instrumental.extract.wav`; per-`downloadId` temp cleanup covers source MP4 + both WAVs.

### Changed
- **Instrumental AI debug logging** — richer `debug`-level stages/fields across extract, model ensure, ORT separate, remux, and cleanup (no secrets).
- **GitHub Actions Node 24** — `actions/checkout`, `setup-node`, `upload-artifact` bumped to Node 24-compatible majors; app `node-version` stays 20.

## [1.1.0] — Instrumental download staging under userData/temp (refresh) — 2026-09-17

Overwrite of GitHub Release `v1.1.0` after PR #24 (reliable yt-dlp original staging before Instrumental AI).

### Fixed
- **Download Instrumental skipped AI / “original never downloaded”** — yt-dlp always staged under `userData/temp` (not the library folder), but Destination/Merger parsing could miss the final muxed MP4 (relative paths, unquoted Merger, format-fragment hints). Instrumental then completed without AI. Staging helpers now prefer `${downloadId}.mp4`, ignore `.f###`/`.part` sidecars, and fail clearly when the original is missing. Remux still lands as `*.instrumental.mp4` then library `(Instrumental)`.

## [1.1.0] — Local media path `//home/...` + SoundFont preference (refresh) — 2026-09-17

Overwrite of GitHub Release `v1.1.0` after PR #23 (`karaoke://local` path normalization + SoundFont candidate order).

### Fixed
- **Local media path `//home/...` (Linux AppImage)** — `karaoke://local/${encodeURIComponent('/abs/...')}` decoded to a double-leading-slash path; POSIX treats `//` as implementation-defined so `existsSync` failed and Chromium reported `DEMUXER_ERROR_COULD_NOT_OPEN`. Shared `resolveKaraokeLocalFilePath` now keeps a single leading slash on POSIX and still strips `/C:/` (and UNC) correctly on Windows. Unicode filenames (å, ò, …) round-trip via `encodeURIComponent` unchanged. Instrumental downloads already register `uri` from the same `destinationPath` written to disk; they now share `buildKaraokeLocalUri`.
- **Bundled SoundFont preference** — prefer `resources/soundfonts/` (extraResources, outside asar) before `app.getAppPath()` asar candidates so MIDI SF2 loads via `karaoke://local` on packaged builds.

## [1.1.0] — AI 45% progress + YouTube load more + clear downloads (refresh) — 2026-09-17

Overwrite of GitHub Release `v1.1.0` after PR #22 (Instrumental AI progress, YouTube pagination, Download clear-all).

### Fixed
- **Instrumental AI stuck at ~45% (“Rimozione voce”)** — phase-aware monotonic progress (no snap-back after model load); intra-chunk STFT/ORT heartbeats; cached Bluestein FFT plans for UVR MDX `n_fft=5120`; safer ONNX/WASM `ArrayBuffer` copies; idle watchdog 20 min.

### Added
- **YouTube “Carica altri video”** — Load more pagination in Web search (`ytsearch` + playlist window).
- **Download menu — Pulisci coda** — clear list and cancel all in-flight/queued downloads (with confirm when active).

## [1.1.0] — Download speed/ETA + instrumental AI timeout (refresh) — 2026-09-17

Overwrite of GitHub Release `v1.1.0` after PR #21 (speed/ETA parsing + Instrumental AI timeout hardening).

### Fixed
- **Download menu speed + ETA** — yt-dlp `--progress-template` `download:` is a *type key*, not output text; progress lines never matched the parser. Template now emits a `KLSPROG|` marker, forces `--progress`, and the Download menu shows speed + remaining time.
- **Instrumental AI “Rimozione voce” timeout** — hard timeout now scales with track length; idle watchdog resets on progress heartbeats; ORT WASM is loaded via in-memory `wasmBinary` in the utility worker (avoids file:// fetch hangs). Conversion ETA updates during AI separation. Cancel unchanged; models still update only if newer under `userData/models`.

## [1.1.0] — Settings split + download cancel + AI Instrumental (refresh) — 2026-09-17

Overwrite of GitHub Release `v1.1.0` after settings split (live DSP vs Instrumental AI), abortable download cancel, and MDX UVR low-bin align (PR #19 + #20).

### Fixed
- **Download cancel** — interrupt from the Download menu now aborts yt-dlp (process tree), instrumental ffmpeg, model download, and AI utility workers; UI clears for traditional and instrumental jobs.
- **MDX Karaoke 2** — zero lowest 3 STFT bins before ONNX (matches UVR `separate.py`), improving low-end behavior.

### Changed
- **Settings split**: live Rimozione Vocale dropdown is algorithmic-only; **Download Instrumental Method** is a separate setting (AI + DSP). Default instrumental method is UVR-MDX Karaoke 2. AI never drives the live `V` button.

### Added
- **Download Instrumental — offline AI vocal removal** (Settings: UVR-MDX Karaoke 2 / HTDemucs / BS-Roformer). Models persist under `userData/models/` and update only when missing, corrupt, or catalog URL/SHA/version is newer. Live Rimozione Vocale stays algorithmic (no Separazione dual-stem).
- **Download menu** (header, left of Settings) for active/queued progress; removed alert-style list above library rows.
- **Max simultaneous downloads** setting (shared pool for normal + instrumental).
- Non-blocking toast warning when starting Download Instrumental (longer / heavier than a normal download).
- `scripts/verify-ai-vocal-path.js` — automated AI routing + abort check for Download Instrumental.

## [1.1.0] — Algorithmic vocal remover + Download Instrumental (refresh) — 2026-09-16

## [1.1.0] — On-demand dual-stem vocal remover (refresh) — 2026-09-16

Overwrite of GitHub Release `v1.1.0` after on-demand dual-stem mixer + vocal-remover no-op fix.

### Added
- **On-demand MP4 dual-stem mixer** — AI vocal remover stays idle until toggle/fader engage (`NATIVE_AUDIO` → `EXTRACTING_AND_SEPARATING` → `DUAL_STEM_ACTIVE`). SHA-256 disk cache (`userData/dual-stem-cache/<hash>/stem_instrumental.wav` + `stem_vocals.wav`). Video muted while dual-stem active; video is clock master; Control fader = guide-vocal level.

### Fixed
- **Vocal remover no-op (voice stays after model ready)** — dry→wet / algorithmic enable GainNode ramps now call `setValueAtTime` before `linearRamp` (Chromium otherwise leaves dry at 1). Video/muxed karaoke tracks demux via ffmpeg to PCM WAV under `userData/vocal-audio-cache` before AI separation so `decodeAudioData` is not fed a video container.
- **AI vocal remover UI freeze during playback** — enabling offline AI (MDX/ORT) no longer blocks the Electron main or renderer UI thread. MDX STFT+inference runs in a Web Worker (with event-loop yields as fallback); model integrity uses streaming async I/O; ONNX weights are fetched via `karaoke://models/` from `<userData>/models/` (not giant sync IPC / Temp). When AI cannot produce a stem, toast + **algorithmic DSP fallback** keeps the toggle useful.

---

## [1.1.0] — ORT WASM userData + MDX durability (refresh) — 2026-09-16

Overwrite of GitHub Release `v1.1.0` after ORT WASM Temp-path fix + durable model installs.

### Fixed
- **ORT WASM backend on Windows Electron** — onnxruntime-web no longer loads `.mjs`/`.wasm` from OS Temp / ephemeral `file://` blobs (fix for `no available backend found` / `wasm-simd-threaded.jsep.mjs`). Assets are seeded once into `<userData>/ort/` (like yt-dlp under `bin/`) and served via `karaoke://ort/`; refresh only when missing, size-mismatched, or packaged source newer. Clearer toast when the WASM backend still fails.
- **Offline AI models durability** — MDX/HTDemucs/BS-Roformer stay under `<userData>/models/` with sibling `.download` staging (not OS temp as final home); sidecar `.meta.json` skips re-download unless missing, corrupt, or catalog URL/SHA newer.

---

## [1.1.0] — Web preview unmute + archive thumbs (refresh) — 2026-09-14

Overwrite of GitHub Release `v1.1.0` after web-search YouTube unmute confirm + auto-archive thumbnail reindex.

### Added
- **Same-device unmute confirm on YouTube web preview** — embedded YouTube / Web-search Pre-Ascolto uses the same themed confirm modal as local video/audio/MIDI when CUE === Main Output

### Fixed
- **Auto-archive → Local thumbnail** — after YouTube download + save to library, full Local reindex (`scanFolder` + ffmpeg cover) runs **before** enqueue so the new track shows the correct thumbnail without manual “Aggiorna libreria”; `save-to-library` also generates the thumb on upsert

---

## [1.1.0] — Icons + YouTube auto-archive queue (refresh) — 2026-09-13

Overwrite of GitHub Release `v1.1.0` after packaging icon + YouTube queue/archive fix.

### Fixed
- **YouTube → queue with auto-archive** — waits for successful download + library archive, refreshes/reindexes Local, then enqueues the **local library file** (no broken remote/temp pointer; failure shows an error and does not leave a non-playable queue item)
- Playback reloads when a queued track’s local path is promoted (temp/cache → permanent library)

### Changed
- **Official logo as app icon** everywhere in packaging: `build/icon.png`, Windows `build/icon.ico`, Linux `build/icons/{size}x{size}.png`, macOS `build/icon.png` (electron-builder → `.icns`); favicons refreshed from `public/logo.png`
- Regenerator: `npm run generate-icons` (`scripts/generate-icons.js`)

---

## [1.1.0] — Refresh (PR #3) — 2026-09-13

Overwrite of GitHub Release `v1.1.0` after merge of `cursor/preascolto-preview-fix-855c`.

### Added
- **Algorithmic Vocal Remover (Experimental)** — real-time classical mid/side DSP (`centerCancelBassKeep`, `centerCancel`, `softMid`); Settings → Audio algorithm dropdown; Control button labeled *(Sperimentale)/(Experimental)*
- **Pre-Ascolto themed preview** — Library headphones opens Settings-styled modal; audio on CUE device; mute/volume via embedded player; same-device unmute warning; works for video / audio-only / MIDI
- **Library delete** — themed confirm modal; SQLite catalog removal; disk delete only for permanent files under `libraryPath` (never queue_cache / temp / incomplete)
- Stage per-message backgrounds (color/image) while overlays are visible
- Settings → Shortcuts parity with **?** / F1 help inventory
- Scoped Library / Web search (separate query & results per sub-tab)
- Stage playback-speed badge (`showSpeedOnStage`)

### Changed
- Vocal removal path is **algorithmic Web Audio only** (no model download, no offline stem separation)
- Pre-Ascolto no longer toggles legacy CUE play/stop as a side effect of opening preview
- Pitch shifter ScriptProcessor stays disconnected at 0 semitones (true bypass)

### Removed
- Demucs / HTDemucs / ONNX neural vocal-separation path (`demucs-web`, `onnxruntime-web`, model IPC, stem cache)

### Fixed
- Choppy / no-op vocal remover behavior by wiring a continuous native AudioNode graph (no main-thread ML)

---

## [1.1.0] — Phases 1–6 pipeline (2026-09-13)

Shipped from PR #1 (`cursor/phase-1-portability-ytdlp-855c`), later refreshed by PR #3 (see above).

### Added
- Per-message Stage background (color/image) while overlay messages are visible.

#### Architecture & portability (Phase 1)
- Portable resolution of managed binaries under Electron `userData` (`<app_userData>/bin/`) for yt-dlp and helpers
- Durable yt-dlp bootstrap / integrity checks without hardcoded user-home paths
- Cross-platform binary layout under `bin/{linux,win,mac}` packaged as resources

#### Core storage (Phase 2)
- Required configurable `libraryPath` (no silent fallback into `userData/library`)
- Persistent `queue_cache` for web downloads when auto-archive is off (survives restart while queued)
- Download deduplication via `findExistingLocalMedia` before network I/O
- Single-instance lock (`requestSingleInstanceLock`) focusing the existing Control window
- Fair Queue enabled by default (`enableFairQueue: true`)
- Queue-cache GC on dequeue / clear queue

#### Audio & playback (Phase 3)
- Real-time algorithmic mid/side vocal reduction (Experimental) — superseded any earlier ML/Demucs experiments
- Perceptual master volume curve `gain = volume²`
- Non-blocking toasts / non-modal native dialogs so Web Audio is not suspended by UI chrome
- Auto-advance **OFF** by default (`autoAdvanceNext: false`) with configurable `transitionPauseSec` (default 3s)
- SIAE history gate: natural end **or** ≥ 120s playback, ISO timestamps, duplicate protection

#### UI/UX (Phase 4)
- Stage ready handshake (fonts / stylesheets / double `requestAnimationFrame`) before reveal
- Stage semitone badge for `+N` / `-N` / `0` with `showPitchOnStage` setting toggle
- YouTube preview embed hardened against error 153 (`youtube-nocookie`, `enablejsapi`, `origin`, `playsinline`, `referrerPolicy`)
- Reactive local library search; dismissible **Download completato** badge
- Right tabs kept mounted (CSS hide) so downloads/search/scroll persist
- Settings thematic tabs (Generale, Libreria & Download, Audio & Riproduzione, Schermo Stage, Scorciatoie) + instant search
- Live shortcuts with register/cleanup; exact hint **Doppio click o Play per avviare**

#### Performance & tests (Phase 5)
- Algorithmic vocal-remover graph with enable crossfade; no stem LRU / ONNX cache
- MIDI voice-release timeout cancellation on `AudioGraphManager.dispose`
- SQLite `searchTracks` + indexes exposed over IPC (`db:search-tracks`)
- Holistic automated suite (Suite 7 rewritten for algorithmic vocal remover)

#### Documentation (Phase 6)
- Exhaustive Italian `USER_MANUAL.md` + `USER_MANUAL_it.md`
- Localized manuals: `USER_MANUAL_en.md`, `USER_MANUAL_es.md`, `USER_MANUAL_fr.md`
- README documentation links (top + Docs section) and `<userData>/bin/` note
- This `CHANGELOG.md`

### Changed
- Settings UI reorganized into searchable thematic tabs without removing options
- First-run library dialogs are parent-less (non-modal) to protect live playback
- Stage pitch badge visibility policy: always show when toggle is on (including `0`)

### Fixed
- Intermittent Stage CSS/string mount before video show
- YouTube iframe preview error 153
- Download “in progress” sticky state after completion
- Orphan MIDI `setTimeout` callbacks after audio graph dispose

### Defaults (operator-facing)

| Setting | Default |
| --- | --- |
| `enableFairQueue` | `true` |
| `autoAdvanceNext` | `false` |
| `transitionPauseSec` | `3` |
| `autoArchiveWebTracks` | `true` |
| `showPitchOnStage` | `true` |
| SIAE log threshold | ≥ 120s or natural end |

### Fixed (follow-up)
- YouTube preview Error 153: Electron Referer injection + shared embed URL builder
- Duplicate local-library rows when queuing from web search (stable YouTube id upsert + scan dedupe)
- Incomplete / in-progress downloads no longer indexed as finished library tracks

### Added (follow-up)
- Stage playback-speed badge toggle (`showSpeedOnStage`), mirroring pitch badge
- PayPal support banner pinned above Settings search (visible on all tabs)

---

## Validation
- `npx tsc --noEmit` / `npm run typecheck` — pass
- `npm test` — pass (algorithmic vocal-remover suite)
