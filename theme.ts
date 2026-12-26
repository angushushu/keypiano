// Themes are palettes. Components style themselves with the shared classes in
// THEME_CLASSES and with the style sheets in src/ (the keys, the controls);
// both read CSS variables, so a theme only supplies the values.
// That keeps one meaning per colour across the whole page: `played` is always
// "a key you are pressing" and `guide` is always "a key practice wants next",
// on the computer keyboard, the piano, the waterfall and the toolbar alike.

export type ThemeID =
  | 'night' | 'day' | 'studio'
  | 'dark' | 'light' | 'cyber' | 'fauvism' | 'minimalist' | 'pastel';

export const DEFAULT_THEME_ID: ThemeID = 'dark';

export interface ThemePalette {
  appBg: string;
  barBg: string;          // title row, toolbar and status bar
  barBorder: string;
  panelBg: string;        // settings, history and dialogs
  panelBorder: string;
  fieldBg: string;        // the bottom of the wells: inputs, the time, progress bars
  hoverBg: string;        // flat themes: a control under the pointer or switched on
  text: string;
  textMuted: string;
  keyboardBg: string;     // CSS background under the keys; the same as barBg unless a theme wants a bar
  keyboardAccent: string; // text next to the keys (the support link); must read on keyboardBg
  keyBg: string;
  keyBorder: string;
  keyEdge: string;        // flat themes: the key's lower edge, drawn as a hard shadow
  keyLabel: string;       // QWERTY cap label
  keyText: string;        // jianpu digit
  played: string;         // a key you are pressing (6-digit hex: the waterfall adds alpha to it)
  playedInk: string;
  playedDeep: string;     // pressed black piano keys and black-key waterfall notes; must stand out on pianoBlack
  guide: string;          // practice: fades in as a note approaches, full = play now
  guideInk: string;
  rec: string;
  pianoWhite: string;
  pianoBlack: string;
  pianoBorder: string;
  staveBg: string;
  staveInk: string;
  waterfallBg: string;
  keyRadius: string;
  keyBorderWidth: string;
  keyEdgeDepth: string;
  /** Box-shadow for lit keys; 'none' everywhere except themes built on glow. */
  glowPlayed: string;
  glowGuide: string;
  keyAltBg: string;       // function and modifier keys, and the ones that do nothing here
  keyAltText: string;
}

/** What a palette may leave out. */
type PaletteInput = Omit<ThemePalette, 'keyAltBg' | 'keyAltText'>
  & Partial<Pick<ThemePalette, 'keyAltBg' | 'keyAltText'>>;

/** `moulded` keys are lit like real keycaps; `flat` ones are plain shapes. */
export type ThemeFinish = 'moulded' | 'flat';

// ─── Palettes ───────────────────────────────────────────────────

const NIGHT: PaletteInput = {
  appBg: '#1d2026', barBg: '#1d2026', barBorder: '#24272d', panelBg: '#22262d', panelBorder: '#2c313b',
  fieldBg: '#0f1114', hoverBg: '#272a31', text: '#e6e8ec', textMuted: '#99a0ac',
  keyboardBg: '#1d2026', keyboardAccent: '#8d939f', keyBg: '#3c4048', keyBorder: '#2f343e', keyEdge: '#0a0c0f', keyLabel: '#a9aeb8', keyText: '#e9ecf1',
  played: '#ffb547', playedInk: '#221700', playedDeep: '#e39a26', guide: '#45c9bd', guideInk: '#062421', rec: '#f0524f',
  pianoWhite: '#ebe9e3', pianoBlack: '#1a1c21', pianoBorder: '#b9b6ae',
  staveBg: '#181b21', staveInk: '#e6e8ec', waterfallBg: '#0f1115',
  keyRadius: '6px', keyBorderWidth: '1px', keyEdgeDepth: '2px', glowPlayed: 'none', glowGuide: 'none',
  keyAltBg: '#262930', keyAltText: '#cfd3da',
};

