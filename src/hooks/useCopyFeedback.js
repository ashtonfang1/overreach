import { useEffect, useRef, useState } from 'react';

/**
 * Track a short "Copied" state for a copy button.
 * Pass a key that changes when the copied content changes to reset the state.
 */
export function useCopyFeedback(resetKey) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    setCopied(false);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [resetKey]);

  const flash = () => {
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1900);
  };

  return [copied, flash];
}
