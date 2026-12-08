import type { DspPitchEngine } from './dspPitch';

export type { DspPitchEngine } from './dspPitch';

/**
 * Media source types supported by the Karaoke Live Station.
 */
export type MediaSource = 'local_library' | 'youtube' | 'midi';

/**
 * Visual themes available for Host (Regia) and Stage (Palco) screens.
 */
export type AppTheme =
  | 'dark-stage'
  | 'midnight-neon'
  | 'club-gold'
  | 'ocean-breeze'
  | 'sunset-crimson'
  | 'emerald-matrix'
  | 'royal-amethyst'
  | 'high-contrast'
  | 'light'
  /** Studio Regia shell (layout + cyan/purple tokens). Default Control Room theme. */
  | 'studio-desk';

/**
 * Supported UI localization languages with auto-detection fallback.
 */
export type AppLanguage = 'autodetect' | 'en' | 'it' | 'es' | 'fr';

/**
 * Diagnostic log levels supported by the application logger.
 */
export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'off';

/**
 * Diagnostic log message structure.
 */
export interface LogEntry {
  timestamp: string;
  level: LogLevel;
  source: string;
  message: string;
  data?: unknown;
}

/**
 * Global application settings persisted across sessions.
 */

/** Visual formatting for a customizable Stage overlay message. */
/** How the Stage backdrop is overridden while this message is visible. */
export type StageMessageBackgroundMode = 'none' | 'color' | 'image';

export interface StageMessageStyle {
  /** Show this message on Stage */
  enabled: boolean;
  /**
   * Custom template. Empty string = use current-locale i18n default.
   * Supports `{{name}}` where applicable (nowSinging / getReady).
   */
  text: string;
  bold: boolean;
  italic: boolean;
  /** Font size in CSS pixels */
  fontSizePx: number;
  /**
   * Optional Stage backdrop override while this message is on screen.
   * `none` keeps the normal theme/video Stage background.
   * Lifecycle: applied only while the message is visible+enabled; cleared when it hides.
   */
  backgroundMode: StageMessageBackgroundMode;
  /** CSS color used when backgroundMode === 'color' (e.g. #0f172a). */
  backgroundColor: string;
  /**
   * Absolute filesystem path to a still image used when backgroundMode === 'image'.
   * Stage converts this to the privileged karaoke://local/ URL for safe rendering.
   */
  backgroundImagePath: string;
}

/** Operator-editable Stage overlay copy + formatting. */
export interface StageMessagesSettings {
  nowSinging: StageMessageStyle;
  getReady: StageMessageStyle;
  upNextIntro: StageMessageStyle;
  nextSong: StageMessageStyle;
  nextSingerUnassigned: StageMessageStyle;
  upNextOnStage: StageMessageStyle;
  followingSinger: StageMessageStyle;
}

export interface AppSettings {
  /** Theme used by the operator desk (Regia) */
  themeHost: AppTheme;
  /** Theme used by the stage display (Palco) */
  themeStage: AppTheme;
  /** Interface language code */
  language: AppLanguage;

  /** Audio/video hardware synchronization latency offset in milliseconds */
  audioVideoSyncOffsetMs: number;
  /** Custom third-party service API keys */
  customApiKeys: Record<string, string>;
  /** Absolute filesystem path to user-selected SoundFont 2 (.sf2) bank */
  midiSoundFontPath: string;
  /** Absolute filesystem path to the main local karaoke media library */
  libraryPath: string;

