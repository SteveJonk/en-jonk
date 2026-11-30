'use client';

import { useState, type ReactNode } from 'react';
import { btnOutline } from '@/components/site/Links';

/** Renders the first `step` items, then `step` more per click until all are shown. */
export function ShowMore({ items, step, label }: { items: ReactNode[]; step: number; label: string }) {
  const [shown, setShown] = useState(step);

  return (
    <>
      <ol className='mt-14 divide-y divide-ink/10 border-y border-ink/10 md:mt-20'>{items.slice(0, shown)}</ol>
      {shown < items.length && (
        <p className='mt-10 text-center'>
          <button type='button' className={btnOutline} onClick={() => setShown((n) => n + step)}>
            {label}
          </button>
        </p>
      )}
    </>
  );
}
