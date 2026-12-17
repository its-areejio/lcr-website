import { apiUrl } from './apiUrl';

export type CurrentSong = {
  title: string;
  artist?: string;
  coverUrl?: string;
  show?: {
    slug?: string;
  };
};

export type RecentTrack = {
  title: string;
  artist?: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export async function getCurrentSong(): Promise<CurrentSong> {
  const response = await fetch(apiUrl('songs/now'), {
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Current song request failed (${response.status} ${response.statusText})`);
  }

  const payload: unknown = await response.json();
  const trackData: unknown = isRecord(payload) && isRecord(payload.trackData)
    ? payload.trackData
    : payload;
  const track: unknown = isRecord(trackData) && isRecord(trackData.raw)
    ? trackData.raw
    : trackData;
  const genius = isRecord(trackData) && isRecord(trackData.genius)
    ? trackData.genius
    : undefined;
  const showData = isRecord(payload) && isRecord(payload.show)
    ? payload.show
    : isRecord(trackData) && isRecord(trackData.show)
      ? trackData.show
      : undefined;

  if (!isRecord(track) || typeof track.title !== 'string') {
    throw new Error('Current song response did not include a title');
  }

  return {
    title: track.title,
    artist: genius && typeof genius.artist_names === 'string' ? genius.artist_names : undefined,
    coverUrl: genius && typeof genius.header_image_url === 'string' ? genius.header_image_url : undefined,
    show: showData
      ? { slug: typeof showData.slug === 'string' ? showData.slug : undefined }
      : undefined,
  };
}

export async function getRecentTracks(): Promise<RecentTrack[]> {
  const response = await fetch(apiUrl('songs/recent?limit=5&skip=1'), {
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Recent tracks request failed (${response.status} ${response.statusText})`);
  }

  const payload: unknown = await response.json();
  if (!Array.isArray(payload)) {
    throw new Error('Recent tracks response was not a list');
  }

  return payload.filter(isRecord).map((track) => {
    if (typeof track.title !== 'string') {
      throw new Error('Recent track response did not include a title');
    }

    return {
      title: track.title,
      artist: typeof track.artist === 'string' ? track.artist : undefined,
    };
  });
}