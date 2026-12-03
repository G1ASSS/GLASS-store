import { useId } from "react";

interface AppIconProps {
  className?: string;
}

export function ProfileAvatarAppIcon({ className = "h-8 w-8" }: AppIconProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-gold`} x1="10" y1="8" x2="34" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5DFB8" />
          <stop offset="0.55" stopColor="#C8A97E" />
          <stop offset="1" stopColor="#8F6836" />
        </linearGradient>
      </defs>
      <circle cx="22" cy="15.5" r="6.8" fill={`url(#${uid}-gold)`} />
      <path
        d="M9.5 34.5C10.8 27.6 15.8 24 22 24C28.2 24 33.2 27.6 34.5 34.5C34.7 35.6 33.85 36.6 32.73 36.6H11.27C10.15 36.6 9.3 35.6 9.5 34.5Z"
        fill={`url(#${uid}-gold)`}
      />
    </svg>
  );
}

export function OrderPendingAppIcon({ className = "h-11 w-11" }: AppIconProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FBBF24" />
          <stop offset="1" stopColor="#D97706" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect x="0.5" y="0.5" width="43" height="43" rx="12.5" stroke="white" strokeOpacity="0.26" />
      <ellipse cx="22" cy="8" rx="16" ry="7" fill="white" fillOpacity="0.2" />
      <circle cx="22" cy="22" r="10.5" fill="white" />
      <circle cx="22" cy="22" r="8.2" fill="#FEF3C7" />
      <path
        d="M22 17V22.3L25.8 24.5"
        stroke="#B45309"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function OrderProcessingAppIcon({ className = "h-11 w-11" }: AppIconProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#60A5FA" />
          <stop offset="1" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect x="0.5" y="0.5" width="43" height="43" rx="12.5" stroke="white" strokeOpacity="0.24" />
      <ellipse cx="22" cy="8" rx="16" ry="7" fill="white" fillOpacity="0.2" />
      {/* 3D Isometric Parcel */}
      <path d="M22 10.5L32.5 16.2L22 22L11.5 16.2L22 10.5Z" fill="#FFFFFF" />
      <path d="M11.5 16.2L22 22V33.5L11.5 27.6V16.2Z" fill="#DBEAFE" />
      <path d="M32.5 16.2L22 22V33.5L32.5 27.6V16.2Z" fill="#93C5FD" />
      <path d="M16.5 13.5L27 19.2V23.2L24.5 21.8V19.9L14.5 14.5L16.5 13.5Z" fill="#1D4ED8" fillOpacity="0.45" />
    </svg>
  );
}

export function OrderShippedAppIcon({ className = "h-11 w-11" }: AppIconProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34D399" />
          <stop offset="1" stopColor="#047857" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect x="0.5" y="0.5" width="43" height="43" rx="12.5" stroke="white" strokeOpacity="0.24" />
      <ellipse cx="22" cy="8" rx="16" ry="7" fill="white" fillOpacity="0.2" />
      <path d="M8 17.5H12.5M7 21.5H11" stroke="white" strokeOpacity="0.7" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M11 15C11 13.9 11.9 13 13 13H25.5C26.6 13 27.5 13.9 27.5 15V26.5H11V15Z" fill="white" />
      <path
        d="M27.5 17.5H31.8C32.5 17.5 33.15 17.85 33.55 18.45L35.6 21.55C35.85 21.95 36 22.4 36 22.88V26.5H27.5V17.5Z"
        fill="#ECFDF5"
      />
      <path d="M29.2 19.3H31.5C31.9 19.3 32.25 19.5 32.45 19.83L33.5 21.6H29.2V19.3Z" fill="#059669" fillOpacity="0.85" />
      <rect x="10.5" y="25.5" width="26" height="2.6" rx="1.3" fill="#065F46" fillOpacity="0.28" />
      <circle cx="16" cy="28" r="3.4" fill="#064E3B" />
      <circle cx="16" cy="28" r="1.4" fill="#D1FAE5" />
      <circle cx="31.2" cy="28" r="3.4" fill="#064E3B" />
      <circle cx="31.2" cy="28" r="1.4" fill="#D1FAE5" />
    </svg>
  );
}

