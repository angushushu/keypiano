import React, { useEffect, useRef } from 'react';
import { Map as MapIcon, Palette, Languages, Usb, Server } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';
import { useSynth } from '../contexts/SynthContext';
import { SAMPLE_SOURCES, isSampleSourceID } from '../services/sampleSources';
import { THEMES, type Theme } from '../theme';
import { KEYMAP_PRESETS, KeymapID } from '../constants';
import { Language } from '../i18n';

interface SettingsPanelProps {
  show: boolean;
  onClose: () => void;
  panelRef: React.RefObject<HTMLDivElement>;
  keymapId: string;
  setKeymapId: (id: KeymapID) => void;
  settingsButtonRef: React.RefObject<HTMLButtonElement>;
  midiStatus: 'idle' | 'requesting' | 'connected' | 'denied' | 'unsupported';
  midiInputCount: number;
  requestMidiAccess: () => Promise<void>;
  /** Recording or playback is running, so the sound set must not be reloaded. */
  isSampleSourceLocked: boolean;
  /** Practice hints may use the numpad and arrow keys. */
  useNumpadHints: boolean;
  setUseNumpadHints: (value: boolean) => void;
}

/** A theme in miniature: a key, a pressed key and a guided key on its own keyboard colour. */
const ThemeSwatch: React.FC<{ palette: Theme['palette'] }> = ({ palette }) => (
  <span aria-hidden="true" className="flex gap-1 justify-center p-2 rounded-[5px]" style={{ background: palette.keyboardBg }}>
    {[palette.keyBg, palette.keyAltBg, palette.played, palette.guide].map((color, index) => (
      <span key={index} className="kp-chip" style={{ backgroundColor: color }} />
    ))}
  </span>
);