const DAY: PaletteInput = {
  appBg: '#dcdee2', barBg: '#dcdee2', barBorder: '#cacdd3', panelBg: '#e6e8eb', panelBorder: '#dadde3',
  fieldBg: '#cdd0d7', hoverBg: '#cbced4', text: '#1b1e25', textMuted: '#565d6b',
  keyboardBg: '#dcdee2', keyboardAccent: '#565d6b', keyBg: '#f8f8f7', keyBorder: '#d3d7de', keyEdge: '#bfc4cd', keyLabel: '#6a6f79', keyText: '#1e2330',
  played: '#2f5fe8', playedInk: '#ffffff', playedDeep: '#6f93ff', guide: '#e2891b', guideInk: '#2b1a05', rec: '#e23d3a',
  pianoWhite: '#ffffff', pianoBlack: '#252a35', pianoBorder: '#c9cdd5',
  staveBg: '#ffffff', staveInk: '#1e2330', waterfallBg: '#1e2330',
  keyRadius: '6px', keyBorderWidth: '1px', keyEdgeDepth: '2px', glowPlayed: 'none', glowGuide: 'none',
  keyAltBg: '#b4b9c2', keyAltText: '#1b1e25',
};

const STUDIO: PaletteInput = {
  appBg: '#2a201a', barBg: '#2a201a', barBorder: '#3b2e26', panelBg: '#30251e', panelBorder: '#3a2f26',
  fieldBg: '#1b1410', hoverBg: '#3f3128', text: '#efe6d6', textMuted: '#bfb09b',
  keyboardBg: '#2a201a', keyboardAccent: '#b3a48f', keyBg: '#eee3cf', keyBorder: '#d6c9b2', keyEdge: '#8f8069', keyLabel: '#70634d', keyText: '#2a1f15',
  played: '#dba53f', playedInk: '#1c1307', playedDeep: '#c9932f', guide: '#a8433a', guideInk: '#f6ece0', rec: '#d9543f',
  pianoWhite: '#ede4d3', pianoBlack: '#1b1512', pianoBorder: '#b3a58f',
  staveBg: '#efe6d6', staveInk: '#2a1f15', waterfallBg: '#0f0b09',
  keyRadius: '5px', keyBorderWidth: '1px', keyEdgeDepth: '2px', glowPlayed: 'none', glowGuide: 'none',
  keyAltBg: '#5e4838', keyAltText: '#f3e6cf',
};

// The original themes, remade on the same rules: a single-colour toolbar, and
// one colour each for "pressed" and "guide".

const DARK: PaletteInput = {
  appBg: '#25262a', barBg: '#25262a', barBorder: '#34363b', panelBg: '#2b2c31', panelBorder: '#3d3f45',
  fieldBg: '#1a1b1e', hoverBg: '#383a40', text: '#ececec', textMuted: '#a9abb1',
  keyboardBg: '#25262a', keyboardAccent: '#a9abb1', keyBg: '#eae9e5', keyBorder: '#dcdcd8', keyEdge: '#7c7c78',
  keyLabel: '#69665e', keyText: '#1d1d1f',
  played: '#ffb224', playedInk: '#231a00', playedDeep: '#e39a12', guide: '#4fb8f0', guideInk: '#04202e', rec: '#ef4444',
  pianoWhite: '#f7f7f5', pianoBlack: '#151517', pianoBorder: '#a9a9a5',
  staveBg: '#1c1d20', staveInk: '#e6e6e6', waterfallBg: '#1a1b1e',
  keyRadius: '5px', keyBorderWidth: '1px', keyEdgeDepth: '2px', glowPlayed: 'none', glowGuide: 'none',
  keyAltBg: '#50545c', keyAltText: '#efeeea',
};

