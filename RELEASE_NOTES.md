# 🎤 Karaoke Live Station v2.3.11 — Release Notes

---

# 🇮🇹 Note di Rilascio — Versione 2.3.11

Nuova release GitHub **v2.3.11**. Chiude i tre gap di honesty dalla review software: **stem vocale AI per STT** (toggle `sttPreferVocalStem` collegato all’export Demucs/MDX, fallback al mix), **chip `sttBackend` in Download** (CUDA/BLAS/CPU + notice soft fallback), **allineamento packaging macOS** (zip arm64 unsigned, niente preferenza `.dmg` falsa). Soft-fail, UPPERCASE display, exclusivity Stage/burn-in e pipeline Safety-First invariati. Include v2.3.10. Pacchetto **2.3.11**.

### Cosa c’è di nuovo
- **STT su stem vocale AI** quando il toggle è attivo e il metodo strumentale è AI; fallback onesto al mix originale.
- **Chip STT** in Downloads (CUDA vs BLAS/CPU) + avviso ambra su soft fallback CUDA→BLAS.
- **macOS:** updater e docs preferiscono lo **zip arm64** reale (unsigned); nessun `.dmg` inventato.

### Download

| Piattaforma | File | Note |
| --- | --- | --- |
| **Windows** | `Karaoke Live Station 2.3.11.exe` | Eseguibile portatile |
| **Windows** | `Karaoke Live Station-2.3.11-win.zip` | Archivio completo Windows 64-bit |
| **Linux** | `Karaoke Live Station-2.3.11.AppImage` | AppImage universale |
| **Linux** | `karaoke-live-station_2.3.11_amd64.deb` | Pacchetto Debian/Ubuntu |
| **macOS** | `Karaoke Live Station-2.3.11-arm64-mac.zip` | Bundle `.app` unsigned (Apple Silicon, Actions) |

### Breaking Changes
- Nessuno. Prefer-stem off / metodi algoritmici restano STT sul mix prima dello strumentale. Soft-fail e display mode invariati.

---

# 🇬🇧 Release Notes — Version 2.3.11

New GitHub release **v2.3.11**. Closes the three honesty gaps from the software feature review: **AI vocal stem for STT** (`sttPreferVocalStem` wired to Demucs/MDX export with mix fallback), **Downloads `sttBackend` chip** (CUDA/BLAS/CPU + soft-fallback notice), **macOS packaging alignment** (unsigned arm64 zip; no false `.dmg` preference). Soft-fail, UPPERCASE display, Stage/burn-in exclusivity, and Safety-First pipeline unchanged. Includes v2.3.10. Package **2.3.11**.

### What's new
- **STT on AI vocal stem** when the toggle is on and the instrumental method is AI; honest fallback to the original mix.
- **STT chip** in Downloads (CUDA vs BLAS/CPU) + amber notice on CUDA→BLAS soft fallback.
- **macOS:** updater and docs prefer the real **arm64 zip** (unsigned); no invented `.dmg`.

### Download

| Platform | File | Notes |
| --- | --- | --- |
| **Windows** | `Karaoke Live Station 2.3.11.exe` | Portable executable |
| **Windows** | `Karaoke Live Station-2.3.11-win.zip` | Full Windows 64-bit archive |
| **Linux** | `Karaoke Live Station-2.3.11.AppImage` | Universal AppImage |
| **Linux** | `karaoke-live-station_2.3.11_amd64.deb` | Debian/Ubuntu package |
| **macOS** | `Karaoke Live Station-2.3.11-arm64-mac.zip` | Unsigned `.app` bundle (Apple Silicon, Actions) |

### Breaking Changes
- None. Prefer-stem off / algorithmic methods still STT the mix before instrumental. Soft-fail and display mode unchanged.
