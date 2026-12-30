type ArrowIconProps = { to?: "outside" | "page" | "below" };

const ROTATION = { outside: 0, page: 45, below: 135 };

export default function ArrowIcon({ to = "page" }: ArrowIconProps) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <g transform={`rotate(${ROTATION[to]} 9 9)`}>
        <path d="M5 13 13 5M6 5h7v7" />
      </g>
    </svg>
  );
}
