import { useId } from "react";

interface AppIconProps {
  className?: string;
}

export function CheckoutExpressAppIcon({ className = "h-11 w-11" }: AppIconProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF8A50" />
          <stop offset="1" stopColor="#EA580C" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect x="0.5" y="0.5" width="43" height="43" rx="12.5" stroke="white" strokeOpacity="0.26" />
      <ellipse cx="22" cy="8" rx="16" ry="7" fill="white" fillOpacity="0.2" />
      {/* Express Lightning Bolt */}
      <path
        d="M24.2 10.5L13.5 23.6H21.2L19.4 33.5L30.5 20.2H22.8L24.2 10.5Z"
        fill="white"
      />
      <path
        d="M22.8 20.2H30.5L19.4 33.5L21.2 23.6"
        fill="#FED7AA"
        fillOpacity="0.55"
      />
    </svg>
  );
}

export function CheckoutBagAppIcon({ className = "h-10 w-10" }: AppIconProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E6C99E" />
          <stop offset="1" stopColor="#9A723E" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect x="0.5" y="0.5" width="43" height="43" rx="12.5" stroke="white" strokeOpacity="0.28" />
      <ellipse cx="22" cy="8" rx="15" ry="7" fill="white" fillOpacity="0.2" />
      {/* Shopping Bag Body */}
      <path
        d="M13 17.5C13 16.4 13.9 15.5 15 15.5H29C30.1 15.5 31 16.4 31 17.5L32.2 31C32.3 32.15 31.4 33.15 30.25 33.15H13.75C12.6 33.15 11.7 32.15 11.8 31L13 17.5Z"
        fill="white"
      />
      {/* Handles */}
      <path
        d="M17.5 17.5V15C17.5 12.5 19.5 10.5 22 10.5C24.5 10.5 26.5 12.5 26.5 15V17.5"
        stroke="#7C5828"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="17.5" cy="19.5" r="1.3" fill="#B68B4C" />
      <circle cx="26.5" cy="19.5" r="1.3" fill="#B68B4C" />
    </svg>
  );
}

export function CheckoutShieldAppIcon({ className = "h-10 w-10" }: AppIconProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34D399" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect x="0.5" y="0.5" width="43" height="43" rx="12.5" stroke="white" strokeOpacity="0.24" />
      <ellipse cx="22" cy="8" rx="16" ry="7" fill="white" fillOpacity="0.2" />
      <path
        d="M22 10.5L31.5 14.3V21.3C31.5 27.1 27.4 31.8 22 33.5C16.6 31.8 12.5 27.1 12.5 21.3V14.3L22 10.5Z"
        fill="white"
      />
      <path
        d="M18.3 22L20.9 24.6L26 19.3"
        stroke="#059669"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CheckoutWalletAppIcon({ className = "h-10 w-10" }: AppIconProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect x="0.5" y="0.5" width="43" height="43" rx="12.5" stroke="white" strokeOpacity="0.24" />
      <ellipse cx="22" cy="8" rx="16" ry="7" fill="white" fillOpacity="0.2" />
      {/* Wallet Body */}
      <rect x="10.5" y="13.5" width="23" height="17" rx="4" fill="white" />
      <path d="M12.5 13.5H29C30.1 13.5 31 12.6 31 11.5C31 10.6 30.2 10 29.3 10.2L13.5 13.5Z" fill="#DBEAFE" />
      {/* Card Flap & Gold Clasp */}
      <rect x="24" y="19" width="10.5" height="6" rx="2.5" fill="#1D4ED8" fillOpacity="0.88" />
      <circle cx="27.2" cy="22" r="1.4" fill="#FDE68A" />
    </svg>
  );
}

export function CheckoutReceiptAppIcon({ className = "h-10 w-10" }: AppIconProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#5B21B6" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect x="0.5" y="0.5" width="43" height="43" rx="12.5" stroke="white" strokeOpacity="0.24" />
      <ellipse cx="22" cy="8" rx="16" ry="7" fill="white" fillOpacity="0.2" />
      {/* Receipt Paper */}
      <path
        d="M14 11.5C14 10.67 14.67 10 15.5 10H28.5C29.33 10 30 10.67 30 11.5V33.2L27.2 31.2L24.6 33.2L22 31.2L19.4 33.2L16.8 31.2L14 33.2V11.5Z"
        fill="white"
      />
      <rect x="17" y="14.5" width="10" height="2.2" rx="1.1" fill="#6D28D9" fillOpacity="0.6" />
      <rect x="17" y="19.2" width="10" height="2" rx="1" fill="#8B5CF6" fillOpacity="0.35" />
      <rect x="17" y="23.5" width="6.5" height="2" rx="1" fill="#8B5CF6" fillOpacity="0.35" />
      <circle cx="25.8" cy="24.5" r="2.1" fill="#10B981" />
    </svg>
  );
}

export function CheckoutVerifiedAppIcon({ className = "h-8 w-8" }: AppIconProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4ADE80" />
          <stop offset="1" stopColor="#16A34A" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect x="0.5" y="0.5" width="43" height="43" rx="12.5" stroke="white" strokeOpacity="0.24" />
      <ellipse cx="22" cy="8" rx="16" ry="7" fill="white" fillOpacity="0.2" />
      <circle cx="22" cy="22" r="10.2" fill="white" />
      <path
        d="M17.8 22.3L20.7 25.2L26.5 19"
        stroke="#15803D"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