const SettingsPanel: React.FC<SettingsPanelProps> = ({
  show,
  onClose,
  panelRef,
  keymapId,
  setKeymapId,
  settingsButtonRef,
  midiStatus,
  midiInputCount,
  requestMidiAccess,
  isSampleSourceLocked,
  useNumpadHints,
  setUseNumpadHints,
}) => {
  const { language, setLanguage, themeId, setThemeId, theme, t } = useSettings();
  const { sampleSource, handleSampleSourceChange, isLoading } = useSynth();
  const firstSelectRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    if (!show) return;
    firstSelectRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      onClose();
      settingsButtonRef.current?.focus();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose, settingsButtonRef, show]);

  if (!show) return null;

  const isLanguage = (value: string): value is Language => value === 'en' || value === 'zh';

  return (
    <div
      ref={panelRef}
      id="keypiano-settings-panel"
      role="dialog"
      aria-labelledby="settings-panel-title"
      className="kp-sheet fixed top-[54px] right-[var(--kp-margin)] w-[19rem] max-h-[calc(100vh-4.25rem)] overflow-y-auto z-50 p-4 flex flex-col gap-3"
    >
      <h2 id="settings-panel-title" className={`text-sm font-bold ${theme.toolbarText}`}>{t.settings}</h2>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="keymap-select" className={`flex items-center gap-2 text-xs px-1 ${theme.toolbarText}`}><MapIcon className="w-3 h-3" /><span>{t.keymap}</span></label>
        <select ref={firstSelectRef} id="keymap-select" value={keymapId} onChange={(e) => {
          const value = e.target.value;
          if (value in KEYMAP_PRESETS) setKeymapId(value as KeymapID);
        }} className="kp-field w-full text-xs">
          {Object.entries(KEYMAP_PRESETS).map(([id, cfg]) => (<option key={id} value={id}>{cfg.name}</option>))}
        </select>
        <label className={`flex items-start gap-2 text-xs px-1 mt-1 cursor-pointer ${theme.toolbarText}`}>
          <input type="checkbox" checked={useNumpadHints} onChange={(e) => setUseNumpadHints(e.target.checked)} className="kp-check mt-0.5" />
          <span className="flex flex-col">
            <span>{t.numpadHints.label}</span>
            <span className="text-[11px] opacity-70">{t.numpadHints.hint}</span>
          </span>
        </label>
      </div>
      <div className={`h-px border-b ${theme.panelBorder}`}></div>
      <div className="flex flex-col gap-1.5">
        <span id="theme-label" className={`flex items-center gap-2 text-xs px-1 ${theme.toolbarText}`}><Palette className="w-3 h-3" /><span>{t.theme}</span></span>
        <div role="group" aria-labelledby="theme-label" className="grid grid-cols-3 gap-1">
          {Object.values(THEMES).map(({ id, palette }) => (
            <button key={id} type="button" aria-pressed={id === themeId} onClick={() => setThemeId(id)}
              className={`p-1 rounded border-2 flex flex-col gap-1 text-[11px] leading-tight ${theme.toolbarText} ${id === themeId ? 'border-[color:var(--kp-played)]' : 'border-transparent hover:border-[color:var(--kp-panel-border)]'}`}>
              <ThemeSwatch palette={palette} />
              <span className="truncate">{t.themes[id]}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="language-select" className={`flex items-center gap-2 text-xs px-1 ${theme.toolbarText}`}><Languages className="w-3 h-3" /><span>{t.language}</span></label>
        <select id="language-select" value={language} onChange={(e) => {
          const value = e.target.value;
          if (isLanguage(value)) setLanguage(value);
        }} className="kp-field w-full text-xs">
          <option value="en">English</option><option value="zh">中文</option>
        </select>
      </div>
      <div className={`h-px border-b ${theme.panelBorder}`}></div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="sample-source-select" className={`flex items-center gap-2 text-xs px-1 ${theme.toolbarText}`}><Server className="w-3 h-3" /><span>{t.sampleSource.title}</span></label>
        <select id="sample-source-select" value={sampleSource} disabled={isLoading || isSampleSourceLocked} aria-describedby="sample-source-hint" onChange={(e) => {
          const value = e.target.value;
          if (isSampleSourceID(value)) void handleSampleSourceChange(value);
        }} className="kp-field w-full text-xs">
          {SAMPLE_SOURCES.map(source => (<option key={source.id} value={source.id}>{t.sampleSource.options[source.id]}</option>))}
        </select>
        <p id="sample-source-hint" className={`text-[11px] px-1 ${theme.toolbarText} opacity-70`}>{t.sampleSource.hint}</p>
        <p className={`text-[11px] px-1 ${theme.toolbarText} opacity-70`}>
          {t.sampleSource.blockCredit}{' '}
          <a href="https://github.com/minetest-mods/mesecons/tree/master/mesecons_noteblock" target="_blank" rel="noopener noreferrer" className="underline">Mesecons</a>
          {' · '}
          <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer" className="underline">CC BY 3.0</a>
          {' / '}
          <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer" className="underline">CC BY-SA 3.0</a>
        </p>
      </div>
      <div className={`h-px border-b ${theme.panelBorder}`}></div>
      <div className="flex flex-col gap-2">
        <div className={`flex items-center gap-2 text-xs px-1 ${theme.toolbarText}`}><Usb className="w-3 h-3" /><span>{t.midi.title}</span></div>
        <p className={`text-[11px] px-1 ${theme.toolbarText} opacity-70`} role="status">
          {midiStatus === 'requesting' && t.midi.requesting}
          {midiStatus === 'connected' && `${t.midi.connected} · ${midiInputCount} ${t.midi.inputs}`}
          {midiStatus === 'denied' && t.midi.denied}
          {midiStatus === 'unsupported' && t.midi.unsupported}
          {midiStatus === 'idle' && t.midi.enable}
        </p>
        {midiStatus !== 'connected' && midiStatus !== 'unsupported' && (
          <button
            type="button"
            disabled={midiStatus === 'requesting'}
            onClick={() => void requestMidiAccess()}
            className="kp-ctl kp-ctl--main w-full text-xs font-semibold"
          >
            {midiStatus === 'denied' ? t.midi.retry : t.midi.enable}
          </button>
        )}
      </div>
    </div>
  );
};

export default SettingsPanel;
