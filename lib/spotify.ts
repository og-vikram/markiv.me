import { profile } from "./content";

export type NowPlaying =
  | { isPlaying: false }
  | {
      isPlaying: true;
      title: string;
      artist: string;
      album: string;
      albumImageUrl: string;
      songUrl: string;
    };

type SpotifyTokenResponse = {
  access_token?: string;
};

type SpotifyCurrentlyPlaying = {
  is_playing?: boolean;
  item?: {
    name?: string;
    artists?: { name?: string }[];
    album?: {
      name?: string;
      images?: { url?: string }[];
    };
    external_urls?: { spotify?: string };
  } | null;
};

const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";
const NOW_PLAYING_ENDPOINT =
  "https://api.spotify.com/v1/me/player/currently-playing";

export async function getNowPlaying(): Promise<NowPlaying> {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    return { isPlaying: false };
  }

  try {
    const tokenResponse = await fetch(TOKEN_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(
          `${clientId}:${clientSecret}`
        ).toString("base64")}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: refreshToken,
      }),
      cache: "no-store",
    });

    if (!tokenResponse.ok) {
      return { isPlaying: false };
    }

    const tokenData = (await tokenResponse.json()) as SpotifyTokenResponse;
    if (!tokenData.access_token) {
      return { isPlaying: false };
    }

    const nowPlayingResponse = await fetch(NOW_PLAYING_ENDPOINT, {
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`,
      },
      cache: "no-store",
    });

    if (nowPlayingResponse.status === 204 || !nowPlayingResponse.ok) {
      return { isPlaying: false };
    }

    const nowPlaying =
      (await nowPlayingResponse.json()) as SpotifyCurrentlyPlaying;
    const item = nowPlaying.item;

    if (!nowPlaying.is_playing || !item?.name) {
      return { isPlaying: false };
    }

    return {
      isPlaying: true,
      title: item.name,
      artist:
        item.artists
          ?.map((artist) => artist.name)
          .filter(Boolean)
          .join(", ") ?? "",
      album: item.album?.name ?? "",
      albumImageUrl: item.album?.images?.[0]?.url ?? "",
      songUrl: item.external_urls?.spotify ?? profile.spotify,
    };
  } catch {
    return { isPlaying: false };
  }
}
