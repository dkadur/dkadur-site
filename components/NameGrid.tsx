"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS: Record<string, string[]> = {
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
};

const COLS = 39;
const ROWS = 17;
const ROW_LETTERS = "ABCDE";
const INK = "#0b7a5b";
const GRAPHITE = "38, 40, 43";
const INTRO_STAGGER = 13;
const INTRO_DURATION = 120;
const STRAY_DURATION = 170;

type Mark = { col: number; row: number; start: number; duration: number; stray: boolean };

function nameCells() {
  const cells: { col: number; row: number }[] = [];
  const place = (word: string, top: number) => {
    [...word].forEach((char, index) => {
      const left = 2 + index * 6;
      for (let x = 0; x < 5; x++) {
        for (let y = 0; y < 7; y++) {
          if (GLYPHS[char][y][x] === "1") cells.push({ col: left + x, row: top + y });
        }
      }
    });
  };
  place("DEEPAK", 1);
  place("KADUR", 9);
  return cells;
}

// Stable pseudo-random jitter, so a resize redraws the same pencil strokes.
function jitter(col: number, row: number, index: number) {
  const value = Math.sin(col * 12.9898 + row * 78.233 + index * 37.719) * 43758.5453;
  return value - Math.floor(value) - 0.5;
}

export default function NameGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pencilRef = useRef<HTMLDivElement>(null);
  const eraseRef = useRef<() => void>(() => {});
  const [strays, setStrays] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const pencil = pencilRef.current!;
    const ctx = canvas.getContext("2d")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cells = nameCells();
    const nameKeys = new Set(cells.map((cell) => `${cell.col}:${cell.row}`));
    const skipIntro = reduced || window.scrollY > 100;
    const startAt = performance.now() + 450;
    let marks: Mark[] = cells.map((cell, index) => ({
      ...cell,
      start: skipIntro ? 0 : startAt + index * INTRO_STAGGER,
      duration: skipIntro ? 0 : INTRO_DURATION,
      stray: false,
    }));
    let width = 0;
    let height = 0;
    let frame = 0;

    const center = (col: number, row: number) => ({
      x: ((col + 0.5) / COLS) * width,
      y: ((row + 0.5) / ROWS) * height,
    });

    const printBubble = (col: number, row: number) => {
      const cellWidth = width / COLS;
      const { x, y } = center(col, row);
      const rx = cellWidth * 0.39;
      const ry = (height / ROWS) * 0.36;
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = INK;
      ctx.lineWidth = Math.max(0.7, cellWidth * 0.035);
      ctx.stroke();
      if (cellWidth >= 19) {
        ctx.fillStyle = INK;
        ctx.font = `500 ${Math.round(cellWidth * 0.27)}px var(--font-plex-mono), monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(ROW_LETTERS[(col + row) % 5], x, y + 0.5);
      }
    };

    // Draws one bubble's strokes up to `progress`. Strokes stack, so a finished
    // mark reads as dense graphite with lighter gaps at the edges.
    const drawMark = (mark: Mark, from: number, to: number) => {
      const { x, y } = center(mark.col, mark.row);
      const rx = (width / COLS) * 0.43;
      const ry = (height / ROWS) * 0.41;
      const total = 16;
      const first = Math.floor(from * total);
      const last = Math.ceil(to * total);
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineWidth = ry * 0.34;
      for (let i = first; i < last; i++) {
        const t = (i % 8) / 7;
        const flip = i % 2 === 0 ? -1 : 1;
        const lineY = y - ry * 0.8 + t * ry * 1.6 + jitter(mark.col, mark.row, i) * ry * 0.26;
        const span = Math.sqrt(Math.max(0.12, 1 - ((lineY - y) / ry) ** 2)) * rx;
        const overshoot = 1 + jitter(mark.col, mark.row, i + 31) * 0.1;
        ctx.beginPath();
        ctx.moveTo(x - flip * span * overshoot, lineY);
        ctx.lineTo(
          x + flip * span * overshoot,
          lineY + jitter(mark.col, mark.row, i + 11) * ry * 0.34,
        );
        ctx.strokeStyle = `rgba(${GRAPHITE}, ${0.5 + (jitter(mark.col, mark.row, i + 53) + 0.5) * 0.34})`;
        ctx.stroke();
      }
      ctx.restore();
    };

    const redraw = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      for (let col = 0; col < COLS; col++) {
        for (let row = 0; row < ROWS; row++) printBubble(col, row);
      }
      for (const mark of marks) {
        const progress = mark.duration ? (now - mark.start) / mark.duration : 1;
        if (progress > 0) drawMark(mark, 0, Math.min(1, progress));
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      redraw(performance.now());
    };

    const tick = (now: number) => {
      redraw(now);
      const active = marks.filter((mark) => !mark.stray && mark.start <= now && now < mark.start + mark.duration);
      const last = active[active.length - 1];
      if (last) {
        const { x, y } = center(last.col, last.row);
        pencil.style.opacity = "1";
        pencil.style.transform = `translate(${x}px, ${y}px)`;
      } else if (now > startAt) {
        pencil.style.opacity = "0";
      }
      const running = marks.some((mark) => now < mark.start + mark.duration);
      frame = running ? requestAnimationFrame(tick) : 0;
      if (!running) pencil.style.opacity = "0";
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const mark = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const col = Math.floor(((event.clientX - rect.left) / rect.width) * COLS);
      const row = Math.floor(((event.clientY - rect.top) / rect.height) * ROWS);
      if (col < 0 || row < 0 || col >= COLS || row >= ROWS) return;
      if (nameKeys.has(`${col}:${row}`)) return;
      if (marks.some((item) => item.col === col && item.row === row)) return;
      marks = [...marks, { col, row, start: performance.now(), duration: STRAY_DURATION, stray: true }];
      setStrays((count) => count + 1);
      wake();
    };

    eraseRef.current = () => {
      marks = marks.filter((item) => !item.stray);
      setStrays(0);
      redraw(performance.now());
    };

    // Mouse marks on hover. Touch only marks on a tap, so scrolling stays free.
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "mouse") mark(event);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", mark);
    resize();
    if (!skipIntro) wake();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", mark);
    };
  }, []);

  return (
    <div className="name-grid">
      <h1 className="sr-only">Deepak Kadur</h1>
      <div className="name-grid-stage">
        <canvas ref={canvasRef} aria-hidden="true" />
        <div ref={pencilRef} className="intro-pencil" aria-hidden="true">
          <svg viewBox="0 0 160 160" width="160" height="160">
            <g transform="rotate(-45 0 160)">
              <polygon points="0,160 26,148 26,172" fill="#e9c9a0" />
              <polygon points="0,160 9,156 9,164" fill="#26282b" />
              <rect x="26" y="148" width="150" height="24" fill="#f2b90f" />
              <rect x="26" y="156" width="150" height="8" fill="#e0a800" />
            </g>
          </svg>
        </div>
      </div>
      <div className="name-grid-meta">
        <span>Stray marks: {strays}</span>
        {strays > 0 && (
          <button type="button" onClick={() => eraseRef.current()}>
            Erase stray marks
          </button>
        )}
      </div>
    </div>
  );
}
