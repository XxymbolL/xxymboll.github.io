'use client';

import { useEffect, useMemo, useState } from 'react';

const STATIC_LINE = 'CS Student';
const DYNAMIC_LINE = '& Blockchain CTF Enthusiast';

const TYPE_DELAY_MS = 75;
const DELETE_DELAY_MS = 110;
const HOLD_FULL_MS = 2200;
const HOLD_EMPTY_MS = 700;

type Phase = 'typing' | 'hold-full' | 'deleting' | 'hold-empty';

export default function TypingHeroTitle() {
  const target = useMemo(() => DYNAMIC_LINE, []);
  const [text, setText] = useState('');
  const [phase, setPhase] = useState<Phase>('typing');

  useEffect(() => {
    const atFull = text.length === target.length;
    const atEmpty = text.length === 0;

    const timeout = setTimeout(() => {
      if (phase === 'typing') {
        if (atFull) {
          setPhase('hold-full');
          return;
        }
        setText(target.slice(0, text.length + 1));
        return;
      }

      if (phase === 'hold-full') {
        setPhase('deleting');
        return;
      }

      if (phase === 'deleting') {
        if (atEmpty) {
          setPhase('hold-empty');
          return;
        }
        setText(target.slice(0, Math.max(0, text.length - 1)));
        return;
      }

      // hold-empty
      setPhase('typing');
    }, getDelay(phase));

    return () => clearTimeout(timeout);
  }, [phase, target, text]);

  return (
    <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
      {STATIC_LINE}{' '}
      <span className="block text-fd-muted-foreground">
        {text}
        <span className="ml-1 inline-block animate-pulse">|</span>
      </span>
    </h1>
  );
}

function getDelay(phase: Phase): number {
  if (phase === 'typing') return TYPE_DELAY_MS;
  if (phase === 'deleting') return DELETE_DELAY_MS;
  if (phase === 'hold-full') return HOLD_FULL_MS;
  return HOLD_EMPTY_MS;
}

