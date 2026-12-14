import showData from './shows.json';

export type CurrentShow = {
  active: boolean;
  title: string;
  slug: string;
  description?: string;
  image?: string;
  'scheduled-day': string;
  'scheduled-time'?: string | null;
};

const shows: CurrentShow[] = showData;

export const activeShows = shows.filter((show) => show.active);
export const regularShows = activeShows.filter((show) => show['scheduled-day'] !== 'Special');
export const specialShows = activeShows.filter((show) => show['scheduled-day'] === 'Special');

export const LCR_LOGO_PATH = '/assets/lcr-logo.png';

export function getShowPagePath(show: CurrentShow) {
  return `/shows/${show.slug}`;
}

export function getShowImage(show: CurrentShow) {
  return show.image || LCR_LOGO_PATH;
}
