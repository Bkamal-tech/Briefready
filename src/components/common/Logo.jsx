import { Link } from 'react-router-dom';

function LogoMark() {
  return (
    <>
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#3B5BDB] text-white">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect
            x="2.5"
            y="2"
            width="11"
            height="12"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M5.25 5.5H10.75M5.25 8H10.75M5.25 10.5H8.25"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="text-[17px] font-semibold tracking-tight text-[#1C1E21]">
        BriefReady
      </span>
    </>
  );
}

export default function Logo({ className = '', to = null }) {
  const baseClasses = `inline-flex items-center gap-2.5 text-[#1C1E21] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] rounded-md ${className}`;

  if (to) {
    return (
      <Link to={to} className={baseClasses}>
        <LogoMark />
      </Link>
    );
  }

  return (
    <a href="#top" className={baseClasses}>
      <LogoMark />
    </a>
  );
}
