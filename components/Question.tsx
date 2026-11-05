"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import Bubble from "@/components/Bubble";
import { CHOICES, EVIDENCE, SUMMARY, type Choice, type Evidence, type Focus } from "@/lib/content";

gsap.registerPlugin(Flip);

const FOCUS_KEYS: { id: Focus; letter: string }[] = [
  { id: "software", letter: "S" },
  { id: "ai", letter: "A" },
  { id: "product", letter: "P" },
];

function isChoice(value: string | null): value is Choice {
  return CHOICES.some((choice) => choice.id === value);
}

function ordered(choice: Choice): Evidence[] {
  if (choice === "all") return EVIDENCE;
  return [
    ...EVIDENCE.filter((item) => item.focus.includes(choice)),
    ...EVIDENCE.filter((item) => !item.focus.includes(choice)),
  ];
}

export default function Question() {
  const [choice, setChoice] = useState<Choice>("all");
  const listRef = useRef<HTMLOListElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);

  // Tailored links: dkadur.com/?for=ai opens with that answer already marked.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("for");
    if (isChoice(requested)) setChoice(requested);
  }, []);

  useLayoutEffect(() => {
    const state = flipState.current;
    if (!state) return;
    flipState.current = null;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    Flip.from(state, { duration: 0.55, ease: "power3.inOut", stagger: 0.015 });
  }, [choice]);

  const answer = (next: Choice) => {
    if (next === choice) return;
    flipState.current = Flip.getState(listRef.current!.querySelectorAll(".row"));
    setChoice(next);
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("for");
    else url.searchParams.set("for", next);
    window.history.replaceState(null, "", url);
  };

  return (
    <section className="question">
      <fieldset>
        <legend>
          <span className="q-number">Question 1</span>
          <span className="q-text">What do you want to see?</span>
        </legend>
        <div className="q-options">
          {CHOICES.map((option) => (
            <label key={option.id} className="q-option">
              <input
                className="sr-only"
                type="radio"
                name="focus"
                value={option.id}
                checked={choice === option.id}
                onChange={() => answer(option.id)}
              />
              <Bubble letter={option.letter} filled={choice === option.id} />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <p className="summary" aria-live="polite">
        {SUMMARY[choice]}
      </p>

      <div className="key" aria-hidden="true">
        <span>Evidence</span>
        <span>Software · AI · Product</span>
      </div>

      <ol ref={listRef} className="rows">
        {ordered(choice).map((item) => (
          <li key={item.id} data-flip-id={item.id} className="row">
            <div className="row-copy">
              <h2>{item.title}</h2>
              <p>{item.detail}</p>
              <p className="row-where">
                {item.href ? <a href={item.href}>{item.where}</a> : item.where}
              </p>
            </div>
            <div
              className="row-bubbles"
              role="img"
              aria-label={`Relevant to ${item.focus.join(" and ")}`}
            >
              {FOCUS_KEYS.map((key) => (
                <Bubble key={key.id} letter={key.letter} filled={item.focus.includes(key.id)} />
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
