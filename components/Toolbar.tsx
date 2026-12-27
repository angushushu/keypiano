import React from 'react';
import {
  Volume2, Keyboard, Music, Circle, Square, Play, Pause, Timer, Info, ChevronDown, ChevronUp, RotateCcw,
  Download, FileUp, Settings, ScrollText, Piano, GraduationCap, ArrowDownToLine, Maximize,
  History, ListMusic, type LucideIcon
} from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';
import { useSynth } from '../contexts/SynthContext';
import { useMetronome } from '../contexts/MetronomeContext';
import { INSTRUMENT_GROUPS, INSTRUMENTS, InstrumentID, MAX_MASTER_VOLUME, MetronomeSound } from '../services/audioEngine';
import { KeyPianoLogo } from './KeyPianoLogo';
import type { MainView } from '../types';

/** The ways to look at your playing. Lessons are not one of them: the practice bar leads there. */
const VIEWS: { id: MainView; Icon: LucideIcon }[] = [
  { id: 'keyboard', Icon: Keyboard },
  { id: 'waterfall', Icon: ArrowDownToLine },
  { id: 'stave', Icon: ScrollText },
  { id: 'arrange', Icon: ListMusic },
];

const isInstrumentID = (value: string): value is InstrumentID => (
  INSTRUMENTS.some(inst => inst.id === value)
);

export const preventMouseFocus = (event: Pick<React.MouseEvent, 'preventDefault'>) => {
  event.preventDefault();
};

const formatTime = (ms: number) => {
  const totalSeconds = Math.floor(ms / 1000);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  const tenths = Math.floor((ms % 1000) / 100);
  return `${mins}:${secs.toString().padStart(2, '0')}.${tenths}`;
};

interface ToolbarProps {
  isToolbarOpen: boolean;
  setIsToolbarOpen: (v: boolean) => void;
  isRecording: boolean;
  isPlayingBack: boolean;
  recordedEvents: { length: number };
  elapsedTime: number;
  toggleRecording: () => void;
  togglePlayback: () => void;
  isPracticePreparing: boolean;
  practicePreparationLabel: string;
  stopAndReset: () => void;
  isPracticeMode: boolean;
  setIsPracticeMode: (v: boolean) => void;
  showTakes: boolean;
  setShowTakes: (v: boolean) => void;
  takesButtonRef: React.RefObject<HTMLButtonElement>;
  mainView: MainView;
  setMainView: (v: MainView) => void;
  showPiano: boolean;
  setShowPiano: (v: boolean) => void;
  isSustainPedalDown: boolean;
  onImportMidi: () => void;
  onExportMidi: () => void;
  setShowInfo: (v: boolean) => void;
  setShowSettings: (v: boolean) => void;
  showSettings: boolean;
  settingsButtonRef: React.RefObject<HTMLButtonElement>;
  infoButtonRef: React.RefObject<HTMLButtonElement>;
}

