import { apiUrl } from './apiUrl';

export type RecentEpisode = {
  id: string;
  title: string;
  showSlug?: string;
  publishTime: string;
  number: number;
};

export type ShowEpisode = {
  id: string;
  title: string;
  description?: string;
  createdAt: string;
  audioUrl: string;
  number: number;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function hasSpecialLabel(value: unknown): boolean {
  const labels = Array.isArray(value) ? value : [value];
  return labels.some(
    (label) => typeof label === 'string' && /\bspecials?\b/i.test(label),
  );
}

function isSpecialEpisode(episode: Record<string, unknown>): boolean {
  return episode.special === true
    || episode.isSpecial === true
    || ['type', 'tags', 'category', 'label', 'title', 'special'].some((field) => hasSpecialLabel(episode[field]));
}

function getAudioUrlFromMetafile(metafileUrl: string): string {
  const url = new URL(metafileUrl);

  if (!url.pathname.toLowerCase().endsWith('.json')) {
    throw new Error('Episode metafile URL did not point to a JSON file');
  }

  url.pathname = url.pathname.replace(/\.json$/i, '.mp3');
  return url.href;
}

export async function getRecentEpisodes(): Promise<RecentEpisode[]> {
  const response = await fetch(apiUrl('episode?limit=5'), {
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Recent episodes request failed (${response.status} ${response.statusText})`);
  }

  const payload: unknown = await response.json();

  if (!Array.isArray(payload)) {
    throw new Error('Recent episodes response was not a list');
  }

  return payload.map((episode: unknown, index: number) => {
    if (
      !isRecord(episode)
      || typeof episode._id !== 'string'
      || typeof episode.title !== 'string'
      || typeof episode.publishTime !== 'string'
      || Number.isNaN(Date.parse(episode.publishTime))
    ) {
      throw new Error(`Recent episodes response contained an invalid episode at index ${index}`);
    }

    return {
      id: episode._id,
      title: episode.title,
      showSlug: typeof episode.showSlug === 'string' ? episode.showSlug : undefined,
      publishTime: episode.publishTime,
      number: index + 1,
    };
  });
}

export async function getShowEpisodes(showSlug: string): Promise<ShowEpisode[]> {
  const response = await fetch(
    apiUrl(`episode/byshow/${encodeURIComponent(showSlug)}`),
    {
      headers: {
        Accept: 'application/json',
      },
    },
  );

  if (!response.ok) {
    throw new Error(`Show episodes request failed (${response.status} ${response.statusText})`);
  }

  const payload: unknown = await response.json();

  if (!Array.isArray(payload)) {
    throw new Error('Show episodes response was not a list');
  }

  const episodes: Omit<ShowEpisode, 'number'>[] = [];
  payload.forEach((episode: unknown, index: number) => {
    if (!isRecord(episode)) {
      throw new Error(`Show episodes response contained an invalid episode at index ${index}`);
    }

    if (isSpecialEpisode(episode)) {
      return;
    }

    if (
      typeof episode._id !== 'string'
      || typeof episode.title !== 'string'
      || typeof episode.createdAt !== 'string'
      || typeof episode.metafile !== 'string'
      || Number.isNaN(Date.parse(episode.createdAt))
    ) {
      throw new Error(`Show episodes response contained an invalid episode at index ${index}`);
    }

    episodes.push({
      id: episode._id,
      title: episode.title,
      description: typeof episode.description === 'string' ? episode.description : undefined,
      createdAt: episode.createdAt,
      audioUrl: getAudioUrlFromMetafile(episode.metafile),
    });
  });

  episodes.sort((first, second) => Date.parse(second.createdAt) - Date.parse(first.createdAt));

  return episodes.map((episode, index) => ({
    ...episode,
    number: episodes.length - index,
  }));
}
