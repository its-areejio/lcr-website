// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { useEffect, useState } from 'react';
import { apiUrl } from './apiUrl';

export type CurrentShow = Record<string, unknown>;

export type ShowDetails = {
  active: boolean;
  title: string;
  slug: string;
  description?: string;
  image?: string;
};

export type ScheduledShow = ShowDetails & {
  dow: number;
  startTime: string;
};

export type LiveStatus = {
  isLive: boolean;
  show: CurrentShow | null;
  showName?: string;
};

const POLL_INTERVAL_MS = 15000;
const CURRENT_SHOW_URL = apiUrl('currentshow');
export const LCR_LOGO_PATH = '/assets/lcr-logo.png';
const WEEKDAY_NUMBERS: Record<string, number> = {
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
  Sunday: 7,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseShowDetails(value: unknown, context: string): ShowDetails {
  if (
    !isRecord(value)
    || typeof value.title !== 'string'
    || typeof value.slug !== 'string'
  ) {
    throw new Error(`${context} did not include valid show details`);
  }

  return {
    active: value.active === true
      || (typeof value.active === 'string' && value.active.toLowerCase() === 'true'),
    title: value.title,
    slug: value.slug,
    description: typeof value.description === 'string' ? value.description : undefined,
    image: typeof value.image === 'string' ? value.image : undefined,
  };
}

async function getScheduleSlots(): Promise<Array<{ dow: number; showSlug: string; startTime: string }>> {
  const response = await fetch(apiUrl('scheduleslot'), {
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`Schedule request failed (${response.status} ${response.statusText})`);
  }

  const payload: unknown = await response.json();
  if (!Array.isArray(payload)) {
    throw new Error('Schedule response was not a list');
  }

  return payload.map((slot: unknown, index: number) => {
    if (
      !isRecord(slot)
      || typeof slot.dow !== 'number'
      || !Number.isInteger(slot.dow)
      || slot.dow < 1
      || slot.dow > 7
      || typeof slot.showSlug !== 'string'
      || typeof slot.startTime !== 'string'
    ) {
      throw new Error(`Schedule response contained an invalid slot at index ${index}`);
    }

    return {
      dow: slot.dow,
      showSlug: slot.showSlug,
      startTime: slot.startTime,
    };
  });
}

export async function getShowBySlug(slug: string): Promise<ShowDetails> {
  const response = await fetch(apiUrl(`show/${encodeURIComponent(slug)}`), {
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`Show request failed (${response.status} ${response.statusText})`);
  }

  return parseShowDetails(await response.json(), `Show "${slug}" response`);
}

export function getReadableShowSlug(showName: string): string {
  return showName
    .trim()
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export async function getAllShows(): Promise<ShowDetails[]> {
  const response = await fetch(apiUrl('show/'), {
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`Shows request failed (${response.status} ${response.statusText})`);
  }

  const payload: unknown = await response.json();
  if (!Array.isArray(payload)) {
    throw new Error('Shows response was not a list');
  }

  return payload.map((show: unknown, index: number) => (
    parseShowDetails(show, `Shows response at index ${index}`)
  ));
}

async function getShowsForSlots(
  slots: Array<{ dow: number; showSlug: string; startTime: string }>,
): Promise<ScheduledShow[]> {
  const uniqueSlugs = [...new Set(slots.map((slot) => slot.showSlug))];
  const showDetails = await Promise.all(uniqueSlugs.map((slug) => getShowBySlug(slug)));
  const showsBySlug = new Map(showDetails.map((show) => [show.slug, show]));

  return slots
    .map((slot) => {
      const show = showsBySlug.get(slot.showSlug);
      if (!show) {
        throw new Error(`Schedule references an unknown show "${slot.showSlug}"`);
      }

      return {
        ...show,
        dow: slot.dow,
        startTime: slot.startTime,
      };
    })
    .sort((first, second) => first.dow - second.dow || first.startTime.localeCompare(second.startTime));
}

function getTodayDayNumber(): number {
  const weekday = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    timeZone: 'Europe/London',
  }).format(new Date());
  const dayNumber = WEEKDAY_NUMBERS[weekday];

  if (!dayNumber) {
    throw new Error(`Unable to determine the current weekday "${weekday}"`);
  }

  return dayNumber;
}