const Toolbar: React.FC<ToolbarProps> = ({
  isToolbarOpen, setIsToolbarOpen,
  isRecording, isPlayingBack, recordedEvents, elapsedTime,
  toggleRecording, togglePlayback, stopAndReset, isPracticePreparing, practicePreparationLabel,
  isPracticeMode, setIsPracticeMode,
  showTakes, setShowTakes, takesButtonRef,
  mainView, setMainView, showPiano, setShowPiano,
  isSustainPedalDown,
  onImportMidi, onExportMidi,
  setShowInfo, setShowSettings, showSettings,
  settingsButtonRef, infoButtonRef,
}) => {
  const { theme, t, setIsZenMode } = useSettings();
  const { currentInstrument, handleInstrumentChange, masterVolume, setMasterVolume, isLoading } = useSynth();
  const { isMetronomeOn, setIsMetronomeOn, bpm, setBpm, metronomeSound, setMetronomeSound, METRONOME_SOUNDS } = useMetronome();
  const isMetronomeSound = (value: string): value is MetronomeSound => (
    METRONOME_SOUNDS.some(sound => sound.id === value)
  );

  return (
    <div className={`kp-bar ${theme.toolbarText} flex flex-wrap items-center gap-2 px-[var(--kp-margin)] py-2 z-40 shrink-0 relative`}>
      <div className="flex items-center gap-2 mr-1">
        <KeyPianoLogo className="w-5 h-5 text-[color:var(--kp-played)]" />
        <span className="text-sm font-semibold">{t.title}</span>
        <span className={`w-2 h-2 rounded-full transition-colors ${isSustainPedalDown ? 'bg-[color:var(--kp-guide)]' : 'bg-transparent'}`} title={isSustainPedalDown ? t.sustain : undefined} />
      </div>

      <div className="kp-row ml-auto lg:order-3">
        <button type="button" onClick={() => setShowPiano(!showPiano)} className="kp-ctl" title={t.togglePiano} aria-label={t.togglePiano} aria-pressed={showPiano}>
          <Piano className="w-4 h-4" />
        </button>
        <button type="button" onClick={() => setIsZenMode(true)} className="kp-ctl" title={t.zenMode} aria-label={t.zenMode}>
          <Maximize className="w-4 h-4" />
        </button>
        <button type="button" ref={infoButtonRef} onClick={() => setShowInfo(true)} className="kp-ctl" title={t.aboutTitle} aria-label={t.aboutTitle}>
          <Info className="w-4 h-4" />
        </button>
        <button type="button" ref={settingsButtonRef} onClick={() => setShowSettings(!showSettings)} className="kp-ctl" title={t.settings} aria-label={t.settings} aria-expanded={showSettings} aria-controls="keypiano-settings-panel">
          <Settings className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => setIsToolbarOpen(!isToolbarOpen)}
          className="kp-ctl kp-ctl--menu lg:hidden"
          aria-label={isToolbarOpen ? t.closeToolbar : t.openToolbar}
          aria-expanded={isToolbarOpen}
          aria-controls="keypiano-toolbar-controls"
        >
          {isToolbarOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
      </div>

      <div id="keypiano-toolbar-controls" className={`${isToolbarOpen ? 'flex' : 'hidden'} lg:flex lg:order-2 w-full lg:w-auto lg:flex-1 flex-wrap items-center gap-x-2.5 min-[1366px]:gap-x-5 gap-y-2`}>
        {/* Sound */}
        <div className="flex items-center gap-2">
          <Music className={`w-4 h-4 ${theme.mutedText}`} />
          <select
            id="toolbar-instrument"
            aria-label={t.instrument}
            value={currentInstrument}
            onChange={(e) => {
              const value = e.target.value;
              if (isInstrumentID(value)) handleInstrumentChange(value);
            }}
            disabled={isLoading || isRecording || isPlayingBack}
            className="kp-field text-xs w-[148px] min-[1366px]:w-[176px] min-[1440px]:w-auto"
          >
            {INSTRUMENT_GROUPS.map(group => (
              <optgroup key={group} label={t.instrumentGroups[group]}>
                {INSTRUMENTS.filter(inst => inst.group === group).map(inst => (
                  <option key={inst.id} value={inst.id}>
                    {t.instruments[inst.id]} {inst.type === 'custom' ? t.instruments.custom_suffix : t.instruments.gm_suffix}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <Volume2 className={`w-4 h-4 ml-1 ${theme.mutedText} ${masterVolume > 0 ? '' : 'opacity-50'}`} />
          <input
            aria-label={t.masterVolume}
            type="range" min="0" max={MAX_MASTER_VOLUME} step="0.01" value={masterVolume}
            onChange={(e) => setMasterVolume(parseFloat(e.target.value))}
            className="kp-slider w-20"
            style={{ '--fill': `${(masterVolume / MAX_MASTER_VOLUME) * 100}%` } as React.CSSProperties}
            title={`${t.masterVolume} · ${Math.round(masterVolume * 100)}%`}
          />
        </div>
        {/* Metronome */}
        <div className="kp-row !gap-1.5">
          <button type="button" onClick={() => setIsMetronomeOn(prev => !prev)} className="kp-ctl" title={t.metronomeToggle} aria-label={t.metronomeToggle} aria-pressed={isMetronomeOn}>
            <Timer className="w-4 h-4" />
          </button>
          <input aria-label={t.controls.bpm} title={t.controls.bpm} type="number" min="40" max="240" value={bpm} onChange={(e) => setBpm(Math.max(40, Math.min(240, parseInt(e.target.value) || 120)))}
            className="kp-field text-xs w-12 text-center" />
          <select value={metronomeSound} onChange={(e) => {
            const value = e.target.value;
            if (isMetronomeSound(value)) setMetronomeSound(value);
          }} aria-label={t.metronomeSound} title={t.metronomeSound} className="kp-field text-xs max-w-[92px]">
            {METRONOME_SOUNDS.map(s => <option key={s.id} value={s.id}>{t.metronome[s.id]}</option>)}
          </select>
        </div>
        {/* Recorder */}
        <div className="kp-row">
          <button type="button" onMouseDown={preventMouseFocus} onClick={toggleRecording} className="kp-ctl kp-ctl--rec" title={t.record} aria-label={t.record} aria-pressed={isRecording}>
            {isRecording ? <Square className="w-3 h-3 fill-current animate-pulse" /> : <Circle className="w-4 h-4 fill-current" />}
          </button>
          <button type="button" onMouseDown={preventMouseFocus} onClick={togglePlayback} disabled={isRecording || recordedEvents.length === 0 || (isPracticePreparing && !isPlayingBack)} className="kp-ctl" title={isPracticePreparing ? practicePreparationLabel : t.playPause} aria-label={t.playPause} aria-keyshortcuts={mainView === 'arrange' ? 'Space F9' : 'F9'} aria-pressed={isPlayingBack}>
            {isPlayingBack ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
          </button>
          <button type="button" onMouseDown={preventMouseFocus} onClick={stopAndReset} className="kp-ctl" title={t.stopReset} aria-label={t.stopReset}>
            <RotateCcw className="w-4 h-4" />
          </button>
          <span className={`kp-time ${isRecording ? 'is-recording' : isPlayingBack ? 'is-running' : ''}`}>{formatTime(elapsedTime)}</span>
          <button type="button" onClick={onImportMidi} disabled={isRecording || isLoading} className="kp-ctl" title={t.importMidi} aria-label={t.importMidi}>
            <FileUp className="w-4 h-4" />
          </button>
          <button type="button" onClick={onExportMidi} disabled={recordedEvents.length === 0} className="kp-ctl" title={t.exportMidi} aria-label={t.exportMidi}>
            <Download className="w-4 h-4" />
          </button>
          <button type="button" ref={takesButtonRef} onClick={() => setShowTakes(!showTakes)} className="kp-ctl" title={t.takes.title} aria-label={t.takes.title} aria-expanded={showTakes} aria-controls="keypiano-takes-panel">
            <History className="w-4 h-4" />
          </button>
        </div>
        {/* What the screen shows */}
        <nav aria-label={t.view} className="kp-row">
          {VIEWS.map(({ id, Icon }) => (
            <button key={id} type="button" onMouseDown={preventMouseFocus} onClick={() => setMainView(id)} aria-label={t.views[id]} title={t.views[id]} aria-pressed={mainView === id} className="kp-ctl">
              <Icon className="w-4 h-4" />
            </button>
          ))}
        </nav>
        <button type="button" onMouseDown={preventMouseFocus} onClick={() => setIsPracticeMode(!isPracticeMode)} className="kp-ctl" title={t.practiceHint} aria-pressed={isPracticeMode}>
          <GraduationCap className="w-4 h-4" /><span className="text-xs whitespace-nowrap">{t.practiceMode}</span>
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
