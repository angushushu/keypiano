import React, { useEffect, useRef, useMemo } from 'react';
import { RecordedEvent } from '../types';
import { PIANO_KEYS } from '../services/pianoLayout';
import { eventsToRollNotes } from '../services/pianoRoll';
import { Theme } from '../theme';

/** Notes still to come are a little quieter than the ones sounding now. */
const UPCOMING_NOTE_ALPHA = 0.72;
const KEY_BY_MIDI = new Map(PIANO_KEYS.map(key => [key.midi, key]));

interface WaterfallVisualizerProps {
    recording: RecordedEvent[];
    currentTimeMs: number;
    playbackSpeed: number;
    lookaheadMs?: number; 
    theme?: Theme;
}

const WaterfallVisualizer: React.FC<WaterfallVisualizerProps> = ({
    recording,
    currentTimeMs,
    playbackSpeed,
    lookaheadMs = 2500,
    theme
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const currentTimeRef = useRef(currentTimeMs);
    const playbackSpeedRef = useRef(playbackSpeed);
    const lookaheadRef = useRef(lookaheadMs);
    const noteBlocksRef = useRef<Array<{ midi: number; startTime: number; endTime: number; isBlack: boolean }>>([]);
    const themeRef = useRef(theme);

    // Produce blocks with start/end time
    const noteBlocks = useMemo(() => {
        return eventsToRollNotes(recording).map(note => ({
            midi: note.pitch, startTime: note.start,
            endTime: note.held ? note.start + 500 : Math.max(note.end, note.start + 50),
            isBlack: KEY_BY_MIDI.get(note.pitch)?.isBlack ?? false,
        }));
    }, [recording]);

    useEffect(() => {
        currentTimeRef.current = currentTimeMs;
        playbackSpeedRef.current = playbackSpeed;
        lookaheadRef.current = lookaheadMs;
        noteBlocksRef.current = noteBlocks;
        themeRef.current = theme;
    }, [currentTimeMs, playbackSpeed, lookaheadMs, noteBlocks, theme]);

    // Track canvas dimensions to avoid reallocating every frame
    const canvasSizeRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 });

    // Render loop
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;

        const updateCanvasSize = () => {
            const rect = canvas.getBoundingClientRect();
            const dpr = window.devicePixelRatio || 1;
            const newW = Math.round(rect.width * dpr);
            const newH = Math.round(rect.height * dpr);
            if (canvasSizeRef.current.width !== newW || canvasSizeRef.current.height !== newH) {
                canvas.width = newW;
                canvas.height = newH;
                canvasSizeRef.current = { width: newW, height: newH };
            }
        };

        // ResizeObserver to handle container size changes
        const resizeObserver = new ResizeObserver(() => {
            updateCanvasSize();
        });
        resizeObserver.observe(canvas);
        updateCanvasSize();

        const render = () => {
            const { width: cw, height: ch } = canvasSizeRef.current;
            if (cw === 0 || ch === 0) {
                animationFrameId = requestAnimationFrame(render);
                return;
            }
            const dpr = window.devicePixelRatio || 1;
            const width = cw / dpr;
            const height = ch / dpr;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, width, height);

            // Time window bounds
            const frameTime = currentTimeRef.current;
            const frameSpeed = playbackSpeedRef.current;
            const frameLookahead = lookaheadRef.current;
            const frameTheme = themeRef.current;
            const visibleStartTime = frameTime;
            const visibleEndTime = frameTime + (frameLookahead / frameSpeed);

            // Draw grid lines separating white keys for reference
            ctx.strokeStyle = 'rgba(128, 128, 128, 0.12)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            const whiteKeyCount = 52;
            const unitWidth = width / whiteKeyCount;
            for (let i = 1; i < whiteKeyCount; i++) {
                ctx.moveTo(i * unitWidth, 0);
                ctx.lineTo(i * unitWidth, height);
            }
            ctx.stroke();

            // Draw blocks
            noteBlocksRef.current.forEach(blk => {
                if (blk.endTime < visibleStartTime || blk.startTime > visibleEndTime) return;

                const layout = KEY_BY_MIDI.get(blk.midi);
                if (!layout) return;

                const x = (layout.leftPct / 100) * width;
                const blockWidth = (layout.widthPct / 100) * width;

                const pixelsPerMs = height / (frameLookahead / frameSpeed);
                
                const msFromHitToStart = blk.startTime - frameTime;
                const msFromHitToEnd = blk.endTime - frameTime;

                let yBottom = height - (msFromHitToStart * pixelsPerMs);
                let yTop = height - (msFromHitToEnd * pixelsPerMs);
                
                yTop = Math.max(-50, yTop);
                yBottom = Math.min(height + 50, yBottom);

                const blockHeight = Math.max(yBottom - yTop, 4);
                
                const radius = Math.min(blockWidth / 3, 4);

                const baseColorHex = blk.isBlack ? (frameTheme?.waterfallBlackHex || '#22c55e') : (frameTheme?.waterfallWhiteHex || '#86efac');
                const isSounding = frameTime >= blk.startTime && frameTime <= blk.endTime;
                ctx.fillStyle = baseColorHex;
                ctx.globalAlpha = isSounding ? 1 : UPCOMING_NOTE_ALPHA;

                ctx.beginPath();
                ctx.roundRect(x + 1, yTop, blockWidth - 2, blockHeight, radius);
                ctx.fill();
            });

            // Draw Hit Line at the bottom
            ctx.globalAlpha = 1;
            ctx.fillStyle = frameTheme?.palette.played ?? '#f2b544';
            ctx.fillRect(0, height - 2, width, 2);

            animationFrameId = requestAnimationFrame(render);
        };
        
        render();

        return () => {
            cancelAnimationFrame(animationFrameId);
            resizeObserver.disconnect();
        };
    }, []);

    return (
        <div className="w-full h-full overflow-hidden bg-[color:var(--kp-waterfall-bg)]">
            <canvas 
                ref={canvasRef} 
                className="w-full h-full block"
            />
        </div>
    );
};

export default WaterfallVisualizer;