  /** Enable anti-monopoly fair queue rotation algorithm */
  enableFairQueue: boolean;
  /** Enable DSP mid/side guide-vocal attenuation (algorithmic only) */
  enableVocalRemover: boolean;
  /**
   * Live Rimozione Vocale / Control `V` — algorithmic mid/side DSP only.
   * AI methods must never be stored here (see `instrumentalVocalRemoverMethod`).
   */
  vocalRemoverAlgorithm: 'centerCancelBassKeep' | 'centerCancel' | 'softMid';
  /**
   * Method used by YouTube Download Instrumental — offline AI only
   * (`aiMdxKaraoke2` | `aiHtDemucs`). DSP / Roformer persist values coerce to Karaoke 2.
   * Independent from live Rimozione Vocale — AI here never drives the live graph.
   */
  instrumentalVocalRemoverMethod: 'aiMdxKaraoke2' | 'aiHtDemucs';
  /**
   * UVR-MDX-NET segment size (`dim_t`). Used only when instrumental method is aiMdxKaraoke2.
   * Powers of 2 in [64, 1024]; Karaoke 2 catalog default is 256.
   */
  mdxSegmentSize: number;
  /**
   * UVR-MDX fractional overlap (0.10–0.99). Maps to ORT window hop via
   * `mdxStepSamples(overlap) = floor((1 - overlap) * chunk_size)`.
   * Used only for aiMdxKaraoke2.
   */
  mdxOverlap: number;
  /**
   * When true: ORT WASM graphOptimizationLevel `all` + SIMD.
   * When false: graphOptimizationLevel `disabled` + SIMD off.
   * ORT is still required for MDX — this only toggles CPU acceleration opts.
   * Used only for aiMdxKaraoke2.
   */
  mdxEnableOrt: boolean;
  /**
   * HTDemucs shift averaging (0 | 1 | 2). Used only when method is aiHtDemucs.
   */
  demucsShifts: number;
  /**
   * HTDemucs preferred segment length in seconds (5–20). Used only for aiHtDemucs.
   */
  demucsSegmentSize: number;
  /**
   * HTDemucs fractional window overlap (0.10–0.50). Used only for aiHtDemucs.
   */
  demucsOverlap: number;
  /**
   * ORT WASM thread count for Download Instrumental AI (MDX / HTDemucs).
   * `null` / missing → use all detected logical cores (default max power).
   * Finite values are clamped to [1, detectedCores] at resolve time.
   */
  aiCpuThreads: number | null;
  /**
   * When true (default), prefer WebGPU EP for Instrumental AI when the GPU probe
   * reports support; otherwise WASM + `aiCpuThreads`.
   */
  aiEnableGpu: boolean;
  /**
   * Prefer discrete / high-performance GPU vs integrated / low-power (or system default).
   * Cross-platform (Win/macOS/Linux). Applied as Chromium switches at boot (relaunch required)
   * and as WebGPU/ORT `powerPreference` hint. Default: high-performance.
   */
  aiGpuPreference: 'high-performance' | 'low-power' | 'system';
  /**
   * When true (default), maximize the Control (Regia) window on app launch
   * via BrowserWindow.maximize() — not exclusive fullscreen.
   */
  autoMaximizeControlOnLaunch: boolean;
  /**
   * When true (default), open the Stage (Palco) window during initWindows.
   * When false, Stage stays closed until reopened via UI / F2 / stage:open.
   */
  autoOpenStageOnLaunch: boolean;
  /**
   * Max concurrent yt-dlp jobs (shared pool for traditional Download and Download Instrumental).
   * Extra starts are queued until a slot frees.
   */
  maxSimultaneousDownloads: number;
  /** Enable microphone-triggered background music ducking */
  enableAutoDuckingBGM: boolean;
  /** Enable automatic dynamic audio volume normalization (leveling) */
  enableAudioNormalization?: boolean;
  /**
   * Media pitch/speed DSP engine.
   * `signalsmith` (default) = Signalsmith Stretch Hi-Fi AudioWorklet;
   * legacy persisted `bungee` migrates via coerceDspPitchEngine;
   * `soundtouch` = emergency/light WSOLA ScriptProcessor.
   * MIDI/KAR never uses this — SpessaSynth note transpose only.
   */
  dspEngine: DspPitchEngine;
  /** Enable embedded LAN guest request web server */
  enableGuestPortal: boolean;
  /** Enable logging of executed songs for SIAE / copyright borderò */
  enableSiaeReporting: boolean;
  /** Automatically import completed YouTube downloads into the local catalog */
  autoArchiveWebTracks: boolean;
  /**
   * Download Instrumental subtitle policy.
   * - `ask` (default): show InstrumentalSubtitlesModal before starting
   * - `always` / `never`: skip modal and apply `includeSubtitles` accordingly
   * Same meaning as the modal “Remember my choice”; editable later in Settings → Library.
   * STT (`generate-stt`) is never remembered silently — always confirm (model may be ~1.5 GB).
   */
  instrumentalSubtitlesPolicy: 'ask' | 'always' | 'never';
  /**
   * Whisper.cpp model for karaoke STT overlay (default `medium` / Predefinito).
   * Models download on-demand under `<userData>/models/whisper/` — never in installer.
   */
  sttModelId: 'tiny' | 'base' | 'small' | 'medium' | 'large-v3';
  /**
   * Where STT lyrics are shown for new instrumental downloads (mutually exclusive).
   * Default `burn-in` (Parole su video). Legacy sidecars without `displayMode` keep dual display.
   * Mirrored by InstrumentalSubtitlesModal “Salva scelta”.
   */
  sttDisplayMode: 'burn-in' | 'stage';
  /**
   * When true (default), Karaoke STT prefers an AI vocal stem when available;
   * falls back to the full mix without failing the job.
   * Honesty: vocals-stem export is not wired yet — STT uses original mix / demux WAV
   * until a real vocals path exists (never the instrumental extract).
   */
  sttPreferVocalStem: boolean;

