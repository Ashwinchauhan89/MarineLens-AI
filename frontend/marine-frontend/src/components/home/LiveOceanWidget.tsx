
'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Waves,
  Clock3,
  Clapperboard,
  ArrowUpRight,
} from 'lucide-react';

const chapters = [
  {
    number: '01',
    title: 'Earth from orbit',
    time: 0,
    image: '/images/chapters/scene_01.png',
    description:
      'Begin with a view of Earth, its atmosphere, cloud systems and immense ocean surfaces.',
    intro: 'Our journey begins with a view of Earth — its atmosphere, cloud systems and vast ocean surfaces.',
  },
  {
    number: '02',
    title: 'Satellite observation',
    time: 5.5,
    image: '/images/chapters/scene_02.png',
    description:
      'See how Earth-observation satellites can collect information across large ocean areas.',
    intro: 'Discover how satellite-based observations help us examine changing conditions across the oceans.',
  },
  {
    number: '03',
    title: 'Ocean coverage',
    time: 10.5,
    image: '/images/chapters/scene_03.png',
    description:
      'Explore ocean basins, geographic regions, spatial grids and observation coverage.',
    intro: 'Move across ocean basins and explore the geographic dimensions of ocean observation.',
  },
  {
    number: '04',
    title: 'Data acquisition',
    time: 15.5,
    image: '/images/chapters/scene_04.png',
    description:
      'Follow oceanographic datasets and supporting metadata as they enter an analysis workflow.',
    intro: 'See how oceanographic observations and supporting datasets enter an analytical workflow.',
  },
  {
    number: '05',
    title: 'Data preparation',
    time: 20.5,
    image: '/images/chapters/scene_05.png',
    description:
      'Understand validation, missing observations, quality checks and spatial-temporal preparation.',
    intro: 'Explore the preparation and quality checks that help make scientific data ready for analysis.',
  },
  {
    number: '06',
    title: 'Ocean monitoring',
    time: 25.5,
    image: '/images/chapters/scene_06.png',
    description:
      'Explore sea surface temperature patterns across global and regional ocean views.',
    intro: 'Examine sea surface temperature patterns across different ocean regions.',
  },
  {
    number: '07',
    title: 'SST anomalies',
    time: 30.5,
    image: '/images/chapters/scene_07.png',
    description:
      'Compare observed sea surface temperatures with an appropriate historical reference.',
    intro: 'Understand how observed ocean temperatures differ from historical reference conditions.',
  },
  {
    number: '08',
    title: 'Heatwave detection',
    time: 35.5,
    image: '/images/chapters/scene_08.png',
    description:
      'Examine unusual warming, persistence, spatial extent, event boundaries and intensity concepts.',
    intro: 'Investigate persistent unusual warming patterns and the concepts behind marine heatwave detection.',
  },
  {
    number: '09',
    title: 'Historical analysis',
    time: 40.5,
    image: '/images/chapters/scene_09.png',
    description:
      'Compare ocean conditions and temperature patterns across different historical periods.',
    intro: 'Travel across historical observations to investigate how ocean conditions change over time.',
  },
  {
    number: '10',
    title: 'Forecasting',
    time: 45.5,
    image: '/images/chapters/scene_10.png',
    description:
      'See how historical observations can inform future projections, with uncertainty represented separately.',
    intro: 'Explore how data-driven projections can help investigate possible future ocean conditions.',
  },
  {
    number: '11',
    title: 'Ecosystem exposure',
    time: 50.5,
    image: '/images/chapters/scene_11.png',
    description:
      'Explore potential species-wise exposure and ecological assessment concepts.',
    intro: 'Discover why different marine organisms may experience changing ocean conditions differently.',
  },
  {
    number: '12',
    title: 'Scientific reports',
    time: 55.5,
    image: '/images/chapters/scene_12.png',
    description:
      'Bring maps, analysis, historical context, uncertainty and methodology into a structured report.',
    intro: 'Bring ocean observations and analytical findings together into a structured scientific report.',
  },
];

function formatTime(value: number) {
  if (!Number.isFinite(value)) return '00:00';

  const seconds = Math.max(0, Math.floor(value));
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${String(minutes).padStart(2, '0')}:${String(
    remainingSeconds,
  ).padStart(2, '0')}`;
}

function formatChapterTime(value: number) {
  const seconds = Math.max(0, Math.round(value));
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${String(minutes).padStart(2, '0')}:${String(
    remainingSeconds,
  ).padStart(2, '0')}`;
}

