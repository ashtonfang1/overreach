import { useEffect, useRef, useState } from 'react';

/**
 * Track a short "Copied" state for a copy button.
 * Pass a key that changes when the copied content changes to reset the state.
 */
export function useCopyFeedback(resetKey: string): [boolean, () => void] {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    setCopied((value) => (resetKey ? false : value));
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [resetKey]);

  const flash = () => {
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1900);
  };

  return [copied, flash];
}