  /** Duration (seconds) of the "Now Singing" intro banner */
  bannerIntroDurationSec: number;
  /** Remaining duration (seconds) when the "Up Next" outro banner is triggered */
  bannerOutroTriggerSec: number;
  /** Duration (seconds) the song title and artist banner appears at the bottom center of the video */
  titleOverlayDurationSec: number;
  /** Show next singer and song announcement already at the beginning of the current song */
  showNextSingerAtIntro: boolean;
  /** Silence/pause duration (seconds) between successive queued tracks */
  transitionPauseSec: number;
  /** Automatically trigger playback of the next queued track */
  autoAdvanceNext: boolean;
  /** Show live semitone pitch shift badge on the stage monitor */
  showPitchOnStage?: boolean;
  /** Show live playback speed badge on the stage monitor (e.g. 1.00x) */
  showSpeedOnStage?: boolean;
  /** Customizable Stage overlay messages (Ora Canta, Preparati, …) */
  stageMessages?: StageMessagesSettings;

  /** Network port for the embedded Guest Portal HTTP & Socket.IO server */
  guestPortalPort: number;
  /** Audio output device ID for operator CUE pre-listening */
  cueAudioDeviceId: string;
  /** Audio output device ID for main front-of-house room playback */
  masterAudioDeviceId: string;
  /** Diagnostic log level for capturing system events and anomalies ('debug' | 'info' | 'warn' | 'error' | 'off') */
  logLevel: LogLevel;
}

/**
 * Represents a playable media track in the library or queue.
 */
export interface KaraokeMediaTrack {
  /** Unique identifier for the track */
  id: string;
  /** Origin source of the track */
  source: MediaSource;
  /** Song title */
  title: string;
  /** Artist / Performer name */
  artist: string;
  /** Duration in seconds */
  durationSec: number;
  /** Playback URI (e.g. karaoke://local/..., file://..., or web URL) */
  uri: string;
  /** Local filesystem path if cached or downloaded */
  localFilePath?: string;
  /** Thumbnail or preview image URL (karaoke://local/... or https://...) */
  thumbnailUrl?: string;
  /** Indicates whether the track contains embedded lyrics (e.g. KAR, CDG, or MP4 subtitles) */
  hasEmbeddedLyrics?: boolean;
  /** Indicates whether the track has multiplex audio channels (e.g. vocal guide on left/right) */
  isMultiplex?: boolean;
  /** Indicates if the track can be embedded or played directly */
  isEmbeddable?: boolean;
  /**
   * Detected or MIDI-declared musical key (e.g. "Am", "F#").
   * Optional — Regia pitch pill falls back to label-only when absent.
   */
  initialKey?: string;
  /**
   * Detected or MIDI-declared tempo in BPM.
   * Optional — Regia speed pill falls back to label-only when absent.
   */
  initialBpm?: number;
  /**
   * Runtime-only path to extracted CD+G graphics (zip cache).
   * Not required in SQLite; Stage uses this when present.
   */
  cdgFilePath?: string;
  /**
   * Last observed filesystem mtime (ms since epoch) for delta rescan.
   * Optional — older DBs / non-file rows leave this unset.
   */
  fileMtimeMs?: number;
  /**
   * Last observed filesystem size (bytes) for delta rescan.
   */
  fileSizeBytes?: number;
}

