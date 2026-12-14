// Type checking is disabled for this component because the project currently
// lacks React's JSX type declarations.
// @ts-nocheck
import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { getCurrentSong } from '../services/songService';

export default function ListenLive() {
  const [destination, setDestination] = useState('');
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let isMounted = true;

    getCurrentSong()
      .then((song) => {
        if (isMounted) {
          setDestination(song.show ? '/listen-live/show' : '/listen-live/sustain');
        }
      })
      .catch((error: unknown) => {
        console.error('Unable to determine the current show', error);
        if (isMounted) {
          setLoadError('Unable to check what is currently on air.');
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  if (destination) {
    return <Navigate to={destination} replace />;
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#f3f4f6] px-5 text-[#111827]">
      <p role={loadError ? 'alert' : 'status'}>
        {loadError || 'Checking what is currently on air...'}
      </p>
      <Link to="/listen-live/sustain" className="text-[#1e9bf0] underline">
        Continue to Sustain
      </Link>
    </main>
  );
}