export function OrderDeliveredAppIcon({ className = "h-11 w-11" }: AppIconProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4ADE80" />
          <stop offset="1" stopColor="#15803D" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect x="0.5" y="0.5" width="43" height="43" rx="12.5" stroke="white" strokeOpacity="0.24" />
      <ellipse cx="22" cy="8" rx="16" ry="7" fill="white" fillOpacity="0.2" />
      <circle cx="22" cy="22" r="10.5" fill="white" />
      <circle cx="22" cy="22" r="8.2" fill="#DCFCE7" />
      <path
        d="M18 22.3L20.7 25L26.3 19.2"
        stroke="#15803D"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ServiceCouponsAppIcon({ className = "h-11 w-11" }: AppIconProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF7A59" />
          <stop offset="1" stopColor="#E11D48" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect x="0.5" y="0.5" width="43" height="43" rx="12.5" stroke="white" strokeOpacity="0.24" />
      <ellipse cx="22" cy="8" rx="16" ry="7" fill="white" fillOpacity="0.2" />
      <path
        d="M11 16C11 14.9 11.9 14 13 14H31C32.1 14 33 14.9 33 16V19.3C31.5 19.6 30.4 20.7 30.4 22C30.4 23.3 31.5 24.4 33 24.7V28C33 29.1 32.1 30 31 30H13C11.9 30 11 29.1 11 28V24.7C12.5 24.4 13.6 23.3 13.6 22C13.6 20.7 12.5 19.6 11 19.3V16Z"
        fill="white"
      />
      <circle cx="18.6" cy="19.3" r="1.6" fill="#E11D48" />
      <circle cx="25.4" cy="24.7" r="1.6" fill="#E11D48" />
      <path d="M25.5 18.8L18.5 25.2" stroke="#E11D48" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

export function ServiceAddressesAppIcon({ className = "h-11 w-11" }: AppIconProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect x="0.5" y="0.5" width="43" height="43" rx="12.5" stroke="white" strokeOpacity="0.24" />
      <ellipse cx="22" cy="8" rx="16" ry="7" fill="white" fillOpacity="0.2" />
      <ellipse cx="22" cy="32.5" rx="7.5" ry="2.2" fill="#0369A1" fillOpacity="0.35" />
      <path
        d="M22 10.5C16.75 10.5 12.5 14.75 12.5 20C12.5 26.6 22 33.8 22 33.8C22 33.8 31.5 26.6 31.5 20C31.5 14.75 27.25 10.5 22 10.5Z"
        fill="white"
      />
      <circle cx="22" cy="19.8" r="3.6" fill="#0284C7" />
    </svg>
  );
}

export function ServicePaymentsAppIcon({ className = "h-11 w-11" }: AppIconProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2DD4BF" />
          <stop offset="1" stopColor="#0F766E" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect x="0.5" y="0.5" width="43" height="43" rx="12.5" stroke="white" strokeOpacity="0.24" />
      <ellipse cx="22" cy="8" rx="16" ry="7" fill="white" fillOpacity="0.2" />
      <rect x="10" y="13.5" width="24" height="17" rx="3.8" fill="white" />
      <rect x="10" y="17.5" width="24" height="3.2" fill="#0F766E" fillOpacity="0.3" />
      <rect x="13.5" y="23" width="5.5" height="4" rx="1" fill="#F59E0B" />
      <rect x="24.5" y="24" width="6" height="2.2" rx="1.1" fill="#0D9488" fillOpacity="0.4" />
    </svg>
  );
}

export function ServiceWishlistAppIcon({ className = "h-11 w-11" }: AppIconProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FB7185" />
          <stop offset="1" stopColor="#BE123C" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect x="0.5" y="0.5" width="43" height="43" rx="12.5" stroke="white" strokeOpacity="0.24" />
      <ellipse cx="22" cy="8" rx="16" ry="7" fill="white" fillOpacity="0.2" />
      <path
        d="M22 33C22 33 11.5 26.2 11.5 18.6C11.5 15.1 14.3 12.3 17.75 12.3C19.75 12.3 21.4 13.3 22 14.7C22.6 13.3 24.25 12.3 26.25 12.3C29.7 12.3 32.5 15.1 32.5 18.6C32.5 26.2 22 33 22 33Z"
        fill="white"
      />
      <path
        d="M15.4 16.5C15.9 15.3 17 14.7 18.2 14.7"
        stroke="#FDA4AF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ServiceCompareAppIcon({ className = "h-11 w-11" }: AppIconProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#6D28D9" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect x="0.5" y="0.5" width="43" height="43" rx="12.5" stroke="white" strokeOpacity="0.24" />
      <ellipse cx="22" cy="8" rx="16" ry="7" fill="white" fillOpacity="0.2" />
      <rect x="11.5" y="13" width="9" height="18" rx="2.6" fill="white" />
      <rect x="23.5" y="13" width="9" height="18" rx="2.6" fill="#EDE9FE" fillOpacity="0.88" />
      <rect x="13.5" y="16.5" width="5" height="2" rx="1" fill="#7C3AED" fillOpacity="0.55" />
      <rect x="25.5" y="16.5" width="5" height="2" rx="1" fill="#7C3AED" fillOpacity="0.55" />
      <circle cx="16" cy="25.5" r="1.8" fill="#7C3AED" />
      <circle cx="28" cy="25.5" r="1.8" fill="#7C3AED" fillOpacity="0.55" />
    </svg>
  );
}

