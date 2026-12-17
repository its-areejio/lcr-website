// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import ListenLiveSustain from './ListenLiveSustain';
import { checkLive } from '../services/showService';

export default function ListenLive() {
  const [isLive, setIsLive] = useState(false);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    checkLive(({ isLive: live }) => {
      setIsLive(live);
      setLoadError('');
    }, controller.signal).catch((error: unknown) => {
      if (!controller.signal.aborted) {
        console.error('Unable to determine the current show', error);
      }
    });

    return () => controller.abort();
  }, []);

  if (isLive) {
    return <Navigate to="/listen-live/show" replace />;
  }

  return (
    <>
      <ListenLiveSustain />
      {loadError && (
        <p className="bg-[#f3f4f6] px-5 pb-4 text-center text-sm text-[#6b7280]" role="alert">
          {loadError}
        </p>
      )}
    </>
  );
}
