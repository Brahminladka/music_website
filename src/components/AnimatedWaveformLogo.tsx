import { useState } from 'react';

interface AnimatedWaveformLogoProps {
  readonly isPlaying: boolean;
  readonly spectrum: readonly number[];
  readonly activeTrackTitle?: string;
  readonly onToggleFeaturedSong: () => void;
}

const LEFT_BARS = [
  { x: 56, h: 16, yOffset: 6 },
  { x: 66, h: 28, yOffset: 0 },
  { x: 76, h: 14, yOffset: 0 },
  { x: 86, h: 18, yOffset: 0 },
  { x: 96, h: 26, yOffset: 0 },
  { x: 106, h: 52, yOffset: 0 },
  { x: 116, h: 74, yOffset: 0 },
  { x: 126, h: 42, yOffset: 0 },
  { x: 136, h: 28, yOffset: 0 },
  { x: 146, h: 56, yOffset: 0 },
  { x: 156, h: 86, yOffset: 0 },
  { x: 166, h: 66, yOffset: 0 },
  { x: 176, h: 118, yOffset: 0 },
  { x: 186, h: 104, yOffset: 0 },
] as const;

const RIGHT_BARS = [
  { x: 244, h: 36, yOffset: 0 },
  { x: 254, h: 56, yOffset: 0 },
  { x: 264, h: 40, yOffset: 0 },
  { x: 274, h: 46, yOffset: 0 },
  { x: 284, h: 32, yOffset: 0 },
  { x: 294, h: 26, yOffset: 0 },
  { x: 304, h: 18, yOffset: 0 },
] as const;

const ARCS = [
  { r: 44, strokeWidth: 1.5, delay: '0s' },
  { r: 53, strokeWidth: 1.35, delay: '0.35s' },
  { r: 62, strokeWidth: 1.2, delay: '0.7s' },
  { r: 71, strokeWidth: 1.05, delay: '1.05s' },
] as const;

