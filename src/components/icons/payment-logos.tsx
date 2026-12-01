export function KPayLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect width="100" height="100" rx="24" fill="#1B3D93" />
      <path d="M30 25 L40 25 L40 75 L30 75 Z" fill="white" />
      <path d="M40 50 L65 25 L80 25 L50 50 L80 75 L65 75 Z" fill="white" />
      <circle cx="80" cy="20" r="8" fill="#F8B100" />
    </svg>
  );
}

export function AYAPayLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect width="100" height="100" rx="24" fill="#D31145" />
      <path d="M30 70 L45 25 L55 25 L70 70 L58 70 L50 45 L42 70 Z" fill="white" />
      <path d="M36 55 L64 55 L62 65 L38 65 Z" fill="white" />
    </svg>
  );
}

export function UABPayLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect width="100" height="100" rx="24" fill="#0A1D3B" />
      <text x="50%" y="60%" dominantBaseline="middle" textAnchor="middle" fill="white" fontWeight="800" fontSize="38" fontFamily="sans-serif">uab</text>
      <path d="M70 30 Q 80 40 70 50" stroke="#00A651" strokeWidth="8" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function TrueMoneyLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect width="100" height="100" rx="24" fill="#F05A28" />
      <path d="M25 45 Q 50 75 75 45" stroke="white" strokeWidth="12" strokeLinecap="round" fill="none" />
      <circle cx="35" cy="35" r="8" fill="white" />
      <circle cx="65" cy="35" r="8" fill="white" />
    </svg>
  );
}