const LIGHT: PaletteInput = {
  appBg: '#e2e2e0', barBg: '#e2e2e0', barBorder: '#d0d0cd', panelBg: '#ebebe9', panelBorder: '#dcdcdc',
  fieldBg: '#d2d2cf', hoverBg: '#d1d1ce', text: '#1f1f1f', textMuted: '#5f5f5d',
  keyboardBg: '#e2e2e0', keyboardAccent: '#5f5f5d', keyBg: '#fbfbfa', keyBorder: '#d2d2d2', keyEdge: '#b9b9b9', keyLabel: '#6c6c6a', keyText: '#1f1f1f',
  played: '#2563eb', playedInk: '#ffffff', playedDeep: '#6b98f2', guide: '#15803d', guideInk: '#ffffff', rec: '#dc2626',
  pianoWhite: '#ffffff', pianoBlack: '#2a2a2a', pianoBorder: '#c4c4c4',
  staveBg: '#fcfcfc', staveInk: '#1f1f1f', waterfallBg: '#262626',
  keyRadius: '6px', keyBorderWidth: '1px', keyEdgeDepth: '2px', glowPlayed: 'none', glowGuide: 'none',
  keyAltBg: '#bfbfbc', keyAltText: '#1f1f1f',
};

const CYBER: PaletteInput = {
  appBg: '#07080c', barBg: '#0d0f16', barBorder: '#1c2a3a', panelBg: '#0a0d14', panelBorder: '#1c2a3a',
  fieldBg: '#05060a', hoverBg: '#15202d', text: '#c9f6ff', textMuted: '#5f8ea0',
  keyboardBg: 'radial-gradient(ellipse at center, #0b1420 0%, #05060a 75%)', keyboardAccent: '#e879f9', keyBg: '#0f141d', keyBorder: '#1f3647', keyEdge: '#03040a',
  keyLabel: '#5f8ea0', keyText: '#7fe8ff',
  played: '#22d3ee', playedInk: '#001417', playedDeep: '#0891b2', guide: '#e879f9', guideInk: '#22002a', rec: '#ff3b6b',
  pianoWhite: '#c8d3dc', pianoBlack: '#0b0f16', pianoBorder: '#56707f',
  staveBg: '#0a0d14', staveInk: '#9bebff', waterfallBg: '#05060a',
  keyRadius: '3px', keyBorderWidth: '1px', keyEdgeDepth: '1px',
  glowPlayed: '0 0 14px rgba(34, 211, 238, 0.55)', glowGuide: '0 0 14px rgba(232, 121, 249, 0.5)',
  keyAltBg: '#0a0e15', keyAltText: '#7fe8ff',
};

// Matisse cut-outs: flat blocks of ultramarine, vermilion, cadmium yellow and
// emerald with a dark outline, instead of every saturated colour at once.
const FAUVISM: PaletteInput = {
  appBg: '#f3e9d2', barBg: '#1f3a93', barBorder: '#152a6e', panelBg: '#2a4aa8', panelBorder: '#152a6e',
  fieldBg: '#152a6e', hoverBg: '#2f55c0', text: '#fff6e0', textMuted: '#c8d2f5',
  keyboardBg: '#d9412b', keyboardAccent: '#fff6e0', keyBg: '#f7d046', keyBorder: '#13213f', keyEdge: '#13213f', keyLabel: '#7a5200', keyText: '#13213f',
  played: '#1f7a4d', playedInk: '#ffffff', playedDeep: '#35b374', guide: '#1f3a93', guideInk: '#ffffff', rec: '#b3121b',
  pianoWhite: '#fff6e0', pianoBlack: '#13213f', pianoBorder: '#13213f',
  staveBg: '#fff6e0', staveInk: '#13213f', waterfallBg: '#13213f',
  keyRadius: '4px', keyBorderWidth: '2px', keyEdgeDepth: '3px', glowPlayed: 'none', glowGuide: 'none',
  keyAltBg: '#fff6e0', keyAltText: '#13213f',
};

const MINIMALIST: PaletteInput = {
  appBg: '#ffffff', barBg: '#ffffff', barBorder: '#111111', panelBg: '#ffffff', panelBorder: '#111111',
  fieldBg: '#ffffff', hoverBg: '#f0f0f0', text: '#111111', textMuted: '#6b6b6b',
  keyboardBg: '#ffffff', keyboardAccent: '#111111', keyBg: '#ffffff', keyBorder: '#c9c9c9', keyEdge: '#c9c9c9', keyLabel: '#707070', keyText: '#111111',
  played: '#111111', playedInk: '#ffffff', playedDeep: '#6b6b6b', guide: '#d42f36', guideInk: '#ffffff', rec: '#d42f36',
  pianoWhite: '#ffffff', pianoBlack: '#111111', pianoBorder: '#111111',
  staveBg: '#ffffff', staveInk: '#111111', waterfallBg: '#ffffff',
  keyRadius: '0px', keyBorderWidth: '1px', keyEdgeDepth: '0px', glowPlayed: 'none', glowGuide: 'none',
};

