import React from 'react';
import { Star } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';
import { MAX_STARS } from '../services/progress';

/** Milliseconds between one star landing and the next. */
const STAGGER_MS = 160;

const Stars: React.FC<{ count: number; className?: string; isAnimated?: boolean }> = ({ count, className = 'w-4 h-4', isAnimated = false }) => {
  const { t } = useSettings();
  return (
    <span role="img" aria-label={t.learn.starCount.replace('{count}', String(count))} className="inline-flex gap-0.5 shrink-0">
      {Array.from({ length: MAX_STARS }, (_, index) => (
        <Star
          key={index}
          className={`${className} ${index < count ? `text-[color:var(--kp-played)] fill-current ${isAnimated ? 'kp-punch-in' : ''}` : 'text-[color:var(--kp-text-muted)] opacity-40'}`}
          style={isAnimated ? { animationDelay: `${index * STAGGER_MS}ms` } : undefined}
        />
      ))}
    </span>
  );
};

export default Stars;
