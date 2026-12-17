// Type checking is disabled for this hook because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { useEffect, useState } from 'react';
import {
  checkLive,
  getReadableShowSlug,
  getShowBySlug,
  type ShowDetails,
} from '../services/showService';

export default function useLiveShow(enabled = true) {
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