/** Keyset cursor for paged Local catalog browse (artist / title / id). */
export interface LibraryTracksPageCursor {
  artist: string;
  title: string;
  id: string;
}

/** Result of {@link DatabaseManager.getTracksPage}. */
export interface LibraryTracksPage {
  tracks: KaraokeMediaTrack[];
  nextCursor: LibraryTracksPageCursor | null;
  total: number;
}

/** Scan progress payload (Main → Renderer IPC). */
export interface LibraryScanProgress {
  scanned: number;
  found: number;
  phase?: 'walk' | 'upsert' | 'done';
  root?: string;
}

/**
 * An entry in the active playback queue.
 */
export interface QueueItem {
  /** Unique queue entry identifier */
  queueId: string;
  /** The media track to be played */
  track: KaraokeMediaTrack;
  /** ID of the registered singer assigned to this song */
  assignedSingerId?: string;
  /** Display name of the singer assigned to this song */
  assignedSingerName?: string;
  /** Real-time pitch offset in semitones (-8 to +8) */
  pitchOffset: number;
  /** Epoch timestamp (ms) when this request was enqueued */
  requestedAt: number;
  /** Flag to bypass the fair rotation algorithm and prioritize track */
  isVIPOverride?: boolean;
  /** Dynamic rotation priority score calculated by the fair queue algorithm */
  fairScore?: number;
  /** Force placement at the end of the queue, bypassing automatic fair position */
  forceEnd?: boolean;
  /** Flag indicating whether this track execution has already been recorded into SIAE history */
  alreadyLogged?: boolean;
}

/**
 * Historical record of an executed karaoke track for SIAE / copyright borderò.
 */
export interface SiaeLogEntry {
  id: number;
  trackTitle: string;
  trackArtist: string;
  singerName: string | null;
  /** Unix epoch timestamp in milliseconds when the song was logged */
  executedAt: number;
  /** ISO 8601 formatted timestamp (YYYY-MM-DDTHH:mm:ss.sssZ) */
  executedAtIso?: string;
  /** Duration of the performance in seconds */
  durationSec: number;
}

/**
 * Real-time playback status synchronized across main and renderer windows.
 */
export interface ActivePlaybackState {
  /** Playback state (true = playing, false = paused/stopped) */
  isPlaying: boolean;
  /** Current playback position in seconds */
  currentTime: number;
  /** Total duration of the active track in seconds */
  duration: number;
  /** Current live pitch transposition in semitones (-8 to +8) */
  livePitchOffset: number;
  /** Playback rate / speed multiplier (0.50x to 1.50x) */
  playbackSpeed: number;
  /** Array of muted MIDI channel indices (0-15) for live KAR/MIDI playback */
  mutedMidiChannels: number[];
  /** Current synchronized lyric text line */
  activeLyricsText?: string;
  /** ID of the track currently being played */
  currentTrackId?: string;
  /** Center-channel vocal remover active status */
  isVocalRemoverActive: boolean;
  /** Auto-ducking BGM attenuation active status */
  isDuckingActive: boolean;
  /** Master volume gain multiplier (0.0 to 1.0) */
  masterVolume: number;
  /** Master mute toggle */
  isMuted: boolean;
}

/**
 * Persistent profile for registered singers and performers.
 */
