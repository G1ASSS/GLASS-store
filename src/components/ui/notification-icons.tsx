import { useId } from "react";

interface AppIconProps {
  className?: string;
}

export function NotifDeliveryIcon({ className = "h-11 w-11" }: AppIconProps) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={`${uid}-bg`}
          x1="4"
          y1="2"
          x2="40"
          y2="42"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#34D399" />
          <stop offset="1" stopColor="#047857" />
        </linearGradient>
        <linearGradient
          id={`${uid}-sheen`}
          x1="22"
          y1="0"
          x2="22"
          y2="24"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="white" stopOpacity="0.34" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect width="44" height="22" rx="13" fill={`url(#${uid}-sheen)`} />
      <rect
        x="0.5"
        y="0.5"
        width="43"
        height="43"
        rx="12.5"
        stroke="white"
        strokeOpacity="0.22"
      />
      {/* Speed lines */}
      <path
        d="M8 17.5H12.5M7 21.5H11"
        stroke="white"
        strokeOpacity="0.7"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Cargo Box */}
      <path
        d="M11 15C11 13.9 11.9 13 13 13H25.5C26.6 13 27.5 13.9 27.5 15V26.5H11V15Z"
        fill="white"
      />
      {/* Cab */}
      <path
        d="M27.5 17.5H31.8C32.5 17.5 33.15 17.85 33.55 18.45L35.6 21.55C35.85 21.95 36 22.4 36 22.88V26.5H27.5V17.5Z"
        fill="#ECFDF5"
      />
      {/* Cab Window */}
      <path
        d="M29.2 19.3H31.5C31.9 19.3 32.25 19.5 32.45 19.83L33.5 21.6H29.2V19.3Z"
        fill="#059669"
        fillOpacity="0.85"
      />
      {/* Chassis */}
      <rect
        x="10.5"
        y="25.5"
        width="26"
        height="2.6"
        rx="1.3"
        fill="#065F46"
        fillOpacity="0.28"
      />
      {/* Wheels */}
      <circle cx="16" cy="28" r="3.4" fill="#064E3B" />
      <circle cx="16" cy="28" r="1.4" fill="#D1FAE5" />
      <circle cx="31.2" cy="28" r="3.4" fill="#064E3B" />
      <circle cx="31.2" cy="28" r="1.4" fill="#D1FAE5" />
    </svg>
  );
}

export function NotifDeliveredIcon({ className = "h-11 w-11" }: AppIconProps) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={`${uid}-bg`}
          x1="4"
          y1="2"
          x2="40"
          y2="42"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#4ADE80" />
          <stop offset="1" stopColor="#15803D" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect
        x="0.5"
        y="0.5"
        width="43"
        height="43"
        rx="12.5"
        stroke="white"
        strokeOpacity="0.24"
      />
      {/* Soft top glow */}
      <ellipse cx="22" cy="8" rx="16" ry="7" fill="white" fillOpacity="0.18" />
      {/* Badge Seal */}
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

export function NotifOrderBoxIcon({ className = "h-11 w-11" }: AppIconProps) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={`${uid}-bg`}
          x1="4"
          y1="2"
          x2="40"
          y2="42"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#E6C99E" />
          <stop offset="1" stopColor="#9A723E" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect
        x="0.5"
        y="0.5"
        width="43"
        height="43"
        rx="12.5"
        stroke="white"
        strokeOpacity="0.28"
      />
      <ellipse cx="22" cy="8" rx="15" ry="7" fill="white" fillOpacity="0.2" />
      {/* 3D Isometric Parcel */}
      {/* Top Face */}
      <path d="M22 10.5L32.5 16.2L22 22L11.5 16.2L22 10.5Z" fill="#FFFDF8" />
      {/* Left Face */}
      <path d="M11.5 16.2L22 22V33.5L11.5 27.6V16.2Z" fill="#F5E6CE" />
      {/* Right Face */}
      <path d="M32.5 16.2L22 22V33.5L32.5 27.6V16.2Z" fill="#DFBE8F" />
      {/* Packing Tape Ribbon */}
      <path d="M16.5 13.5L27 19.2V23.2L24.5 21.8V19.9L14.5 14.5L16.5 13.5Z" fill="#7C5828" fillOpacity="0.45" />
    </svg>
  );
}

export function NotifRefundIcon({ className = "h-11 w-11" }: AppIconProps) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={`${uid}-bg`}
          x1="4"
          y1="2"
          x2="40"
          y2="42"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0369A1" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect
        x="0.5"
        y="0.5"
        width="43"
        height="43"
        rx="12.5"
        stroke="white"
        strokeOpacity="0.22"
      />
      <ellipse cx="22" cy="8" rx="16" ry="7" fill="white" fillOpacity="0.2" />
      {/* Card / Wallet */}
      <rect x="10.5" y="14" width="23" height="16" rx="4" fill="white" />
      <rect x="10.5" y="18" width="23" height="3.2" fill="#0284C7" fillOpacity="0.28" />
      <circle cx="29.5" cy="25" r="2.2" fill="#0369A1" />
      <rect x="14" y="23.8" width="7" height="2.4" rx="1.2" fill="#0284C7" fillOpacity="0.45" />
    </svg>
  );
}

