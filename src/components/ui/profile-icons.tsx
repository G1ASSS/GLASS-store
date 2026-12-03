import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function PendingOrderIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="3"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path d="M3 9.5H21" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="17" cy="14" r="2.25" fill="currentColor" />
    </svg>
  );
}

export function ProcessingOrderIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 2.5L20 7V17L12 21.5L4 17V7L12 2.5Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M12 12L20 7.2M12 12V21.5M12 12L4 7.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 4.8L16 9.4"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TransitOrderIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M2.5 6C2.5 5.17 3.17 4.5 4 4.5H14.5C15.33 4.5 16 5.17 16 6V16.5H2.5V6Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M16 8.5H19.1C19.65 8.5 20.16 8.8 20.43 9.28L21.75 11.7C21.91 12 22 12.33 22 12.67V16.5H16V8.5Z"
        fill="currentColor"
        fillOpacity="0.35"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="6.75" cy="17.75" r="2.25" fill="currentColor" />
      <circle cx="18.25" cy="17.75" r="2.25" fill="currentColor" />
    </svg>
  );
}

export function DeliveredOrderIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle
        cx="12"
        cy="12"
        r="9"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M8.2 12.2L10.9 14.9L16 9.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CouponTicketIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 6.5C4 5.67 4.67 5 5.5 5H18.5C19.33 5 20 5.67 20 6.5V9.2C18.8 9.45 18 10.6 18 12C18 13.4 18.8 14.55 20 14.8V17.5C20 18.33 19.33 19 18.5 19H5.5C4.67 19 4 18.33 4 17.5V14.8C5.2 14.55 6 13.4 6 12C6 10.6 5.2 9.45 4 9.2V6.5Z"
        fill="currentColor"
      />
      <circle cx="9.75" cy="9.75" r="1.25" fill="#09090b" fillOpacity="0.7" />
      <circle cx="14.25" cy="14.25" r="1.25" fill="#09090b" fillOpacity="0.7" />
      <path
        d="M14.5 9.5L9.5 14.5"
        stroke="#09090b"
        strokeOpacity="0.7"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AddressPinIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 2.5C7.86 2.5 4.5 5.86 4.5 10C4.5 15.25 12 21.5 12 21.5C12 21.5 19.5 15.25 19.5 10C19.5 5.86 16.14 2.5 12 2.5Z"
        fill="currentColor"
      />
      <circle cx="12" cy="10" r="3" fill="white" fillOpacity="0.92" />
    </svg>
  );
}

export function PaymentCardIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="2.5" y="5" width="19" height="14" rx="3" fill="currentColor" />
      <rect x="2.5" y="8.5" width="19" height="2.6" fill="#09090b" fillOpacity="0.45" />
      <rect x="5.5" y="13.5" width="4.5" height="2.6" rx="0.8" fill="white" fillOpacity="0.9" />
    </svg>
  );
}

export function WishlistHeartIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 20.5C12 20.5 3.5 15.1 3.5 8.9C3.5 6.05 5.72 3.8 8.5 3.8C10.12 3.8 11.48 4.6 12 5.78C12.52 4.6 13.88 3.8 15.5 3.8C18.28 3.8 20.5 6.05 20.5 8.9C20.5 15.1 12 20.5 12 20.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function VipCrownIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M3.5 8L7.8 12.2L12 5.5L16.2 12.2L20.5 8L18.8 17.8C18.67 18.49 18.07 19 17.36 19H6.64C5.93 19 5.33 18.49 5.2 17.8L3.5 8Z"
        fill="currentColor"
      />
      <circle cx="12" cy="4.2" r="1.3" fill="currentColor" />
      <circle cx="3.2" cy="6.8" r="1.2" fill="currentColor" />
      <circle cx="20.8" cy="6.8" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function InboxBellIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 3C8.69 3 6 5.69 6 9V13.8L4.3 16.1C3.93 16.6 4.29 17.3 4.91 17.3H19.09C19.71 17.3 20.07 16.6 19.7 16.1L18 13.8V9C18 5.69 15.31 3 12 3Z"
        fill="currentColor"
      />
      <path
        d="M9.6 18.5C10.06 19.67 10.96 20.5 12 20.5C13.04 20.5 13.94 19.67 14.4 18.5H9.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SupportHeadsetIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4.5 13V12C4.5 7.86 7.86 4.5 12 4.5C16.14 4.5 19.5 7.86 19.5 12V13"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <rect x="3.2" y="11.5" width="3.8" height="6.2" rx="1.8" fill="currentColor" />
      <rect x="17" y="11.5" width="3.8" height="6.2" rx="1.8" fill="currentColor" />
      <path
        d="M19 17.5C19 19.2 17.5 20.3 14.5 20.5H12.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CompareScaleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="3.5" y="4.5" width="7.2" height="15" rx="2" fill="currentColor" />
      <rect
        x="13.3"
        y="4.5"
        width="7.2"
        height="15"
        rx="2"
        fill="currentColor"
        fillOpacity="0.45"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function AvatarSolidIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="8.2" r="4" fill="currentColor" />
      <path
        d="M4.8 19.6C5.5 15.9 8.4 13.8 12 13.8C15.6 13.8 18.5 15.9 19.2 19.6C19.32 20.22 18.84 20.8 18.21 20.8H5.79C5.16 20.8 4.68 20.22 4.8 19.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SparkleAlertIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M11.5 3.2L13.45 8.55L18.8 10.5L13.45 12.45L11.5 17.8L9.55 12.45L4.2 10.5L9.55 8.55L11.5 3.2Z"
        fill="currentColor"
      />
      <path
        d="M18.5 14.5L19.35 16.65L21.5 17.5L19.35 18.35L18.5 20.5L17.65 18.35L15.5 17.5L17.65 16.65L18.5 14.5Z"
        fill="currentColor"
        fillOpacity="0.65"
      />
    </svg>
  );
}