const PASTEL: PaletteInput = {
  appBg: '#f0e1e8', barBg: '#f0e1e8', barBorder: '#e2cdd8', panelBg: '#f5e9ef', panelBorder: '#efd9e4',
  fieldBg: '#dfcbd6', hoverBg: '#e3ced9', text: '#4a3f55', textMuted: '#675a7b',
  keyboardBg: '#f0e1e8', keyboardAccent: '#675a7b', keyBg: '#fffafc', keyBorder: '#ecd9e7', keyEdge: '#dcc4d6', keyLabel: '#7a6b8c', keyText: '#4a3f55',
  played: '#b69cf0', playedInk: '#2d1f4d', playedDeep: '#cdb9ff', guide: '#7fcfc0', guideInk: '#0f3a33', rec: '#f07a8a',
  pianoWhite: '#ffffff', pianoBlack: '#5b4e6b', pianoBorder: '#e2cfdc',
  staveBg: '#fffafc', staveInk: '#4a3f55', waterfallBg: '#3a3044',
  keyRadius: '10px', keyBorderWidth: '1px', keyEdgeDepth: '3px', glowPlayed: 'none', glowGuide: 'none',
  keyAltBg: '#cbbbeb', keyAltText: '#3a2f4a',

};

// ─── Shared classes (identical for every theme) ─────────────────

const THEME_CLASSES = {
  appBg: 'bg-[color:var(--kp-app-bg)]',
  toolbarBorder: 'border-[color:var(--kp-bar-border)]',
  toolbarText: 'text-[color:var(--kp-text)]',
  mutedText: 'text-[color:var(--kp-text-muted)]',
  panelBg: 'bg-[color:var(--kp-panel-bg)]',
  panelBorder: 'border-[color:var(--kp-panel-border)]',
  accentText: 'text-[color:var(--kp-played)]',
};

export type Theme = typeof THEME_CLASSES & {
  id: ThemeID;
  isLight: boolean;
  finish: ThemeFinish;
  palette: ThemePalette;
  waterfallWhiteHex: string;
  waterfallBlackHex: string;
};

const makeTheme = (id: ThemeID, isLight: boolean, palette: PaletteInput, finish: ThemeFinish = 'moulded'): Theme => ({
  ...THEME_CLASSES,
  id,
  isLight,
  finish,
  palette: { keyAltBg: palette.keyBg, keyAltText: palette.keyText, ...palette },
  waterfallWhiteHex: palette.played,
  waterfallBlackHex: palette.playedDeep,
});

// Order is the order shown in Settings.
export const THEMES: Record<ThemeID, Theme> = {
  dark: makeTheme('dark', false, DARK),
  night: makeTheme('night', false, NIGHT),
  day: makeTheme('day', true, DAY),
  studio: makeTheme('studio', false, STUDIO),
  light: makeTheme('light', true, LIGHT),
  cyber: makeTheme('cyber', false, CYBER, 'flat'),
  fauvism: makeTheme('fauvism', true, FAUVISM, 'flat'),
  minimalist: makeTheme('minimalist', true, MINIMALIST, 'flat'),
  pastel: makeTheme('pastel', true, PASTEL),
};

/** Whether a #rrggbb colour is dark, so light and shade on it need other amounts. */
export function isDarkColor(hex: string): boolean {
  const value = Number.parseInt(hex.slice(1), 16);
  return 0.299 * (value >> 16) + 0.587 * ((value >> 8) & 255) + 0.114 * (value & 255) < 128;
}

const toKebab = (key: string) => key.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`);

/** The CSS variables a theme sets on the document root, e.g. `--kp-key-bg`. */
export function themeCssVariables(theme: Theme): Record<string, string> {
  return Object.fromEntries(Object.entries(theme.palette).map(([key, value]) => [`--kp-${toKebab(key)}`, value]));
}
