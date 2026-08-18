"use client";

import { useEffect, useRef, useState } from "react";

interface TypewriterOptions {
  words: readonly string[];
  typeSpeed?: number;
  deleteSpeed?: number;
  /** Pause after a word is fully typed, before deleting. */
  pauseMs?: number;
}

/**
 * Classic type / delete / cycle effect.
 * Returns the current visible substring; render a blinking caret separately.
 */
export function useTypewriter({
  words,
  typeSpeed = 90,
  deleteSpeed = 45,
  pauseMs = 1400,
}: TypewriterOptions) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const current = words[wordIndex % words.length];

    const tick = () => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) {
          timeout.current = setTimeout(() => setDeleting(true), pauseMs);
          return;
        }
        timeout.current = setTimeout(tick, typeSpeed);
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setWordIndex((i) => (i + 1) % words.length);
          return;
        }
        timeout.current = setTimeout(tick, deleteSpeed);
      }
    };

    timeout.current = setTimeout(tick, deleting ? deleteSpeed : typeSpeed);
    return () => clearTimeout(timeout.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, deleting, wordIndex]);

  return text;
}