export function NotifPromoIcon({ className = "h-11 w-11" }: AppIconProps) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={`${uid}-bg`}
          x1="4"
          y1="2"
          x2="40"
          y2="42"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FF7A59" />
          <stop offset="1" stopColor="#E11D48" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect
        x="0.5"
        y="0.5"
        width="43"
        height="43"
        rx="12.5"
        stroke="white"
        strokeOpacity="0.24"
      />
      <ellipse cx="22" cy="8" rx="16" ry="7" fill="white" fillOpacity="0.2" />
      {/* Voucher Coupon Ticket */}
      <path
        d="M11 16C11 14.9 11.9 14 13 14H31C32.1 14 33 14.9 33 16V19.3C31.5 19.6 30.4 20.7 30.4 22C30.4 23.3 31.5 24.4 33 24.7V28C33 29.1 32.1 30 31 30H13C11.9 30 11 29.1 11 28V24.7C12.5 24.4 13.6 23.3 13.6 22C13.6 20.7 12.5 19.6 11 19.3V16Z"
        fill="white"
      />
      {/* Percentage Detail */}
      <circle cx="18.6" cy="19.3" r="1.6" fill="#E11D48" />
      <circle cx="25.4" cy="24.7" r="1.6" fill="#E11D48" />
      <path
        d="M25.5 18.8L18.5 25.2"
        stroke="#E11D48"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function NotifVipIcon({ className = "h-11 w-11" }: AppIconProps) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={`${uid}-bg`}
          x1="4"
          y1="2"
          x2="40"
          y2="42"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#272420" />
          <stop offset="1" stopColor="#09090B" />
        </linearGradient>
        <linearGradient
          id={`${uid}-gold`}
          x1="12"
          y1="12"
          x2="32"
          y2="32"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FDE68A" />
          <stop offset="0.55" stopColor="#D4AF7A" />
          <stop offset="1" stopColor="#9A6F37" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect
        x="0.5"
        y="0.5"
        width="43"
        height="43"
        rx="12.5"
        stroke="#D4AF7A"
        strokeOpacity="0.45"
      />
      {/* Crown */}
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

export function NotifGiftIcon({ className = "h-11 w-11" }: AppIconProps) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={`${uid}-bg`}
          x1="4"
          y1="2"
          x2="40"
          y2="42"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FBBF24" />
          <stop offset="1" stopColor="#D97706" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect
        x="0.5"
        y="0.5"
        width="43"
        height="43"
        rx="12.5"
        stroke="white"
        strokeOpacity="0.24"
      />
      <ellipse cx="22" cy="8" rx="16" ry="7" fill="white" fillOpacity="0.2" />
      {/* Gift Lid */}
      <rect x="11" y="16.5" width="22" height="5" rx="1.6" fill="white" />
      {/* Gift Base */}
      <rect x="12.5" y="21.5" width="19" height="10.5" rx="2" fill="#FEF3C7" />
      {/* Center Ribbon */}
      <rect x="20.4" y="16.5" width="3.2" height="15.5" fill="#D97706" fillOpacity="0.7" />
      {/* Bow Loops */}
      <path
        d="M22 16.5C19.2 16.5 16.5 15.2 16.5 13.3C16.5 11.9 17.6 11 19 11C20.6 11 21.8 12.8 22 16.5ZM22 16.5C24.8 16.5 27.5 15.2 27.5 13.3C27.5 11.9 26.4 11 25 11C23.4 11 22.2 12.8 22 16.5Z"
        stroke="white"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function NotifSystemIcon({ className = "h-11 w-11" }: AppIconProps) {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={`${uid}-bg`}
          x1="4"
          y1="2"
          x2="40"
          y2="42"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#818CF8" />
          <stop offset="1" stopColor="#4338CA" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill={`url(#${uid}-bg)`} />
      <rect
        x="0.5"
        y="0.5"
        width="43"
        height="43"
        rx="12.5"
        stroke="white"
        strokeOpacity="0.24"
      />
      <ellipse cx="22" cy="8" rx="16" ry="7" fill="white" fillOpacity="0.2" />
      {/* Main Star */}
      <path
        d="M20.5 11.2L23.1 18.4L30.3 21L23.1 23.6L20.5 30.8L17.9 23.6L10.7 21L17.9 18.4L20.5 11.2Z"
        fill="white"
      />
      {/* Secondary Sparkle */}
      <path
        d="M29.8 24.5L31 27.7L34.2 28.9L31 30.1L29.8 33.3L28.6 30.1L25.4 28.9L28.6 27.7L29.8 24.5Z"
        fill="#E0E7FF"
      />
    </svg>
  );
}
