import React from 'react';
import { Coffee } from 'lucide-react';
import { getJianpu } from '../constants';
import { guideFillOpacity } from '../services/practiceGuide';

interface VirtualKeyProps {
  label: string;
  code: string;
  description?: string;
  /** Localized accessible-name template for a mapped key, e.g. `Play note {note}`. */
  playNoteTemplate?: string;
  note?: string; 
  width?: number; // 1u = 4 grid units
  height?: number; // 1 row = 1 grid row (unless spanning)
  isActive: boolean; // User interaction
  /** Just pressed, but not the note practice asked for. */
  isWrong?: boolean;
  /** Practice guide brightness: 0 off, rising as the note approaches, 1 = press now. */
  guideLevel?: number;
  fingerLabel?: string;
  fingerDescription?: string;
  isModifier?: boolean;
  isDummy?: boolean;
  customLabel?: string;
  onMouseDown: (code: string) => void;
  onMouseUp: (code: string) => void;
  isTabStop?: boolean;
  onMoveFocus?: (code: string, direction: 'previous' | 'next' | 'first' | 'last') => void;
  registerKeyRef?: (code: string, element: HTMLDivElement | null) => void;
}


const VirtualKey: React.FC<VirtualKeyProps> = ({ 
  label, 
  code, 
  description,
  playNoteTemplate = 'Play note {note}',
  note, 
  width = 1, 
  height = 1,
  isActive, 
  isWrong = false,
  guideLevel = 0,
  fingerLabel,
  fingerDescription,
  isModifier,
  isDummy,
  customLabel,
  onMouseDown,
  onMouseUp,
  isTabStop = false,
  onMoveFocus,
  registerKeyRef,
}) => {
  const mappedNote = note;
  const displayLabel = customLabel || label;
  const baseAccessibleLabel = mappedNote ? playNoteTemplate.replace('{note}', mappedNote) : (description || displayLabel);
  const accessibleLabel = fingerDescription ? `${baseAccessibleLabel} · ${fingerDescription}` : baseAccessibleLabel;
  const jianpu = mappedNote ? getJianpu(mappedNote) : null;

  // GRID UNIT LOGIC
  const colSpan = Math.round(width * 4);
  const rowSpan = height;

  const style = {
    gridColumn: `span ${colSpan}`,
    gridRow: `span ${rowSpan}`,
    '--near': `${guideFillOpacity(guideLevel) * 100}%`,
  } as React.CSSProperties;

  const isCoffee = code === 'Coffee';
  const isFunctionKey = !mappedNote && !isCoffee && Boolean(customLabel || code.startsWith('F') || code === 'Escape');
  const isLargeLabel = customLabel === '#L' || customLabel === 'bL';
  // Home, PgUp and the like would run into the octave dots, so the note moves aside.
  const isCrowdedLabel = width === 1 && height === 1 && displayLabel.length > 2;
  const isGuideNow = !isDummy && guideLevel >= 1;
  // Keys the app has no use for still complete the keyboard, as blank caps.
  const isBlank = Boolean(isDummy && label);
  const isAlt = isBlank || isFunctionKey || Boolean(isModifier);

  // Pressing a key the guide asked for shows your press: that is the feedback.
  let stateClass = '';
  if (isWrong) stateClass = 'is-lit is-wrong is-down';
  else if (isActive) stateClass = 'is-lit is-played is-down';
  else if (isGuideNow) stateClass = 'is-lit is-guided';
  // Approaching notes fade in with the same colour they end in.
  const guideOpacity = !isDummy && !isActive ? guideFillOpacity(guideLevel) : 0;
  const capClass = isCoffee
    ? 'flex items-center justify-center gap-1.5 cursor-pointer text-[color:var(--kp-keyboard-accent)] opacity-80 hover:opacity-100 transition-opacity'
    : isDummy && !isBlank
      ? 'pointer-events-none'
      : `kp-cap ${isAlt ? 'kp-cap--alt' : ''} ${isBlank ? '' : 'cursor-pointer'} ${stateClass} ${guideOpacity > 0 && !stateClass ? 'is-near' : ''}`;
  
  const handleMouseDown = (e?: React.MouseEvent<HTMLDivElement>) => {
    if (e) {
      // Keep pointer playing from stealing focus from the physical-key mapping.
      e.preventDefault();
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
    }
    if (!isDummy) onMouseDown(code);
  };
  
  const handleMouseUp = () => {
    if (!isDummy) onMouseUp(code);
  };

  const handleMouseEnter = (e: React.MouseEvent) => {
    if (e.buttons === 1 && !isDummy) {
        onMouseDown(code);
    }
  };

  const handleMouseLeave = (e: React.MouseEvent) => {
      if (e.buttons === 1 && !isDummy) {
          onMouseUp(code);
      }
  };

  const renderDots = (count: number) => (
    <span className="kp-legend-dots">{Array.from({ length: Math.abs(count) }, (_, i) => <i key={i} />)}</span>
  );

  return (
    <div 
        ref={(element) => registerKeyRef?.(code, element)}
        data-virtual-key-code={isDummy ? undefined : code}
        data-guide-finger={fingerLabel}
        className={`select-none box-border w-full h-full ${capClass}`}
        style={style}
        role={isDummy ? undefined : 'button'}
        aria-hidden={isDummy || undefined}
        aria-label={isDummy ? undefined : accessibleLabel}
        aria-pressed={isDummy ? undefined : isActive || isGuideNow}
        tabIndex={isDummy ? -1 : isTabStop ? 0 : -1}
        title={fingerDescription ? `${description ?? displayLabel} · ${fingerDescription}` : description}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave} 
        onMouseEnter={handleMouseEnter}
        onTouchStart={(e) => { e.preventDefault(); handleMouseDown(); }}
        onTouchEnd={(e) => { e.preventDefault(); handleMouseUp(); }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleMouseDown();
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            onMoveFocus?.(code, 'previous');
          } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            onMoveFocus?.(code, 'next');
          } else if (e.key === 'Home') {
            e.preventDefault();
            onMoveFocus?.(code, 'first');
          } else if (e.key === 'End') {
            e.preventDefault();
            onMoveFocus?.(code, 'last');
          }
        }}
        onKeyUp={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleMouseUp(); } }}
    >
      {isCoffee && <><Coffee className="w-4 h-4 shrink-0" /><span className="text-[11px] sm:text-[13px] whitespace-nowrap">{displayLabel}</span></>}
      {!isCoffee && !isDummy && (
        <span className="kp-cap-face">
          {mappedNote && <span className={`kp-legend-key ${isCrowdedLabel ? 'kp-legend-key--long hidden xl:block' : 'hidden sm:block'}`}>{displayLabel}</span>}
          {!mappedNote && <span className={`${isLargeLabel ? 'kp-legend-big' : 'kp-legend-word'} ${code === 'Space' ? 'text-[color:var(--ink-soft)]' : ''}`}>{displayLabel}</span>}
          {jianpu && (
            <span className={`kp-legend-note ${fingerLabel ? 'bottom-[7%]' : ''} ${isCrowdedLabel ? 'xl:left-[19%]' : ''}`}>
              {renderDots(Math.max(0, jianpu.diff))}
              {jianpu.number}
              {renderDots(Math.min(0, jianpu.diff))}
            </span>
          )}
          {fingerLabel && (
            <span aria-hidden="true" className="absolute bottom-0 right-0 rounded-[3px] px-[3px] py-[1px] text-[length:calc(var(--u)*0.155)] leading-none font-semibold pointer-events-none bg-black/75 text-white">
              {fingerLabel}
            </span>
          )}
        </span>
      )}
    </div>
  );
};

export default React.memo(VirtualKey);