export function LiveOceanWidget() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pendingSeekRef = useRef<number | null>(null);

  const [activeChapter, setActiveChapter] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStartedPlayback, setHasStartedPlayback] = useState(false);
  const [isReturningToOpening, setIsReturningToOpening] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(60);
  const [canPlay, setCanPlay] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const selectedChapter = chapters[activeChapter];

  function updateActiveChapter(time: number) {
    let index = 0;

    for (let i = 0; i < chapters.length; i += 1) {
      if (time >= chapters[i].time) {
        index = i;
      }
    }

    setActiveChapter(index);
  }


  // Initialize the media element and handle loading states.
  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    let disposed = false;

    const updateDuration = () => {
      if (disposed) return;

      if (Number.isFinite(video.duration) && video.duration > 0) {
        setDuration(video.duration);
      }
    };

    const markReady = () => {
      if (disposed) return;

      updateDuration();
      setCanPlay(true);
      setVideoFailed(false);

      const pendingTime = pendingSeekRef.current;

      if (
        pendingTime === null ||
        !Number.isFinite(video.duration) ||
        video.duration <= 0
      ) {
        return;
      }

      const target = Math.min(
        Math.max(pendingTime, 0),
        video.duration,
      );

      if (
        Math.abs(video.currentTime - target) < 0.05 &&
        !video.seeking
      ) {
        pendingSeekRef.current = null;
        setCurrentTime(target);
        updateActiveChapter(target);
        return;
      }

      // Keep the requested chapter pending until seeking completes.
      pendingSeekRef.current = target;
      video.currentTime = target;
      setCurrentTime(target);
    };

    const markFailed = () => {
      if (disposed) return;

      console.error('MarineLens video loading failed:', {
        code: video.error?.code,
        message: video.error?.message,
        currentSrc: video.currentSrc,
      });

      setCanPlay(false);
      setVideoFailed(true);
      setIsPlaying(false);
    };

    video.addEventListener('loadedmetadata', updateDuration);
    video.addEventListener('durationchange', updateDuration);
    video.addEventListener('canplay', markReady);
    video.addEventListener('error', markFailed);

    video.preload = 'auto';
    video.load();

    updateDuration();

    if (video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
      markReady();
    }

    if (video.error) {
      markFailed();
    }

    return () => {
      disposed = true;

      video.removeEventListener('loadedmetadata', updateDuration);
      video.removeEventListener('durationchange', updateDuration);
      video.removeEventListener('canplay', markReady);
      video.removeEventListener('error', markFailed);
    };
  }, []);


  async function togglePlayback() {
    const video = videoRef.current;

    if (!video || !canPlay) return;

    if (video.paused) {
      try {
        if (video.ended) {
          video.currentTime = 0;
          setCurrentTime(0);
          updateActiveChapter(0);
        }

        await video.play();
      } catch (error) {
        setIsPlaying(false);
        console.error('MarineLens playback failed:', error);
      }
    } else {
      video.pause();
    }
  }


  function selectChapter(index: number) {
    const chapter = chapters[index];

    setActiveChapter(index);

    const video = videoRef.current;

    // Keep the selected chapter and its seek position pending
    // while the media element is not ready.
    if (!video || !canPlay) {
      pendingSeekRef.current = chapter.time;
      return;
    }

    const timestamp = Math.min(chapter.time, duration);

    // Avoid waiting for a seek event if already at this position.
    if (
      Math.abs(video.currentTime - timestamp) < 0.05 &&
      !video.seeking
    ) {
      pendingSeekRef.current = null;
      setCurrentTime(timestamp);
      return;
    }

    // Lock chapter updates until the browser confirms the seek.
    pendingSeekRef.current = timestamp;

    video.currentTime = timestamp;
    setCurrentTime(timestamp);
  }


  function handleSeek(value: number) {
    setCurrentTime(value);

    if (videoRef.current && canPlay) {
      videoRef.current.currentTime = value;
    }

    updateActiveChapter(value);
  }

  function toggleMute() {
    const nextMuted = !isMuted;

    setIsMuted(nextMuted);

    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  }

  async function toggleFullscreen() {
    const stage = stageRef.current;

    if (!stage || !canPlay) return;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await stage.requestFullscreen();
      }
    } catch (error) {
      console.error('MarineLens fullscreen unavailable:', error);
    }
  }

  function handleTimeUpdate() {
    const video = videoRef.current;

    if (!video) return;

    // Ignore stale time updates while a chapter seek is pending.
    if (video.seeking || pendingSeekRef.current !== null) {
      return;
    }

    setCurrentTime(video.currentTime);
    updateActiveChapter(video.currentTime);
  }

  function handleVideoEnded() {
    // Keep the final video frame visible while the transition begins.
    setIsPlaying(false);

    // Prepare the original opening artwork underneath the final frame.
    setActiveChapter(0);

    // Cross-dissolve back to the opening screen.
    setIsReturningToOpening(true);
  }

  function handleSeeked() {
    const video = videoRef.current;

    if (!video) return;

    // The browser has reached the requested timestamp.
    pendingSeekRef.current = null;

    setCurrentTime(video.currentTime);
    updateActiveChapter(video.currentTime);
  }

  return (
    <section
      id="live-ocean"
      className="relative overflow-hidden bg-[#040D16] text-white"
    >
      {/* Ambient background lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-52 top-40 h-[600px] w-[600px] rounded-full bg-[#087A8A]/10 blur-[150px]"
      />

      <div className="relative mx-auto max-w-[1600px] px-4 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28">

        {/* Section introduction */}
        <div className="mb-9 flex flex-col justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end">
          <div className="max-w-[850px]">
            <div className="mb-5 flex items-center gap-3">
              <Clapperboard className="h-4 w-4 text-[#7AD4CA]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#7AD4CA]">
                The MarineLens experience
              </span>
            </div>

            <h2 className="text-[clamp(2.8rem,7vw,6.8rem)] font-semibold leading-[0.94] tracking-[-0.065em]">
              From orbit
              <br />
              <span className="font-serif font-normal italic text-[#78CEC3]">
                to insight.
              </span>
            </h2>
          </div>

          <div className="max-w-[360px] pb-2">
            <p className="text-sm leading-7 text-white/60 sm:text-base">
              Follow the journey from Earth observation to ocean analysis.
              Discover how different layers of information help us investigate
              changing marine conditions.
            </p>

            <div className="mt-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.17em] text-white/45">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15">
                <Clock3 className="h-3.5 w-3.5" />
              </span>
              60-second platform journey
              <span className="text-[#7AD4CA]">·</span>
              12 chapters
            </div>
          </div>
        </div>


        {/* Cinematic video stage */}
        <div
          ref={stageRef}
          className="relative isolate aspect-video w-full overflow-hidden bg-[#071A27]"
        >
          {/* Always use the original clean Earth photograph as fallback */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('/images/marinelens-earth-poster.png')",
            }}
          />

          {/* Actual video */}
          <video
            ref={videoRef}
            src="/videos/marinelens-monitoring-journey.mp4"
            className={`absolute inset-0 z-[1] h-full w-full object-cover transition-opacity duration-[650ms] ease-in-out ${hasStartedPlayback && !isReturningToOpening
              ? 'opacity-100'
              : 'opacity-0'
              }`}
            poster="/images/marinelens-earth-poster.png"
            preload="auto"
            playsInline
            muted={isMuted}
            onTimeUpdate={handleTimeUpdate}
            onSeeked={handleSeeked}
            onPlay={() => {
              setIsPlaying(true);
              setHasStartedPlayback(true);
            }}
            onPause={() => setIsPlaying(false)}
            onEnded={handleVideoEnded}
            onError={() => {
              setCanPlay(false);
              setVideoFailed(true);
              setIsPlaying(false);
            }}
          />

          {/* Contrast for video and poster */}
          <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#020911]/60 via-transparent to-[#020911]/15" />

          {/* Pre-play preview.
              # Chapter 01 uses the original clean Earth photograph.
              Other chapters use their complete designed storyboard slides.
              No duplicate React text is placed on those slides. */}
          <div
            aria-hidden={hasStartedPlayback && !isReturningToOpening}
            onTransitionEnd={(event) => {
              if (event.target !== event.currentTarget) return;
              if (event.propertyName !== 'opacity') return;
              if (!isReturningToOpening) return;

              const video = videoRef.current;

              if (video) {
                video.pause();
                video.currentTime = 0;
              }

              pendingSeekRef.current = null;

              setCurrentTime(0);
              setActiveChapter(0);
              setIsPlaying(false);
              setHasStartedPlayback(false);
              setIsReturningToOpening(false);
            }}
            className={`absolute inset-0 z-[3] transition-opacity duration-[650ms] ease-in-out ${hasStartedPlayback && !isReturningToOpening
                ? 'pointer-events-none opacity-0'
                : 'opacity-100'
              }`}
          >
            {activeChapter === 0 ? (
              /* Opening screen — clean Earth photo + React typography */
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('/images/marinelens-earth-poster.png')",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#020911]/75 via-[#020911]/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020911]/75 via-transparent to-[#020911]/10" />

                {/* Opening identity */}
                <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-3 sm:left-8 sm:right-8 sm:top-7">
                  <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#83D7CA]/70 bg-black/20 sm:h-11 sm:w-11">
                      <Waves className="h-4 w-4 text-[#83D7CA] sm:h-5 sm:w-5" />
                    </span>

                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.19em] text-white sm:text-xs">
                        MarineLens AI
                      </p>
                      <p className="mt-1 text-[7px] uppercase tracking-[0.15em] text-white/60 sm:text-[9px]">
                        Ocean intelligence film
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 border border-white/30 bg-black/30 px-2.5 py-1.5 text-[8px] font-bold uppercase tracking-[0.14em] text-white/85 backdrop-blur-sm sm:px-3 sm:text-[10px]">
                    Chapter 01 / 12
                  </span>
                </div>

                {/* Opening title */}
                <div className="absolute bottom-8 left-5 right-5 sm:bottom-14 sm:left-8 sm:right-8 lg:bottom-16 lg:left-12 lg:right-12">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="h-px w-7 bg-[#83D7CA]" />
                    <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-[#83D7CA] sm:text-[10px]">
                      The MarineLens experience
                    </p>
                  </div>

                  <h3 className="max-w-[650px] text-[clamp(1.8rem,5.5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-white">
                    Earth from orbit.
                    <br />
                    <span className="font-serif font-normal italic text-[#83D7CA]">
                      Oceans in perspective.
                    </span>
                  </h3>

                  <p className="mt-3 max-w-[530px] text-[10px] leading-5 text-white/75 sm:mt-5 sm:text-sm sm:leading-7">
                    Begin with a view of Earth, its atmosphere, cloud systems
                    and the vast ocean surfaces we seek to understand.
                  </p>

                  <p className="mt-4 text-[8px] font-semibold uppercase tracking-[0.18em] text-white/45 sm:mt-6 sm:text-[9px]">
                    60-second film · 12 chapters · Press play below
                  </p>
                </div>
              </div>
            ) : (
              /* Chapters 02–12: show their complete designed image as-is */
              <img
                src={selectedChapter.image}
                alt={`${selectedChapter.title} chapter preview`}
                className="absolute inset-0 h-full w-full bg-[#040D16] object-contain"
              />
            )}
          </div>

          {/* Video error */}
          {videoFailed && (
            <div className="absolute inset-x-4 top-1/2 z-[4] -translate-y-1/2 text-center sm:inset-x-10">
              <Clapperboard className="mx-auto mb-4 h-8 w-8 text-[#83D7CA]" />
              <p className="text-base font-semibold text-white">
                The film could not be loaded.
              </p>
              <p className="mt-2 text-xs text-white/60">
                Check the video file and refresh the page.
              </p>
            </div>
          )}
        </div>

        {/* Playback controls — outside the artwork */}
        <div className="relative z-10 border-b border-white/15 bg-[#06131D] px-3 py-4 sm:px-9 sm:py-5">
          {/* Progress */}
          <input
            aria-label="Video progress"
            type="range"
            min={0}
            max={duration || 60}
            step={0.1}
            value={Math.min(currentTime, duration)}
            disabled={!canPlay}
            onChange={(event) =>
              handleSeek(Number(event.target.value))
            }
            className="mb-4 h-1 w-full cursor-pointer appearance-none rounded-full bg-white/25 accent-[#83D7CA] disabled:cursor-not-allowed disabled:opacity-40"
          />

          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2 sm:gap-5">
              <button
                type="button"
                onClick={togglePlayback}
                disabled={!canPlay}
                aria-label={isPlaying ? 'Pause film' : 'Play film'}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#86D9CE] text-[#03131D] transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 sm:h-12 sm:w-12"
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5 fill-current" />
                ) : (
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                )}
              </button>

              <div className="flex items-center gap-2 whitespace-nowrap text-[10px] font-medium tabular-nums text-white/65 sm:text-xs">
                <span>{formatTime(currentTime)}</span>
                <span className="text-white/35">/</span>
                <span>{formatTime(duration)}</span>
              </div>

              <button
                type="button"
                onClick={toggleMute}
                disabled={!canPlay}
                aria-label={isMuted ? 'Unmute film' : 'Mute film'}
                className="flex h-9 w-9 shrink-0 items-center justify-center text-white/65 transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden text-[9px] uppercase tracking-[0.16em] text-white/40 sm:block">
                Cinematic experience
              </span>

              <button
                type="button"
                onClick={toggleFullscreen}
                disabled={!canPlay}
                aria-label="View fullscreen"
                className="flex h-9 w-9 shrink-0 items-center justify-center text-white/65 transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Chapter information below the video */}
        <div className="grid gap-5 border-b border-white/15 py-7 sm:py-9 md:grid-cols-[180px_minmax(0,1fr)] md:gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#83D7CA]">
              Chapter {selectedChapter.number} / 12
            </p>

            <p className="mt-2 text-xs text-white/40">
              {formatChapterTime(selectedChapter.time)} — MarineLens AI
            </p>
          </div>

          <div className="min-w-0">
            <h3 className="break-words text-2xl font-semibold leading-tight tracking-[-0.035em] text-white sm:text-3xl lg:text-4xl">
              {selectedChapter.title}
            </h3>

            <p className="mt-3 max-w-[760px] text-sm leading-7 text-white/60 sm:text-base">
              {selectedChapter.description}
            </p>
          </div>
        </div>

        {/* Chapter navigator with individual scene thumbnails */}
        <div className="mt-8 border-y border-white/15">
          <div className="flex items-center justify-between gap-4 py-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8CDDD1]">
                Explore the film
              </p>
              <p className="mt-1 text-xs text-white/45">
                Select a scene to jump to its chapter.
              </p>
            </div>

            <span className="hidden text-[9px] uppercase tracking-[0.16em] text-white/35 sm:block">
              00:00 — 01:00
            </span>
          </div>

          <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-4">
            {chapters.map((chapter, index) => {
              const isActive = activeChapter === index;

              return (
                <button
                  key={chapter.number}
                  type="button"
                  onClick={() => selectChapter(index)}
                  aria-pressed={isActive}
                  className={`group w-[155px] shrink-0 snap-start overflow-hidden border text-left transition-colors sm:w-[180px] ${isActive
                    ? 'border-[#83D7CA]'
                    : 'border-white/10 hover:border-white/40'
                    }`}
                >
                  {/* Unique chapter thumbnail */}
                  <div
                    className="relative aspect-video w-full bg-[#0C2835] bg-cover bg-center"
                    style={{
                      backgroundImage: `url("${chapter.image}")`,
                    }}
                  >
                    <span
                      className={`absolute left-2 top-2 px-2 py-1 text-[9px] font-bold ${isActive
                        ? 'bg-[#83D7CA] text-[#03131D]'
                        : 'bg-[#020911]/75 text-white'
                        }`}
                    >
                      {chapter.number}
                    </span>

                    <span className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white opacity-90">
                      <Play className="ml-0.5 h-3 w-3 fill-current" />
                    </span>
                  </div>

                  <div className="p-3">
                    <p
                      className={`line-clamp-2 min-h-10 text-[11px] font-semibold leading-5 ${isActive ? 'text-white' : 'text-white/70'
                        }`}
                    >
                      {chapter.title}
                    </p>

                    <p className="mt-2 text-[9px] tabular-nums text-white/40">
                      {formatChapterTime(chapter.time)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scientific accuracy note */}
        <div className="mt-6 flex flex-col justify-between gap-3 text-[10px] leading-5 text-white/40 sm:flex-row sm:items-center">
          <p>
            Illustrative platform journey. Actual scientific outputs depend on
            connected datasets and implemented analysis methods.
          </p>

          <p className="shrink-0 uppercase tracking-[0.15em]">
            Observe · Analyse · Understand
          </p>
        </div>
      </div>
    </section>
  );
}
