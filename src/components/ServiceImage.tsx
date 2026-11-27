import { useState } from 'react';
import { Wrench } from 'lucide-react';

interface ServiceImageProps {
  src: string;
  alt: string;
  label: string;
  className?: string;
}

export function ServiceImage({ src, alt, label, className = '' }: ServiceImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-600 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Wrench className="w-8 h-8 mb-2 text-slate-400" strokeWidth={1.5} />
        <span className="text-sm font-medium text-slate-700">{label}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
