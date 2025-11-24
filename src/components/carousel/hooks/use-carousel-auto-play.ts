import type { EmblaCarouselType } from 'embla-carousel';

import { useState, useEffect, useCallback } from 'react';

import type { UseCarouselAutoPlayReturn } from '../types';

// ----------------------------------------------------------------------

export function useCarouselAutoPlay(mainApi?: EmblaCarouselType): UseCarouselAutoPlayReturn {
  const [isPlaying, setIsPlaying] = useState(false);

  const onClickAutoplay = useCallback(
    (callback: () => void) => {
      const autoplay = mainApi?.plugins()?.autoplay as any;
      if (!autoplay) return;

      const resetOrStop = (
        (autoplay.options as any).stopOnInteraction === false ? autoplay.reset : autoplay.stop
      ) as () => void;

      resetOrStop();
      callback();
    },
    [mainApi]
  );

  const onTogglePlay = useCallback(() => {
    const autoplay = mainApi?.plugins()?.autoplay as any;
    if (!autoplay) return;

    const playOrStop = (
      (autoplay as any).isPlaying() ? autoplay.stop : autoplay.play
    ) as () => void;
    playOrStop();
  }, [mainApi]);

  useEffect(() => {
    if (!mainApi) return;
    
    const autoplay = mainApi.plugins()?.autoplay as any;
    if (!autoplay) return;

    setIsPlaying((autoplay as any).isPlaying());
    mainApi
      .on('autoplay:play' as any, () => setIsPlaying(true))
      .on('autoplay:stop' as any, () => setIsPlaying(false))
      .on('reInit', () => setIsPlaying(false));
  }, [mainApi]);

  return { isPlaying, onTogglePlay, onClickAutoplay };
}
