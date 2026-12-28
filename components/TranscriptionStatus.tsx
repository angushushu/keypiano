import React from 'react';
import { X } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';
import type { TranscriptionJob } from '../hooks/useAudioTranscription';

interface TranscriptionStatusProps {
  job: TranscriptionJob;
  onCancel: () => void;
}

const TranscriptionStatus: React.FC<TranscriptionStatusProps> = ({ job, onCancel }) => {
  const { t } = useSettings();
  const percent = Math.round((job.progress ?? 0) * 100);
  const label = job.progress === null ? t.transcription.loading : t.transcription.working;
  return (
    <div className="kp-sheet kp-sheet--note absolute top-3 left-1/2 -translate-x-1/2 z-40 w-[min(90%,22rem)]">
      <div className="flex-1 min-w-0">
        <div className="flex gap-2 mb-1.5">
          <span role="status" className="truncate" title={job.name}>{label.replace('{name}', () => job.name)}</span>
          {job.progress !== null && <span className="ml-auto tabular-nums">{percent}%</span>}
        </div>
        <span className="kp-slot" role="progressbar" aria-label={t.transcription.progress} aria-valuemin={0} aria-valuemax={100} aria-valuenow={job.progress === null ? undefined : percent}>
          <span className="block h-full bg-[color:var(--kp-played)] transition-[width]" style={{ width: `${percent}%` }} />
        </span>
      </div>
      <button type="button" onClick={onCancel} className="kp-ctl" title={t.transcription.cancel} aria-label={t.transcription.cancel}>
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default TranscriptionStatus;
