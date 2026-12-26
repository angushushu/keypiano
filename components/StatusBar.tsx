import React, { useCallback } from 'react';
import { useSettings } from '../contexts/SettingsContext';
import { useSynth } from '../contexts/SynthContext';
import { SustainLevel } from '../services/audioEngine';
import { getRootKeyName } from '../constants';

interface StatusBarProps {
  pianoHeight: number;
  setPianoHeight: (v: number) => void;
  showPiano: boolean;
  isRecording: boolean;
  isPlayingBack: boolean;
}

const StatusBar: React.FC<StatusBarProps> = ({ pianoHeight, setPianoHeight, showPiano, isRecording, isPlayingBack }) => {
  const { theme, t } = useSettings();
  const { transposeBase, setTransposeBase, octaveShift, setOctaveShift, keyVelocity, setKeyVelocity, sustainLevel, setSustainLevel } = useSynth();

  const handleDragStart = useCallback((e: React.MouseEvent) => {
    const startY = e.clientY;
    const startHeight = pianoHeight;
    document.body.style.cursor = 'row-resize';

    const onMove = (ev: MouseEvent) => {
      setPianoHeight(Math.max(50, Math.min(window.innerHeight * 0.6, startHeight + startY - ev.clientY)));
    };
    const onUp = () => {
      document.body.style.cursor = '';
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
    };
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  }, [pianoHeight, setPianoHeight]);

  return (
    <div
      className={`kp-bar flex h-9 md:h-11 items-center justify-between px-[var(--kp-margin)] text-[10px] md:text-xs ${theme.toolbarText} shrink-0 select-none whitespace-nowrap relative z-30 ${showPiano ? 'cursor-row-resize' : ''}`}
      onMouseDown={showPiano ? handleDragStart : undefined}
    >
      {showPiano && <div aria-hidden="true" className="kp-grip absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />}
      <div className="flex gap-4 items-center z-10 pointer-events-auto cursor-default">
        <div className="flex items-center gap-2" onMouseDown={(e) => e.stopPropagation()}><label htmlFor="transpose-select">{t.controls.base}</label>
          <select id="transpose-select" disabled={isRecording || isPlayingBack} value={transposeBase} onChange={(e) => setTransposeBase(parseInt(e.target.value))} className="kp-field !h-6 min-w-[66px]">
            {Array.from({ length: 25 }, (_, i) => i - 12).map(val => (<option key={val} value={val}>{getRootKeyName(val)}</option>))}
          </select>
        </div>
        <div className="flex items-center gap-2" onMouseDown={(e) => e.stopPropagation()}><label htmlFor="velocity-input">{t.controls.vel}</label>
          <input id="velocity-input" aria-label={`${t.controls.vel} (0–127)`} type="number" min="0" max="127" value={keyVelocity} onChange={(e) => {
            const value = Number.parseInt(e.target.value, 10);
            setKeyVelocity(Number.isFinite(value) ? Math.min(127, Math.max(0, value)) : 0);
          }} className="kp-field !h-6 w-[52px] text-center" />
        </div>
      </div>
      <div className="flex gap-4 items-center z-10 pointer-events-auto cursor-default">
        <div className="flex items-center gap-2" onMouseDown={(e) => e.stopPropagation()}><label htmlFor="sustain-select">{t.controls.sus}</label>
          <select id="sustain-select" value={sustainLevel} onChange={(e) => setSustainLevel(e.target.value as SustainLevel)} className="kp-field !h-6 min-w-[66px]">
            <option value="OFF">{`0 (${t.controls.off})`}</option>
            <option value="SHORT">{`64 (${t.controls.short})`}</option>
            <option value="LONG">{`127 (${t.controls.long})`}</option>
          </select>
        </div>
        <div className="flex items-center gap-2" onMouseDown={(e) => e.stopPropagation()}><label htmlFor="octave-select">{t.controls.oct}</label>
          <select id="octave-select" disabled={isRecording || isPlayingBack} value={octaveShift} onChange={(e) => setOctaveShift(parseInt(e.target.value))} className="kp-field !h-6 w-[60px]">
            {Array.from({ length: 7 }, (_, i) => i - 3).map(val => (<option key={val} value={val}>{val > 0 ? `+${val}` : val}</option>))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default StatusBar;
