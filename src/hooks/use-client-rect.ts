'use client';

import { useState, useCallback, useRef, useEffect } from 'react';

// ----------------------------------------------------------------------

export type UseClientRectReturn = {
  rect: DOMRect | null;
  update: () => void;
};

export function useClientRect<T extends HTMLElement = HTMLDivElement>(): [
  (node: T | null) => void,
  UseClientRectReturn
] {
  const [rect, setRect] = useState<DOMRect | null>(null);

  const ref = useRef<T | null>(null);

  const update = useCallback(() => {
    if (ref.current) {
      setRect(ref.current.getBoundingClientRect());
    }
  }, []);

  const setRef = useCallback(
    (node: T | null) => {
      ref.current = node;
      update();
    },
    [update]
  );

  useEffect(() => {
    const handleResize = () => {
      update();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [update]);

  return [setRef, { rect, update }];
}

