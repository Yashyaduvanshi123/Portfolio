export function ReactLogo({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="React.js">
      <circle cx="12" cy="12" r="2.1" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1.4">
        <ellipse cx="12" cy="12" rx="10" ry="4.2" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
      </g>
    </svg>
  );
}

export function NodeLogo({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Node.js">
      <path
        d="M12 2.2 20.5 7.1v9.8L12 21.8 3.5 16.9V7.1L12 2.2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M9.2 14.8V9.2l5.6 5.6V9.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function JsLogo({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="JavaScript">
      <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M10.5 10.5v5.2c0 1.2-.7 1.8-1.7 1.8-.7 0-1.3-.3-1.6-.9M14.2 16.6c.4.6 1 .9 1.9.9 1.1 0 1.8-.6 1.8-1.5 0-.8-.5-1.2-1.6-1.6l-.6-.2c-.9-.3-1.4-.7-1.4-1.5 0-.9.7-1.5 1.7-1.5.7 0 1.3.2 1.7.8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function JavaLogo({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Java">
      <path
        d="M6 12.5h9.5v3a4.5 4.5 0 0 1-4.5 4.5h-.5A4.5 4.5 0 0 1 6 15.5v-3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 13.5h1.8a2.2 2.2 0 0 1 0 4.4h-1.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M9 9.5c0-1.2 1.4-1.8 1.4-3M12.8 9.5c0-1.2 1.4-1.8 1.4-3M5.5 21.5h11"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Html5Logo({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="HTML5">
      <path
        d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M15.8 7.5H8.3l.3 3.5h6.9l-.5 4.8L12 16.8l-3-1-.2-2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Css3Logo({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="CSS3">
      <path
        d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M8.2 7.5h7.6l-.3 3.5H9.2m6.3 0-.5 4.8L12 16.8l-3-1-.2-2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GitLogo({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Git">
      <rect
        x="12"
        y="2.6"
        width="13.3"
        height="13.3"
        rx="2"
        transform="rotate(45 12 2.6)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="8.2" r="1.4" fill="currentColor" />
      <circle cx="12" cy="15.8" r="1.4" fill="currentColor" />
      <circle cx="15.8" cy="12" r="1.4" fill="currentColor" />
      <path
        d="M12 9.6v4.8M12 10.5l2.8 1.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GithubLogo({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="GitHub">
      <path
        d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 18c-4.51 2-5-2-7-2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MysqlLogo({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="MySQL">
      <ellipse cx="12" cy="6" rx="7.5" ry="2.8" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M4.5 6v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M4.5 12v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-6"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function ExpressLogo({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Express.js">
      <path
        d="M3.5 9.5h7M3.5 12h6M3.5 14.5h7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="m13.5 9 6.5 6M20 9l-6.5 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
