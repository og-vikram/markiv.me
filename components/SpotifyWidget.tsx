"use client";

import { useEffect, useState } from "react";
import { IconArrowUpRight, IconBrandSpotify } from "@tabler/icons-react";
import { profile } from "@/lib/content";
import type { NowPlaying } from "@/lib/spotify";

const nowPlayingFallback: NowPlaying = { isPlaying: false };
const equalizerBarHeights = ["h-[6px]", "h-[12px]", "h-[8px]", "h-[14px]"];

export default function SpotifyWidget() {
  const [nowPlaying, setNowPlaying] =
    useState<NowPlaying>(nowPlayingFallback);
  const [artFailed, setArtFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const response = await fetch("/api/spotify", { cache: "no-store" });
        if (!response.ok) return;
        const next = (await response.json()) as NowPlaying;
        if (!cancelled) {
          setNowPlaying(next);
          setArtFailed(false);
        }
      } catch {
        // Keep the idle state if Spotify can't be reached.
      }
    };

    load();
    const interval = window.setInterval(load, 60000);

    const handleVisibility = () => {
      if (document.visibilityState === "visible") load();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const isPlaying = nowPlaying.isPlaying;
  const href = isPlaying ? nowPlaying.songUrl : profile.spotify;
  const showArt =
    isPlaying && Boolean(nowPlaying.albumImageUrl) && !artFailed;
  const title = isPlaying ? nowPlaying.title : "Not playing";
  const subtitle = isPlaying ? nowPlaying.artist : "Spotify";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        isPlaying
          ? `Now playing ${nowPlaying.title} by ${nowPlaying.artist} on Spotify`
          : "Open Spotify profile"
      }
      className="group block rounded border border-light-outline-variant bg-light-surface-elevated p-gutter-md transition-colors duration-state-change hover:border-light-outline dark:border-dark-outline-variant dark:bg-dark-surface-elevated dark:hover:border-dark-outline"
    >
      <div className="flex items-center justify-between gap-gutter-sm">
        <span className="font-mono text-mono-xs text-light-outline dark:text-dark-outline">
          {isPlaying ? "Now playing" : "Spotify"}
        </span>
        <span
          aria-hidden="true"
          className={`flex h-4 items-end gap-[2px] ${
            isPlaying
              ? "text-light-accent-teal dark:text-dark-accent-teal"
              : "text-light-outline-variant dark:text-dark-outline-variant"
          }`}
        >
          {equalizerBarHeights.map((height, index) => (
            <span
              key={height}
              className={`spotify-eq-bar ${height} ${
                isPlaying ? "spotify-eq-bar--active" : ""
              }`}
              style={{ animationDelay: `${index * -180}ms` }}
            />
          ))}
        </span>
      </div>

      <div className="mt-gutter-md flex items-center gap-gutter-sm">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-sm border border-light-outline-variant bg-[linear-gradient(135deg,#f8d4e0_0%,#edd5f0_30%,#d7cdf2_55%,#c7dcf4_78%,#d9e8fa_100%)] dark:border-dark-outline-variant dark:opacity-90">
          {showArt ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={nowPlaying.albumImageUrl}
              src={nowPlaying.albumImageUrl}
              alt=""
              loading="lazy"
              onError={() => setArtFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-light-primary">
              <IconBrandSpotify size={22} stroke={1.6} aria-hidden="true" />
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate font-body text-title-sm text-light-on-surface dark:text-dark-on-surface">
            {title}
          </p>
          <p className="truncate font-body text-[13px] leading-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="mt-gutter-md flex items-center gap-1 font-mono text-mono-xs text-light-accent-teal dark:text-dark-accent-teal">
        <span className="underline-offset-4 group-hover:underline">
          {isPlaying ? "Open in Spotify" : "Open profile"}
        </span>
        <IconArrowUpRight size={13} stroke={1.7} aria-hidden="true" />
      </div>
    </a>
  );
}