export interface SingerProfile {
  /** Unique singer UUID */
  id: string;
  /** Performer display name */
  name: string;
  /** Preferred pitch offset memory in semitones */
  preferredPitchOffset?: number;
  /** Total count of songs sung during the session */
  songsSungCount: number;
  /** Pinned favorite status for fast lookup */
  isPermanentFavorite: boolean;
  /** Registration timestamp (epoch ms) */
  createdAt: number;
  /** Last performed song timestamp (epoch ms) */
  lastSungAt?: number;
}

/**
 * Progress payload emitted during YouTube and web media downloads.
 */
export interface DownloadProgressPayload {
  /** Unique task download ID */
  downloadId: string;
  /** Download completion percentage (0.0 to 100.0) */
  percent: number;
  /** Formatted download speed (e.g. "2.4 MB/s") */
  speed: string;
  /** Estimated time of arrival (e.g. "00:45") */
  eta: string;
  /** Number of bytes downloaded so far */
  downloadedBytes: number;
  /** Total expected file size in bytes */
  totalBytes: number;
  /** Current download phase */
  status:
    | 'queued'
    | 'awaiting_auth'
    | 'downloading'
    | 'converting'
    | 'processing'
    | 'downloading_model'
    | 'removing_vocals'
    | 'remuxing'
    | 'stt_ensuring'
    | 'stt_transcribing'
    | 'completed'
    | 'error'
    | 'cancelled';
  /** Error details if status is 'error' */
  errorMessage?: string;
  /**
   * Non-fatal operator warning when status is still `completed`
   * (e.g. Karaoke STT soft-fail — instrumental OK, no lyrics).
   */
  warningMessage?: string;
  /** Destination file path when download completes */
  outputFilePath?: string;
  /** True when an existing library/cache file was reused (no network I/O) */
  alreadyExists?: boolean;
  /** Where the reused file was found */
  existingLocation?: 'library' | 'queue_cache' | 'database';
  /** True when this job requested instrumental post-process */
  instrumental?: boolean;
  /** Display title hint for the Download menu */
  titleHint?: string;
  /**
   * Effective ORT backend for AI instrumental (session truth).
   * Distinct from Settings GPU capability badge (probe / toggle).
   */
  ortBackend?: 'webgpu' | 'wasm' | 'pending';
  /** Resolved ORT WASM/CPU thread count when known */
  ortNumThreads?: number;
  /** Why WebGPU fell back to WASM/CPU (one-shot disclosure for UI) */
  ortFallbackReason?: string;
  /**
   * Effective whisper-cli backend for karaoke STT (session truth).
   * Distinct from Instrumental ORT `ortBackend` (CUDA/BLAS ≠ WebGPU/WASM).
   */
  sttBackend?: 'blas' | 'cublas-11.8';
  /** whisper-cli thread count when known */
  sttThreads?: number;
  /** Why CUDA whisper soft-fell back to BLAS (one-shot disclosure for UI) */
  sttFallbackReason?: string;
}

/**
 * Options for starting a yt-dlp download (optional instrumental post-process).
 */
