import { useInView, useReducedMotion } from "framer-motion";
import { Fragment, useEffect, useRef } from "react";

const frameInterval = 44;

function shuffleCharacter(character: string) {
  if (!/[a-z0-9]/i.test(character) || character === "I") return character;

  let characters = "ACELNSTVXZ";
  if (/[0-9]/.test(character)) characters = "0123456789";
  if (/[fijlrt]/.test(character)) characters = "fijlrt";
  const next = characters[Math.floor(Math.random() * characters.length)];
  return character === character.toLowerCase() ? next.toLowerCase() : next;
}

export function ScrambleText({ text, className, duration = 560 }: {
  text: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { amount: .35, once: true });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!ref.current || !inView || reducedMotion) return;

    const element = ref.current;
    const previews = element.querySelectorAll<HTMLElement>(".scramble-preview");
    const words = text.trim().split(/\s+/);
    const characterCount = words.reduce((total, word) => total + word.length, 0);
    const start = performance.now();
    let frame = 0;
    let lastStep = -1;

    function update(now: number) {
      const elapsed = now - start;
      if (elapsed >= duration) {
        delete element.dataset.scrambling;
        return;
      }

      const step = Math.floor(elapsed / frameInterval);
      if (step !== lastStep) {
        const resolved = Math.floor(elapsed / duration * characterCount);
        let offset = 0;
        previews.forEach((preview, index) => {
          const word = words[index];
          preview.dataset.characters = Array.from(word, (character, position) => (
            offset + position < resolved ? character : shuffleCharacter(character)
          )).join("");
          offset += word.length;
        });
        element.dataset.scrambling = "true";
        lastStep = step;
      }

      frame = requestAnimationFrame(update);
    }

    frame = requestAnimationFrame(update);
    return () => {
      cancelAnimationFrame(frame);
      delete element.dataset.scrambling;
    };
  }, [duration, inView, reducedMotion, text]);

  return (
    <span className={className ? `scramble-text ${className}` : "scramble-text"} ref={ref}>
      {text.split(/(\s+)/).map((part, index) => (
        /\S/.test(part) ? (
          <span className="scramble-word" key={index}>
            <span className="scramble-original">{part}</span>
            <span className="scramble-preview" aria-hidden="true" />
          </span>
        ) : <Fragment key={index}>{part}</Fragment>
      ))}
    </span>
  );
}
