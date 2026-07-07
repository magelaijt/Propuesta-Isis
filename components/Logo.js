export default function Logo({ className = 'mark' }) {
  return (
    <svg className={className} viewBox="0 0 120 78" fill="none" aria-hidden="true">
      <path
        d="M4 60 C34 30 70 24 116 20 C78 34 50 44 30 66 C22 74 12 70 4 60Z"
        fill="#C6A461"
      />
      <path
        d="M14 66 C44 42 78 38 112 38 C80 48 56 56 40 72 C33 78 22 74 14 66Z"
        fill="#DCC58C"
        opacity=".7"
      />
    </svg>
  );
}