export interface StartDownloadOptions {
  url: string;
  isAudioOnly?: boolean;
  preferredQuality?: string;
  titleHint?: string;
  artistHint?: string;
  trackId?: string;
  libraryPath?: string;
  /** When true, apply vocal removal (AI or algorithmic) and remux instrumental A/V after download */
  instrumental?: boolean;
  /** Method for instrumental post-process — from `instrumentalVocalRemoverMethod` (may be AI) */
  vocalRemoverAlgorithm?: string;
  /**
   * MDX-only advanced knobs (omit for Demucs / algorithmic).
   * Client should only set when method is aiMdxKaraoke2.
   */
  mdxSegmentSize?: number;
  mdxOverlap?: number;
  mdxEnableOrt?: boolean;
  /**
   * Demucs-only advanced knobs (omit for MDX / algorithmic).
   * Client should only set when method is aiHtDemucs.
   */
  demucsShifts?: number;
  demucsSegmentSize?: number;
  demucsOverlap?: number;
  /**
   * ORT WASM thread preference for AI instrumental (null = all cores).
   * Main resolves/clamps before the worker; renderer may pass the raw setting.
   */
  aiCpuThreads?: number | null;
  /**
   * When true (and GPU probe supported), worker prefers WebGPU then WASM.
   * When false, WASM-only. Main may also pass resolved `aiGpuSupported`.
   */
  aiEnableGpu?: boolean;
  /** Snapshot of main GPU probe at download start (optional). */
  aiGpuSupported?: boolean;
  /** Discrete / high-performance preference for ORT/WebGPU (from Settings). */
  aiGpuPreference?: 'high-performance' | 'low-power' | 'system';
  /**
   * When true (instrumental video only): yt-dlp fetches auto-subs for lyric burn-in.
   * Omitted / false → no `--write-auto-sub`. Missing subs never fail the download.
   */
  includeSubtitles?: boolean;
  /**
   * When true (instrumental video only): after instrumental remux, run offline whisper.cpp
   * karaoke STT → TimedKaraokeScript sidecar for Stage word overlay.
   * Mutually exclusive with includeSubtitles in v1 (modal choices 2 vs 3).
   * STT uses the original mix / vocal stem — never the instrumental-only audio.
   */
  generateKaraokeStt?: boolean;
  /** Whisper model id for this job (default settings.sttModelId → medium). */
  sttModelId?: 'tiny' | 'base' | 'small' | 'medium' | 'large-v3';
  /**
   * Mutually exclusive STT display target (required when generateKaraokeStt).
   * `burn-in` → ASS hardsubs in MP4, Stage overlay suppressed;
   * `stage` → sidecar overlay only, no ASS burn-in.
   */
  sttDisplayMode?: 'burn-in' | 'stage';
  /**
   * Whisper `-l` language hint (ISO-639-1). Omit / `auto` → auto-detect.
   * Prefer per-track metadata when known; else UI language heuristic.
   */
  sttLanguage?: string;
  /**
   * Prefer AI vocals stem for STT when AI instrumental can export it.
   * Honest fallback to original mix when stem unavailable.
   */
  sttPreferVocalStem?: boolean;
}

/**
 * Result of starting a download, including optional local-file reuse (deduplication).
 */
export interface StartDownloadResult {
  downloadId: string;
  alreadyExists: boolean;
  localFilePath?: string;
  uri?: string;
  location?: 'library' | 'queue_cache' | 'database';
}

/**
 * Descriptor for an already-present local media file matching a remote/web track.
 */
export interface ExistingLocalMedia {
  localFilePath: string;
  uri: string;
  location: 'library' | 'queue_cache' | 'database';
  matchedBy: 'id' | 'hash' | 'filename';
}

/**
 * Incoming song request submitted via the LAN Guest Portal.
 */
export interface GuestSongRequest {
  /** Unique request identifier */
  requestId: string;
  /** Name of the requesting singer */
  singerName: string;
  /** Optional library track identifier if selected from catalog */
  trackId?: string;
  /** Requested song title */
  trackTitle: string;
  /** Requested artist name */
  trackArtist: string;
  /** Submission timestamp (epoch ms) */
  requestedAt: number;
  /** Optional media URI if specified */
  sourceUri?: string;
  /** Guest preferred pitch transposition (-8 to +8) */
  preferredPitch: number;
  /** Moderation approval status */
  status: 'pending' | 'approved' | 'rejected';
}

/**
 * A parsed MIDI/KAR lyric syllable or sentence event.
 */
export interface MidiLyricEvent {
  /** Event timestamp in milliseconds from track start */
  timeMs: number;
  /** Syllable or word text */
  text: string;
  /** Indicates a line break trigger (`/` or `\n`) */
  isLineBreak: boolean;
  /** Indicates a stanza or paragraph break trigger (`\\`) */
  isParagraphBreak: boolean;
}

/**
 * Track and channel metadata extracted from a MIDI sequence.
 */