export function AnimatedWaveformLogo({
  isPlaying,
  spectrum,
  activeTrackTitle,
  onToggleFeaturedSong,
}: AnimatedWaveformLogoProps) {
  const [hovered, setHovered] = useState(false);

  const avgEnergy =
    spectrum.length > 0
      ? spectrum.reduce((acc, v) => acc + v, 0) / spectrum.length
      : 0;

  const trackLabel = (activeTrackTitle ?? 'SHINE & GLOW').toUpperCase();
  const outerOpacity = hovered ? 0.28 : 1;

  return (
    /* 65% logo width + 20% extended outer hover zone (px-[10%] py-6) so hovering even outside the logo works */
    <div className="w-full flex flex-col items-center relative">
      <button
        type="button"
        onClick={onToggleFeaturedSong}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-label={
          isPlaying
            ? `Stop ${trackLabel} from Waveform Logo`
            : `Play ${trackLabel} from Waveform Logo`
        }
        className="group relative w-[96%] sm:w-[90%] md:w-[82%] max-w-5xl px-[8%] sm:px-[10%] py-5 sm:py-6 focus:outline-none cursor-pointer flex flex-col items-center"
      >
        <div className="w-full flex flex-col items-center">
          <svg
            viewBox="0 0 440 165"
            className="w-full h-auto overflow-visible"
            role="img"
            aria-label="Waveform Production animated waveform emblem"
          >
            {/* Center Horizon Axis */}
            <line
              x1="18"
              x2="422"
              y1="82"
              y2="82"
              stroke="currentColor"
              strokeWidth="1.25"
              style={{ opacity: outerOpacity * 0.85 }}
              className="text-[var(--wf-ink)] transition-opacity duration-200"
            />

            {/* Left Waveform Bars (audio-reactive when playing, playing-effect shimmer on hover) */}
            <g style={{ opacity: outerOpacity }} className="transition-opacity duration-200">
              {LEFT_BARS.map((bar, idx) => {
                const energy = spectrum[idx % spectrum.length] ?? 0;
                const liveHeight = isPlaying
                  ? Math.max(10, bar.h * (0.45 + energy * 1.1))
                  : bar.h;
                const topY = 82 - liveHeight / 2 + bar.yOffset;

                return (
                  <rect
                    key={`lb-${bar.x}`}
                    x={bar.x}
                    y={topY}
                    width="4.5"
                    height={liveHeight}
                    rx="2.25"
                    fill="currentColor"
                    style={{
                      animationDelay: `${idx * (hovered ? 65 : 110)}ms`,
                    }}
                    className={`text-[var(--wf-ink)] transition-[height,y] duration-75 ${
                      isPlaying
                        ? ''
                        : hovered
                          ? 'logo-bar-hover-play'
                          : 'logo-bar-idle'
                    }`}
                  />
                );
              })}
            </g>

            {/* Focus Spotlight: Central Play / Stop Icon */}
            <g
              className={`transition-transform duration-200 origin-[214px_82px] ${
                hovered ? 'scale-110' : ''
              }`}
            >
              <polygon points="196,60 238,82 196,104" fill="var(--wf-bg-deep)" />
              {isPlaying ? (
                <rect
                  x="202"
                  y="70"
                  width="22"
                  height="24"
                  rx="2"
                  fill="currentColor"
                  className="text-[var(--wf-ink)]"
                />
              ) : (
                <polygon
                  points="199,64 232,82 199,100"
                  fill="currentColor"
                  className="text-[var(--wf-ink)]"
                />
              )}
            </g>

            {/* Inline Micro Label beneath Play/Stop icon when hovered or playing */}
            {(hovered || isPlaying) && (
              <text
                x="213"
                y="124"
                textAnchor="middle"
                fill="currentColor"
                className="text-[var(--wf-ink)] font-[var(--font-mono)] text-[9px] tracking-[0.22em] uppercase font-bold"
              >
                {isPlaying ? 'STOP' : 'PLAY'}
              </text>
            )}

            {/* Right Waveform Bars */}
            <g style={{ opacity: outerOpacity }} className="transition-opacity duration-200">
              {RIGHT_BARS.map((bar, idx) => {
                const specIdx = (LEFT_BARS.length + idx) % Math.max(1, spectrum.length);
                const energy = spectrum[specIdx] ?? 0;
                const liveHeight = isPlaying
                  ? Math.max(10, bar.h * (0.45 + energy * 1.15))
                  : bar.h;
                const topY = 82 - liveHeight / 2;

                return (
                  <rect
                    key={`rb-${bar.x}`}
                    x={bar.x}
                    y={topY}
                    width="4.5"
                    height={liveHeight}
                    rx="2.25"
                    fill="currentColor"
                    style={{
                      animationDelay: `${(idx + 6) * (hovered ? 70 : 120)}ms`,
                    }}
                    className={`text-[var(--wf-ink)] transition-[height,y] duration-75 ${
                      isPlaying
                        ? ''
                        : hovered
                          ? 'logo-bar-hover-play'
                          : 'logo-bar-idle'
                    }`}
                  />
                );
              })}
            </g>

            {/* 4 Concentric Acoustic / Vinyl Arcs on the Right */}
            <g style={{ opacity: outerOpacity }} className="transition-opacity duration-200">
              {ARCS.map((arc, idx) => {
                const cx = 318;
                const cy = 82;
                const r = arc.r + (isPlaying ? avgEnergy * (4 + idx * 2) : 0);
                const startAngle = -74 * (Math.PI / 180);
                const endAngle = 74 * (Math.PI / 180);
                const x1 = cx + r * Math.cos(startAngle);
                const y1 = cy + r * Math.sin(startAngle);
                const x2 = cx + r * Math.cos(endAngle);
                const y2 = cy + r * Math.sin(endAngle);

                const topGapY = cy - 7;
                const botGapY = cy + 7;
                const dxTop = Math.sqrt(Math.max(0, r * r - 49));
                const topEndX = cx + dxTop;
                const botStartX = cx + dxTop;

                return (
                  <g
                    key={`arc-${arc.r}`}
                    style={{
                      animationDelay: arc.delay,
                      opacity: isPlaying ? Math.min(1, 0.45 + avgEnergy * 0.9) : undefined,
                    }}
                    className={`text-[var(--wf-ink)] transition-all duration-200 ${
                      isPlaying ? '' : 'logo-arc-idle'
                    }`}
                  >
                    <path
                      d={`M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${topEndX.toFixed(1)} ${topGapY}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={arc.strokeWidth}
                      strokeLinecap="round"
                    />
                    <path
                      d={`M ${botStartX.toFixed(1)} ${botGapY} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={arc.strokeWidth}
                      strokeLinecap="round"
                    />
                  </g>
                );
              })}
            </g>
          </svg>

          {/* Wordmark + Tagline matching LOGOS.pdf typography */}
          <div className="mt-2 sm:mt-3 flex flex-col items-center select-none px-2">
            <span className="font-[var(--font-headline)] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-[0.16em] sm:tracking-[0.2em] uppercase text-[var(--wf-ink)] leading-none">
              WAVEFORM
            </span>
            <span className="font-[var(--font-headline)] text-base sm:text-xl md:text-2xl font-normal tracking-[0.24em] sm:tracking-[0.28em] uppercase text-[var(--wf-ink)] mt-2 sm:mt-2.5">
              PRODUCTION
            </span>
            <span className="font-[var(--font-mono)] text-[10px] sm:text-xs tracking-[0.22em] sm:tracking-[0.28em] uppercase text-[var(--wf-ink-muted)] mt-3">
              SHAPING SOUNDS, CRAFTING HITS
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}