export function ServiceVipAppIcon({ className = "h-11 w-11" }: AppIconProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#272420" />
          <stop offset="1" stopColor="#09090B" />
        </linearGradient>
        <linearGradient id={`${uid}-gold`} x1="12" y1="12" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FDE68A" />
          <stop offset="0.55" stopColor="#D4AF7A" />
          <stop offset="1" stopColor="#9A6F37" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect x="0.5" y="0.5" width="43" height="43" rx="12.5" stroke="#D4AF7A" strokeOpacity="0.48" />
      <path
        d="M11.5 18L16.8 22.8L22 14.5L27.2 22.8L32.5 18L30.2 29.3C30.04 30.15 29.3 30.75 28.43 30.75H15.57C14.7 30.75 13.96 30.15 13.8 29.3L11.5 18Z"
        fill={`url(#${uid}-gold)`}
      />
      <circle cx="22" cy="12.5" r="1.7" fill="#FEF3C7" />
      <circle cx="11.2" cy="16" r="1.4" fill="#FDE68A" />
      <circle cx="32.8" cy="16" r="1.4" fill="#FDE68A" />
      <rect x="16.5" y="26" width="11" height="2" rx="1" fill="#09090B" fillOpacity="0.35" />
    </svg>
  );
}

export function ServiceInboxAppIcon({ className = "h-11 w-11" }: AppIconProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FBBF24" />
          <stop offset="1" stopColor="#EA580C" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect x="0.5" y="0.5" width="43" height="43" rx="12.5" stroke="white" strokeOpacity="0.24" />
      <ellipse cx="22" cy="8" rx="16" ry="7" fill="white" fillOpacity="0.2" />
      <path
        d="M22 11.5C17.6 11.5 14 15.1 14 19.5V24.8L11.8 27.6C11.3 28.25 11.77 29.2 12.6 29.2H31.4C32.23 29.2 32.7 28.25 32.2 27.6L30 24.8V19.5C30 15.1 26.4 11.5 22 11.5Z"
        fill="white"
      />
      <path
        d="M19 30.8C19.55 32.2 20.68 33.2 22 33.2C23.32 33.2 24.45 32.2 25 30.8H19Z"
        fill="#FEF3C7"
      />
    </svg>
  );
}

export function ServiceSupportAppIcon({ className = "h-11 w-11" }: AppIconProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#818CF8" />
          <stop offset="1" stopColor="#3730A3" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect x="0.5" y="0.5" width="43" height="43" rx="12.5" stroke="white" strokeOpacity="0.24" />
      <ellipse cx="22" cy="8" rx="16" ry="7" fill="white" fillOpacity="0.2" />
      <path
        d="M13.5 23V21.5C13.5 16.8 17.3 13 22 13C26.7 13 30.5 16.8 30.5 21.5V23"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <rect x="11.5" y="20.8" width="4.8" height="8" rx="2.4" fill="white" />
      <rect x="27.7" y="20.8" width="4.8" height="8" rx="2.4" fill="white" />
      <path
        d="M30 28.5C30 30.8 28 32.2 24.5 32.5H22"
        stroke="#E0E7FF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PrefGlobeAppIcon({ className = "h-9 w-9" }: AppIconProps) {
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
      <rect x="0.5" y="0.5" width="43" height="43" rx="12.5" stroke="white" strokeOpacity="0.26" />
      <circle cx="22" cy="22" r="9.5" stroke="white" strokeWidth="2" />
      <ellipse cx="22" cy="22" rx="4.5" ry="9.5" stroke="white" strokeWidth="1.8" />
      <path d="M12.8 22H31.2" stroke="white" strokeWidth="1.8" />
    </svg>
  );
}

export function PrefShieldAppIcon({ className = "h-9 w-9" }: AppIconProps) {
  const uid = useId();
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#64748B" />
          <stop offset="1" stopColor="#334155" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect x="0.5" y="0.5" width="43" height="43" rx="12.5" stroke="white" strokeOpacity="0.22" />
      <path
        d="M22 11L31.5 14.8V21.5C31.5 27.2 27.4 31.8 22 33.4C16.6 31.8 12.5 27.2 12.5 21.5V14.8L22 11Z"
        fill="white"
      />
      <path
        d="M18.6 22.2L21 24.6L25.6 19.6"
        stroke="#334155"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
