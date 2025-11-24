import type { EmblaCarouselType } from 'embla-carousel';

import { useState, useEffect, useCallback } from 'react';

import type { UseCarouselAutoPlayReturn } from '../types';

// ----------------------------------------------------------------------

export function useCarouselAutoScroll(mainApi?: EmblaCarouselType): UseCarouselAutoPlayReturn {
  const [isPlaying, setIsPlaying] = useState(false);

  const onClickAutoplay = useCallback(
    (callback: () => void) => {
      const autoScroll = mainApi?.plugins()?.autoScroll as any;
      if (!autoScroll) return;

      // Type assertion for autoScroll options that may not be in type definition
      const autoScrollOptions = autoScroll.options as { stopOnInteraction?: boolean };
      const resetOrStop =
        autoScrollOptions.stopOnInteraction === false ? autoScroll.reset : autoScroll.stop;

      resetOrStop();
      callback();
    },
    [mainApi]
  );

  const onTogglePlay = useCallback(() => {
    const autoScroll = mainApi?.plugins()?.autoScroll as any;
    if (!autoScroll) return;

    const playOrStop = (
      (autoScroll as any).isPlaying() ? autoScroll.stop : autoScroll.play
    ) as () => void;
    playOrStop();
  }, [mainApi]);

  useEffect(() => {
    if (!mainApi) return;
    
    const autoScroll = mainApi.plugins()?.autoScroll as any;
    if (!autoScroll) return;

    setIsPlaying((autoScroll as any).isPlaying());
    mainApi
      .on('autoScroll:play' as any, () => setIsPlaying(true))
      .on('autoScroll:stop' as any, () => setIsPlaying(false))
      .on('reInit', () => setIsPlaying(false));
  }, [mainApi]);

  return { isPlaying, onTogglePlay, onClickAutoplay };
}