export interface MidiParsedTrackInfo {
  /** MIDI channel index (0 to 15) */
  channel: number;
  /** Track or sequence name */
  name: string;
  /** Total number of Note-On events on this channel */
  noteCount: number;
  /** General MIDI patch/instrument program name */
  instrumentName?: string;
  /** Indicates whether this channel is dedicated to percussion (Channel 10) */
  isDrumTrack: boolean;
}

/**
 * Complete parsed structure of a Standard MIDI or KAR file.
 */
export interface MidiParsedSong {
  /** Total song duration in milliseconds */
  durationMs: number;
  /** List of tracks and channels present in the sequence */
  tracks: MidiParsedTrackInfo[];
  /** Chronologically sorted lyrics events */
  lyrics: MidiLyricEvent[];
  /** Starting tempo in Beats Per Minute */
  initialBpm: number;
}

/**
 * Generic result wrapper for SQLite database operations.
 */
export interface SqlQueryResult<T = unknown> {
  /** Success status */
  success: boolean;
  /** Result payload data */
  data?: T;
  /** Error message if failed */
  error?: string;
  /** Number of rows inserted, updated, or deleted */
  rowsAffected?: number;
}

/**
 * Diagnostic status and version information for the yt-dlp download engine.
 */
export interface YtDlpStatus {
  /** Whether a working yt-dlp binary is detected and executable */
  available: boolean;
  /** Currently installed and running version string (e.g. "2026.08.19") */
  version?: string;
  /** Absolute filesystem path to the active binary */
  path?: string;
  /** Whether an update or initial download is actively in progress */
  isUpdating: boolean;
  /** Latest available release version detected on GitHub */
  latestVersion?: string;
  /** Epoch timestamp in milliseconds of the last version check */
  lastChecked?: number;
  /** Error message if check, download or execution failed */
  error?: string;
}

/**
 * On-disk Netscape cookies.txt status for yt-dlp `--cookies` (YouTube auth).
 * Never includes cookie values — path + validity only.
 */
export interface YouTubeCookieStatus {
  path: string;
  present: boolean;
  valid: boolean;
  lastSavedAt?: number;
  sizeBytes?: number;
}

/** Result of the interactive YouTube login BrowserWindow flow. */
export type YouTubeLoginIpcResult =
  | { success: true; cookiesPath: string; cookieCount: number }
  | { success: false; cancelled: true }
  | { success: false; cancelled: false; error?: string };

/**
 * Supported host operating systems.
 */
export type OperatingSystem = 'win32' | 'darwin' | 'linux';

/**
 * Firewall rule diagnostics and configuration steps for a given OS.
 */
export interface FirewallRuleInfo {
  platform: OperatingSystem;
  port: number;
  status: 'allowed' | 'blocked' | 'unknown';
  serviceName: string;
  summary: string;
  command?: string;
  commandExplanation?: string;
  guiSteps?: string[];
}

/**
 * Complete multiplatform firewall check result payload.
 */
export interface FirewallCheckResult {
  currentPlatform: OperatingSystem;
  activePort: number;
  lanIp: string;
  rules: Record<OperatingSystem, FirewallRuleInfo>;
}

/**
 * Information regarding application software updates queried from GitHub Releases.
 */
export interface AppUpdateInfo {
  /** Currently installed software version (e.g. "2.1.0") */
  currentVersion: string;
  /** Latest available release version detected on GitHub (e.g. "2.0.1") */
  latestVersion: string;
  /** Whether a newer version exists compared to currentVersion */
  hasUpdate: boolean;
  /** Human-readable title or name of the latest release */
  releaseName?: string;
  /** Markdown/text release notes */
  releaseNotes?: string;
  /** ISO date/time or formatted publish date */
  publishedAt?: string;
  /** Web URL to the GitHub release page */
  releaseUrl?: string;
  /** Direct download URL for the current platform package if available */
  downloadUrl?: string;
  /** Name of the recommended download package asset */
  assetName?: string;
  /** Approximate byte size of the recommended download asset */
  assetSize?: number;
  /** Error message if query failed */
  error?: string;
  /** Timestamp when check was performed */
  lastChecked?: number;
}
