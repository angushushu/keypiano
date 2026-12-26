import { useEffect, useState } from 'react';

/** An on/off preference remembered in localStorage. On until turned off. */
export function useStoredFlag(key: string) {
    const [isOn, setIsOn] = useState(() => {
        try { return localStorage.getItem(key) !== 'off'; } catch { return true; }
    });
    useEffect(() => {
        try { localStorage.setItem(key, isOn ? 'on' : 'off'); } catch { /* The preference still applies for this session. */ }
    }, [key, isOn]);
    return [isOn, setIsOn] as const;
}
