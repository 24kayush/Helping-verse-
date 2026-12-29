import { useId } from 'react';

interface BrandIconProps {
  className?: string;
}

/**
 * Official multicolour Gmail logo mark (Google brand geometry).
 */
export function GmailBrandIcon({ className = 'h-5 w-5' }: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`${className} shrink-0`}
      aria-hidden="true"
      focusable="false"
    >
      {/* Blue left vertical bar */}
      <path
        fill="#4285F4"
        d="M2.5 18.75H6V10.4L1 6.65V17.25C1 18.08 1.67 18.75 2.5 18.75Z"
      />
      {/* Green right vertical bar */}
      <path
        fill="#34A853"
        d="M18 18.75H21.5C22.33 18.75 23 18.08 23 17.25V6.65L18 10.4V18.75Z"
      />
      {/* Yellow right top fold */}
      <path
        fill="#FBBC05"
        d="M18 5.25V10.4L23 6.65V4.75C23 2.89 20.88 1.83 19.4 2.94L18 4V5.25Z"
      />
      {/* Red center V */}
      <path
        fill="#EA4335"
        d="M6 10.4V5.25L12 9.75L18 5.25V10.4L12 14.9L6 10.4Z"
      />
      {/* Dark red left top fold */}
      <path
        fill="#C5221F"
        d="M1 4.75V6.65L6 10.4V5.25L4.6 4.2C3.12 3.09 1 4.14 1 6V4.75Z"
      />
    </svg>
  );
}

/**
 * Official Instagram gradient brand mark with unique scoped gradient IDs
 * so multiple instances render cleanly without ID collisions.
 */
export function InstagramBrandIcon({ className = 'h-5 w-5' }: BrandIconProps) {
  const uid = useId().replace(/:/g, '');
  const warmGradId = `ig-warm-${uid}`;
  const coolGradId = `ig-cool-${uid}`;

  return (
    <svg
      viewBox="0 0 24 24"
      className={`${className} shrink-0`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient
          id={warmGradId}
          cx="30%"
          cy="107%"
          r="150%"
        >
          <stop offset="0%" stopColor="#FDF497" />
          <stop offset="5%" stopColor="#FDF497" />
          <stop offset="45%" stopColor="#FD5949" />
          <stop offset="60%" stopColor="#D6249F" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
        <radialGradient
          id={coolGradId}
          cx="0%"
          cy="0%"
          r="110%"
        >
          <stop offset="0%" stopColor="#4168C9" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#4168C9" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6.2" fill={`url(#${warmGradId})`} />
      <rect width="24" height="24" rx="6.2" fill={`url(#${coolGradId})`} />
      {/* White camera frame */}
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        rx="4.2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.8"
      />
      {/* White center lens */}
      <circle
        cx="12"
        cy="12"
        r="3.2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.8"
      />
      {/* White flash dot */}
      <circle cx="16.1" cy="7.9" r="1.05" fill="#FFFFFF" />
    </svg>
  );
}
