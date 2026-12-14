export type CurrentSong = {
  title: string;
  artist?: string;
  coverUrl?: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export async function getCurrentSong(): Promise<CurrentSong> {
  const response = await fetch('/lcr-api/api/public/songs/now', {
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

  if (!isRecord(track) || typeof track.title !== 'string') {
    throw new Error('Current song response did not include a title');
  }

  return {
    title: track.title,
    artist: genius && typeof genius.artist_names === 'string' ? genius.artist_names : undefined,
    coverUrl: genius && typeof genius.header_image_url === 'string' ? genius.header_image_url : undefined,
  };
}