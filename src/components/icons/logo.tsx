interface LogoProps {
  className?: string;
  size?: number;
}

export function Logo({ className, size = 32 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Drone body */}
      <rect x="18" y="20" width="12" height="8" fill="currentColor" />
      
      {/* Arms */}
      <line x1="18" y1="24" x2="8" y2="16" stroke="currentColor" strokeWidth="2" />
      <line x1="30" y1="24" x2="40" y2="16" stroke="currentColor" strokeWidth="2" />
      <line x1="18" y1="24" x2="8" y2="32" stroke="currentColor" strokeWidth="2" />
      <line x1="30" y1="24" x2="40" y2="32" stroke="currentColor" strokeWidth="2" />
      
      {/* Propellers */}
      <ellipse cx="8" cy="16" rx="6" ry="2" fill="currentColor" opacity="0.7" />
      <ellipse cx="40" cy="16" rx="6" ry="2" fill="currentColor" opacity="0.7" />
      <ellipse cx="8" cy="32" rx="6" ry="2" fill="currentColor" opacity="0.7" />
      <ellipse cx="40" cy="32" rx="6" ry="2" fill="currentColor" opacity="0.7" />
      
      {/* Camera lens */}
      <circle cx="24" cy="30" r="2" fill="currentColor" opacity="0.5" />
    </svg>
  );
}
