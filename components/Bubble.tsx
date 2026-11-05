type Props = {
  letter: string;
  filled: boolean;
};

// A printed answer bubble. The fill is a pencil zigzag, not a solid ellipse.
export default function Bubble({ letter, filled }: Props) {
  return (
    <span className={`bubble${filled ? " is-filled" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 34 22">
        <ellipse className="bubble-ring" cx="17" cy="11" rx="15.5" ry="9.5" />
        <text className="bubble-letter" x="17" y="14.6" textAnchor="middle">
          {letter}
        </text>
        <path
          className="bubble-mark"
          pathLength={1}
          d="M5 8 L28 4 L4 11 L31 7 L4 14 L31 10 L6 17 L30 13 L9 19 L27 16"
        />
      </svg>
    </span>
  );
}