export async function getShowsForDay(dow: number): Promise<ScheduledShow[]> {
  if (!Number.isInteger(dow) || dow < 1 || dow > 7) {
    throw new Error(`Invalid day of week "${dow}"`);
  }

  const slots = (await getScheduleSlots()).filter((slot) => slot.dow === dow);
  return getShowsForSlots(slots);
}

export async function getTodayShows(): Promise<ScheduledShow[]> {
  return getShowsForDay(getTodayDayNumber());
}

export async function getWeeklyShows(): Promise<ScheduledShow[]> {
  return getShowsForSlots(await getScheduleSlots());
}

export function getShowPagePath(show: { slug: string }): string {
  return `/shows/${show.slug}`;
}

export function getShowImage(show: { image?: string }): string {
  return show.image || LCR_LOGO_PATH;
}

export function getShowValue(show: CurrentShow | null, fields: string[]): string {
  if (!show) {
    return '';
  }

  for (const field of fields) {
    const value = show[field];
    if (typeof value === 'string' && value.trim()) {
      return value.trim();
    }
    if (Array.isArray(value)) {
      const text = value.filter((item) => typeof item === 'string' && item.trim()).join(', ');
      if (text) {
        return text;
      }
    }
  }

  return '';
}

function waitForNextPoll(signal: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    const finish = () => {
      window.clearTimeout(timeoutId);
      signal.removeEventListener('abort', finish);
      resolve();
    };
    const timeoutId = window.setTimeout(finish, POLL_INTERVAL_MS);

    if (signal.aborted) {
      finish();
    } else {
      signal.addEventListener('abort', finish, { once: true });
    }
  });
}

export async function checkLive(
  onUpdate: (status: LiveStatus) => void,
  signal: AbortSignal,
): Promise<void> {
  while (!signal.aborted) {
    const response = await fetch(CURRENT_SHOW_URL, {
      headers: { Accept: 'application/json' },
      signal,
    });

    if (!response.ok) {
      throw new Error(`Current show request failed (${response.status} ${response.statusText})`);
    }

    const payload: unknown = await response.json();
    if (!isRecord(payload) || !('show' in payload) || (payload.show !== null && !isRecord(payload.show))) {
      throw new Error('Current show response did not include a valid show field');
    }

    const show = payload.show;
    const trackData = isRecord(payload.trackData) ? payload.trackData : null;
    const rawTrack = trackData && isRecord(trackData.raw) ? trackData.raw : null;
    const showName = show
      ? getShowValue(show, ['title', 'name', 'showName'])
        || (rawTrack && typeof rawTrack.title === 'string' ? rawTrack.title.trim() : undefined)
      : undefined;

    onUpdate({
      isLive: show !== null,
      show,
      showName: showName || undefined,
    });

    await waitForNextPoll(signal);
  }
}

export function useLiveShow(enabled = true) {
  const [isLive, setIsLive] = useState<boolean | null>(null);
  const [showName, setShowName] = useState('');
  const [showDetails, setShowDetails] = useState<ShowDetails | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!enabled) {
      setIsLive(false);
      setShowName('');
      setShowDetails(null);
      setError('');
      return;
    }

    const controller = new AbortController();

    checkLive(({ isLive: live, showName: currentName }) => {
      setIsLive(live);
      setShowName(currentName || '');
    }, controller.signal).catch((requestError: unknown) => {
      if (!controller.signal.aborted) {
        console.error('Unable to determine the current live show', requestError);
        setError('Unable to check the current show.');
      }
    });

    return () => controller.abort();
  }, [enabled]);

  useEffect(() => {
    if (!enabled || isLive !== true) {
      setShowDetails(null);
      if (isLive === false) {
        setError('');
      }
      return;
    }

    if (!showName) {
      setShowDetails(null);
      setError('The current show name is unavailable.');
      return;
    }

    const slug = getReadableShowSlug(showName);
    if (!slug) {
      setShowDetails(null);
      setError('Unable to identify the current show.');
      return;
    }

    let isMounted = true;
    setShowDetails(null);
    setError('');

    getShowBySlug(slug)
      .then((details) => {
        if (isMounted) {
          setShowDetails(details);
          setError('');
        }
      })
      .catch((requestError: unknown) => {
        console.error(`Unable to load show information for "${slug}"`, requestError);
        if (isMounted) {
          setError('Current show details are unavailable.');
        }
      });

    return () => {
      isMounted = false;
    };
  }, [enabled, isLive, showName]);

  return {
    isLive: isLive === true,
    liveStatus: isLive,
    showName,
    showDetails,
    error,
  };
}
