import type { InstrumentGroup, InstrumentID } from './services/audioEngine';
import type { SampleSourceID } from './services/sampleSources';
import type { Hand } from './services/songbook';
import type { ThemeID } from './theme';
import type { MainView } from './types';

export type Language = 'en' | 'zh';

interface TranslationSet {
  title: string;
  loading: string;
  aboutTitle: string;
  aboutDesc: string;
  sustain: string;
  transpose: string;
  playPause: string;
  record: string;
  mobileHint: string;
  relatedProjects: string;
  sourceCode: string;
  desktopRemake: string;
  originalSite: string;
  buyCoffee: string;
  importMidi: string;
  nbsDrumsSkipped: string;
  /** An audio file being turned into notes. */
  transcription: {
    /** `{name}` is replaced by the file name in both. */
    loading: string;
    working: string;
    progress: string;
    cancel: string;
    /** `{count}` is replaced by the number of notes. */
    done: string;
    savedForLater: string;
  };
  exportMidi: string;
  settings: string;
  theme: string;
  language: string;
  view: string;
  arrange: {
    title: string; auto: string; ready: string; recording: string; editing: string;
    hint: string; empty: string; snap: string; free: string; undo: string; redo: string;
    delete: string; stop: string; zoom: string; grid: string; note: string; resize: string; selected: string;
    recordMode: string; continuous: string; pressed: string; continuousHint: string; pressedHint: string;
    paused: string; readyPressed: string; position: string; seekHint: string;
    pitchZoom: string; fit: string; fitHint: string;
  };
  views: Record<MainView, string>;
  learn: {
    today: string; goal: string; minutes: string;
    goalReached: string; streak: string; noStreak: string;
    historySummary: string; dayDetail: string;
    startFirst: string; continueWith: string;
    course: string; start: string; listen: string;
    hands: Record<Hand, string>;
    starCount: string;
    /** What earns the first, second and third star. */
    starGoals: string[];
    ownMusic: string; back: string;
  };
  practice: {
    progress: string; accuracy: string; combo: string; bestCombo: string;
    mistakes: string; missed: string; restart: string; exit: string; empty: string;
    finished: string; newBest: string; nextStar: string; allStars: string;
    again: string; next: string; withoutWaiting: string; withWaiting: string; allLessons: string;
  };
  togglePiano: string;
  practiceMode: string;
  practiceHint: string;
  speed: string;
  close: string;
  openToolbar: string;
  closeToolbar: string;
  masterVolume: string;
  instrument: string;
  metronomeToggle: string;
  metronomeSound: string;
  stopReset: string;
  zenMode: string;
  exitZenMode: string;
  pianoKeyboard: string;
  keymap: string;
  dismiss: string;
  /** Accessible name for a piano key, with `{note}` replaced by the note name. */
  playNote: string;
  /** Tooltip/ARIA text for the on-screen keyboard, keyed by KeyboardEvent.code. */
  keyDescriptions: Record<string, string>;
  shortcuts: {
    title: string;
    hint: string;
  };
  errorScreen: {
    title: string;
    message: string;
    tryAgain: string;
  };
  midi: {
    title: string;
    enable: string;
    retry: string;
    requesting: string;
    connected: string;
    denied: string;
    unsupported: string;
    inputs: string;
  };
  sampleSource: {
    title: string;
    hint: string;
    options: Record<SampleSourceID, string>;
  };
  takes: {
    title: string;
    empty: string;
    /** Name shown for a recording, with `{date}` replaced by when it was made. */
    recordingName: string;
    /** Note count, with `{count}` replaced; `notesOne` is the singular form. */
    notes: string;
    notesOne: string;
    current: string;
    delete: string;
    confirmDelete: string;
    unavailable: string;
    /** Asked before replacing a take that the browser could not save. */
    confirmDiscard: string;
  };
  numpadHints: {
    label: string;
    hint: string;
  };
  fingering: {
    planning: string;
    failed: string;
    legend: string;
    leftShort: string;
    rightShort: string;
    left: string;
    right: string;
    finger: string;
    numpadKey: string;
    hold: string;
    adaptations: string;
    release: string;
    roll: string;
    useWaitMode: string;
  };
  practiceRange: {
    /** `{count}` notes out of range now, `{octave}` suggested, `{after}` left out after switching. */
    message: string;
    apply: string;
  };
  waitMode: {
    label: string;
    toggle: string;
    /** Shown while playback waits, with `{count}` replaced by the notes left. */
    waiting: string;
    skip: string;
  };
  instruments: Record<InstrumentID, string> & {
    gm_suffix: string;
    custom_suffix: string;
    salamander_hint: string;
    standard_hint: string;
  };
  instrumentGroups: Record<InstrumentGroup, string>;
  themes: Record<ThemeID, string>;
  metronome: {
    beep: string;
    click: string;
    woodblock: string;
  };
  controls: {
    bpm: string;
    base: string;
    vel: string;
    sus: string;
    oct: string;
    off: string;
    short: string;
    long: string;
  };
  landscape: {
    title: string;
    message: string;
  };
  errors: {
    midiParseFailed: string;
    nbsParseFailed: string;
    nbsNoNotes: string;
    audioUnreadable: string;
    /** `{minutes}` is replaced by the longest length allowed. */
    audioTooLong: string;
    audioNoNotes: string;
    transcriptionFailed: string;
    midiExportFailed: string;
    audioInitFailed: string;
    importDuringRecording: string;
    lessonDuringRecording: string;
    /** Sample-download warning, with `{count}` replaced by the number of failures. */
    samplesFailed: string;
  };
}

export type { TranslationSet };

export const TRANSLATIONS: Record<Language, TranslationSet> = {
  en: {
    title: 'KeyPiano',
    arrange: {
      title: 'Arrange', auto: 'Auto record', ready: 'Play to record · appends to the end',
      recording: 'Recording · stop to edit', editing: 'Editor',
      hint: 'Click to add · right-click a note to delete · right-drag to select · Shift+click to toggle selection · drag to move · right edge to resize · drag the ruler to seek · Space to play/pause · Ctrl+Z to undo',
      empty: 'Play your keyboard or click the grid to add your first note.',
      snap: 'Snap', free: 'Free', undo: 'Undo', redo: 'Redo', delete: 'Delete selected notes',
      stop: 'Stop recording', zoom: 'Time zoom', grid: 'Piano roll',
      note: '{note} · {start}s · {duration}s', resize: 'Resize selected notes', selected: '{count} notes selected',
      recordMode: 'Auto record mode', continuous: 'Continuous', pressed: 'While keys are held',
      continuousHint: 'The first note starts a continuous recording, including pauses between notes.',
      pressedHint: 'Time advances while any key is held; releasing all keys pauses the clock until the next note.',
      paused: 'Clock paused · play to continue, stop to edit', readyPressed: 'Play to record · release all keys to pause the clock',
      position: 'Playback position (seconds)', seekHint: 'Click or drag to seek · arrow keys to adjust · Home/End to jump',
      pitchZoom: 'Pitch zoom', fit: 'Fit notes', fitHint: 'Show the full pitch range of this arrangement.',
    },
    loading: 'Loading Sounds...',
    aboutTitle: 'About KeyPiano',
    aboutDesc: 'KeyPiano is a browser-based polyphonic synthesizer inspired by FreePiano.',
    sustain: 'Sustain',
    transpose: 'Transpose/Octave',
    playPause: 'Play/Pause',
    record: 'Record',
    mobileHint: 'For mobile users: The keyboard scales to fit your screen in landscape mode.',
    relatedProjects: 'Related Projects',
    sourceCode: 'KeyPiano (Web) - Source Code',
    desktopRemake: 'FreePyano (Python) - Desktop Remake',
    originalSite: 'Original FreePiano Website',
    buyCoffee: 'Buy me a Coffee',
    importMidi: 'Import MIDI, NBS or Audio File',
    nbsDrumsSkipped: 'Imported without {count} drum hits: KeyPiano plays one pitched instrument at a time.',
    transcription: {
      loading: 'Opening {name}', working: 'Writing down the notes of {name}', progress: 'Transcription progress', cancel: 'Stop transcribing',
      done: 'Found {count} notes. Expect some wrong ones; solo piano works best. Correct them in Arrange, then export the MIDI file.',
      savedForLater: 'The notes of your audio file are ready under Recent recordings.',
    },
    exportMidi: 'Export Recording to MIDI',
    settings: 'Settings',
    theme: 'Theme',
    language: 'Language',
    view: 'View',
    learn: {
      today: 'Today', goal: 'Daily goal', minutes: '{count} min',
      goalReached: 'Goal reached.', streak: '{count} days in a row', noStreak: 'Play for a minute today to start a streak.',
      historySummary: 'Last {weeks} weeks: practised on {days} days, {minutes} min in total',
      dayDetail: '{date}: {minutes} min',
      startFirst: 'Start with lesson one', continueWith: 'Continue: {title}',
      course: 'Lessons', start: 'Practise', listen: 'Listen',
      hands: { right: 'Right hand', left: 'Left hand', both: 'Both hands' },
      starCount: '{count} of 3 stars',
      starGoals: ['Half the notes right', '90% right', 'In time, without waiting'],
      ownMusic: 'Import a MIDI, NBS or audio file to practise your own music', back: 'Back to playing',
    },
    practice: {
      progress: 'Notes played', accuracy: 'Accuracy', combo: 'Right in a row', bestCombo: 'Best run',
      mistakes: 'Wrong', missed: 'Missed', restart: 'Start over', exit: 'Stop practising', empty: 'Choose a lesson or import a MIDI, NBS or audio file to begin.',
      finished: 'Finished', newBest: 'New best', nextStar: 'Next star: {goal}', allStars: 'All three stars. This one is yours.',
      again: 'Play it again', next: 'Next lesson', withoutWaiting: 'Again, without waiting for me', withWaiting: 'Again, and wait for me', allLessons: 'All lessons',
    },
    views: { learn: 'Lessons', keyboard: 'Keyboard', waterfall: 'Waterfall', stave: 'Stave', arrange: 'Arrange' },
    togglePiano: 'Toggle Piano',
    practiceMode: 'Practise',
    practiceHint: 'Practice mode: the keys to press light up and the piece itself stays silent',
    speed: 'Speed',
    close: 'Close',
    openToolbar: 'Open controls',
    closeToolbar: 'Close controls',
    masterVolume: 'Master output volume',
    instrument: 'Instrument',
    metronomeToggle: 'Toggle metronome',
    metronomeSound: 'Metronome sound',
    stopReset: 'Stop and reset',
    zenMode: 'Zen mode',
    exitZenMode: 'Exit Zen mode',
    pianoKeyboard: '88-key piano keyboard',
    keymap: 'Keymap',
    dismiss: 'Dismiss',
    playNote: 'Play note {note}',
    keyDescriptions: {
      Escape: 'Cycle sustain level',
      F1: 'Octave down',
      F2: 'Octave up',
      F3: 'Transpose down',
      F4: 'Transpose up',
      F5: 'Keyboard velocity down',
      F6: 'Keyboard velocity up',
      F7: 'Toggle metronome',
      F8: 'Toggle stave and keyboard view',
      F9: 'Play or pause recording',
      F10: 'Start or stop recording',
      F11: 'Stop playback and reset position',
      F12: 'Reset transpose and octave',
      Coffee: 'Open support link',
      ShiftLeft: 'Raise left-hand notes by one semitone while held',
      ShiftRight: 'Mapped performance key',
      ControlLeft: 'Lower left-hand notes by one semitone while held',
      Space: 'Play or pause in Arrange; focused virtual keys play their note'
    },
    shortcuts: {
      title: 'Keyboard Shortcuts',
      hint: 'Octave and transpose keys are locked while recording or playing back, so a take keeps one consistent mapping.'
    },
    errorScreen: {
      title: 'Oops! Something went wrong',
      message: 'KeyPiano encountered an unexpected error. Your audio engine may still be running.',
      tryAgain: 'Try Again'
    },
    midi: {
      title: 'MIDI keyboard',
      enable: 'Enable MIDI',
      retry: 'Retry MIDI access',
      requesting: 'Requesting permission…',
      connected: 'MIDI access enabled',
      denied: 'MIDI access was denied',
      unsupported: 'Web MIDI is not supported in this browser',
      inputs: 'inputs connected',
    },
    sampleSource: {
      title: 'Sample server',
      hint: 'If notes are silent or slow to load, try another server. In mainland China, try a jsDelivr mirror.',
      options: {
        github: 'GitHub (default)',
        jsdelivr_fastly: 'jsDelivr mirror · Fastly',
        jsdelivr_gcore: 'jsDelivr mirror · Gcore',
      },
    },
    takes: {
      title: 'Recent recordings',
      empty: 'Recordings and imported files are saved here automatically.',
      recordingName: 'Recording {date}',
      notes: '{count} notes',
      notesOne: '{count} note',
      current: 'Loaded',
      delete: 'Delete',
      confirmDelete: 'Delete this recording? This cannot be undone.',
      unavailable: 'This browser is not saving recordings (for example in private mode), so they are lost when the page closes.',
      confirmDiscard: 'The current recording could not be saved in this browser. Replace it anyway?',
    },
    numpadHints: {
      label: 'My keyboard has a numpad',
      hint: 'On by default: unmodified notes prefer the numpad and navigation keys; the main keys handle #L/bL. Turn off if your keyboard has no numpad; some chords then need separate presses.',
    },
    fingering: {
      planning: 'Planning fingering…',
      failed: 'Fingering could not be planned. Reload the piece to retry.',
      legend: 'Suggested fingering · L/R = left/right · 1 thumb, 2 index, 3 middle, 4 ring, 5 little finger · • keep holding until the cue ends',
      leftShort: 'L', rightShort: 'R', left: 'Left hand', right: 'Right hand',
      finger: '{hand}, finger {finger}',
      numpadKey: 'Numpad {key}',
      hold: 'Keep holding until the cue ends',
      adaptations: '{roll} chords need separate presses · {release} early releases · {unreachable} notes outside range',
      release: 'Release {keys} before playing the highlighted notes.',
      roll: 'Play the bright keys first, then follow the next step.',
      useWaitMode: 'Turn on wait mode to learn the separate presses step by step.',
    },
    practiceRange: {
      message: '{count} notes are outside the keyboard range. Octave {octave} leaves {after}.',
      apply: 'Switch octave',
    },
    waitMode: {
      label: 'Wait for me',
      toggle: 'The piece waits until you play each note, and moves on as soon as you do',
      waiting: 'Play the highlighted notes · {count} left',
      skip: 'Skip',
    },
    instruments: {
      salamander: 'Yamaha C5 Grand (Pro)',
      hq_piano: 'Standard Piano (Lite)',
      electric_grand_piano: 'Electric Piano',
      drawbar_organ: 'Organ',
      acoustic_guitar_steel: 'Acoustic Guitar',
      string_ensemble_1: 'String Ensemble',
      lead_1_square: 'Synth Lead',
      synth_drum: 'Synth Drum',
      electric_piano_1: 'Vintage Electric Piano',
      harpsichord: 'Harpsichord',
      church_organ: 'Church Organ',
      acoustic_guitar_nylon: 'Classical Guitar',
      orchestral_harp: 'Harp',
      koto: 'Koto',
      cello: 'Cello',
      flute: 'Flute',
      music_box: 'Music Box',
      marimba: 'Marimba',
      gm_suffix: '(Fast)',
      custom_suffix: '(HQ)',
      salamander_hint: 'Requires ~3MB download. Best quality.',
      standard_hint: 'Faster load time. Lower quality.'
    },
    instrumentGroups: { keyboards: 'Keyboards', plucked: 'Plucked', orchestral: 'Strings and winds', other: 'Mallets and synths' },
    themes: {
      night: 'Night',
      day: 'Day',
      studio: 'Studio',
      dark: 'Dark (classic)',
      light: 'Light (classic)',
      cyber: 'Cyber',
      fauvism: 'Fauvism',
      minimalist: 'Minimalist',
      pastel: 'Pastel'
    },
    metronome: {
      beep: 'Beep',
      click: 'Click',
      woodblock: 'Wood'
    },
    controls: {
      bpm: 'BPM',
      base: 'Base',
      vel: 'Vel',
      sus: 'Sus',
      oct: 'Oct',
      off: 'Off',
      short: 'Short',
      long: 'Long'
    },
    landscape: {
      title: 'Please Rotate Your Device',
      message: 'KeyPiano requires a landscape view for the best playing experience.'
    },
    errors: {
      midiParseFailed: 'Failed to parse MIDI file.',
      nbsParseFailed: 'Could not read this NBS file. It may be damaged or from a newer version of Note Block Studio.',
      nbsNoNotes: 'This NBS file has only drums or silent notes, so there is nothing to play here.',
      audioUnreadable: 'Your browser cannot read this audio file. Try MP3 or WAV.',
      audioTooLong: 'This audio file is too long. The limit is {minutes} minutes.',
      audioNoNotes: 'No clear notes were found in this audio file.',
      transcriptionFailed: 'The audio could not be turned into notes. Check your connection and try again.',
      midiExportFailed: 'MIDI export needs more channels for overlapping unisons. Reduce overlapping notes or free a MIDI channel and try again.',
      audioInitFailed: 'Could not load the sounds. Try again, or pick another sample server in Settings.',
      importDuringRecording: 'Stop recording before importing a file.',
      lessonDuringRecording: 'Stop recording before starting a lesson.',
      samplesFailed: '{count} samples failed to load. Using pitch-shift fallback.'
    }
  },
  zh: {
    title: '键盘钢琴',
    arrange: {
      title: '编曲', auto: '自动录入', ready: '开始弹奏即可录入 · 接在已有音符末尾',
      recording: '正在录入 · 停止后可编辑', editing: '编辑模式',
      hint: '点空白处添加 · 右键单击音符删除 · 右键拖拽框选 · Shift+点击增减选择 · 拖动移动 · 拖右边缘改长度 · 拖时间尺定位 · 空格播放/暂停 · Ctrl+Z 撤销',
      empty: '弹奏键盘，或点击网格，添加第一个音符。',
      snap: '吸附', free: '自由', undo: '撤销', redo: '重做', delete: '删除所选音符',
      stop: '停止录入', zoom: '时间缩放', grid: '钢琴卷帘',
      note: '{note} · {start} 秒 · 时长 {duration} 秒', resize: '调整所选音符长度', selected: '已选择 {count} 个音符',
      recordMode: '自动录入模式', continuous: '连续录入', pressed: '按键录入',
      continuousHint: '按下第一个键后持续录入，保留音符之间的停顿。',
      pressedHint: '有键按住时计时，全部松开后暂停；下次弹奏继续，保留长按时长。',
      paused: '计时已暂停 · 弹奏继续，停止后可编辑', readyPressed: '开始弹奏即可录入 · 全部松开后暂停计时',
      position: '播放位置（秒）', seekHint: '点击或拖动定位 · 方向键微调 · Home/End 跳到首尾',
      pitchZoom: '音高缩放', fit: '适应音域', fitHint: '调整纵向缩放，让当前编曲的高低音全部显示在视野中。',
    },
    loading: '加载音色中...',
    aboutTitle: '关于 KeyPiano',
    aboutDesc: 'KeyPiano 是一个受 FreePiano 启发的基于浏览器的多复音合成器。',
    sustain: '延音 (Sustain)',
    transpose: '移调 / 八度',
    playPause: '播放 / 暂停',
    record: '录音',
    mobileHint: '移动端用户：请使用横屏模式以获得最佳体验。',
    relatedProjects: '相关项目',
    sourceCode: 'KeyPiano (Web) - 源代码',
    desktopRemake: 'FreePyano (Python) - 桌面版重制',
    originalSite: 'FreePiano 原版网站',
    buyCoffee: '请我喝杯咖啡',
    importMidi: '导入 MIDI、NBS 或音频文件',
    nbsDrumsSkipped: '已导入，略过了 {count} 个打击乐音符：KeyPiano 一次只用一种有音高的乐器。',
    transcription: {
      loading: '正在打开 {name}', working: '正在把 {name} 记成音符', progress: '转写进度', cancel: '停止转写',
      done: '找到 {count} 个音符。难免有错，钢琴独奏最准：可以在编曲视图里修改，再导出 MIDI。',
      savedForLater: '音频已转成音符，放在「最近录音」里。',
    },
    exportMidi: '导出录音为 MIDI',
    settings: '设置',
    theme: '主题',
    language: '语言',
    view: '视图',
    learn: {
      today: '今天', goal: '每日目标', minutes: '{count} 分钟',
      goalReached: '今天的目标完成了。', streak: '已连续 {count} 天', noStreak: '今天弹满一分钟，就开始计连续天数。',
      historySummary: '最近 {weeks} 周练了 {days} 天，共 {minutes} 分钟',
      dayDetail: '{date}：{minutes} 分钟',
      startFirst: '从第一课开始', continueWith: '继续：{title}',
      course: '课程', start: '练习', listen: '试听',
      hands: { right: '右手', left: '左手', both: '双手' },
      starCount: '{count} / 3 颗星',
      starGoals: ['弹对一半以上', '准确率 90%', '关闭等待，跟上原速'],
      ownMusic: '导入 MIDI、NBS 或音频文件，练自己想弹的曲子', back: '返回演奏',
    },
    practice: {
      progress: '已弹音符', accuracy: '准确率', combo: '连续弹对', bestCombo: '最长连击',
      mistakes: '弹错', missed: '漏弹', restart: '从头开始', exit: '退出练习', empty: '先选一课，或导入一个 MIDI、NBS 或音频文件。',
      finished: '弹完了', newBest: '新纪录', nextStar: '下一颗星：{goal}', allStars: '三颗星全部拿到，这首已经是你的了。',
      again: '再弹一遍', next: '下一课', withoutWaiting: '关掉等待，再来一遍', withWaiting: '打开等待，慢慢来一遍', allLessons: '全部课程',
    },
    views: { learn: '课程', keyboard: '键盘', waterfall: '瀑布', stave: '五线谱', arrange: '编曲' },
    togglePiano: '切换钢琴',
    practiceMode: '跟练',
    practiceHint: '跟练模式：亮起要按的键，由你来弹出声音',
    speed: '倍速',
    close: '关闭',
    openToolbar: '展开控制栏',
    closeToolbar: '收起控制栏',
    masterVolume: '主输出音量',
    instrument: '乐器',
    metronomeToggle: '开关节拍器',
    metronomeSound: '节拍器音色',
    stopReset: '停止并复位',
    zenMode: '禅模式',
    exitZenMode: '退出禅模式',
    pianoKeyboard: '88 键钢琴键盘',
    keymap: '键位映射',
    dismiss: '关闭提示',
    playNote: '弹奏 {note}',
    keyDescriptions: {
      Escape: '循环切换延音级别',
      F1: '降低八度',
      F2: '升高八度',
      F3: '降低半音（移调）',
      F4: '升高半音（移调）',
      F5: '降低键盘力度',
      F6: '提高键盘力度',
      F7: '开关节拍器',
      F8: '在五线谱与键盘视图间切换',
      F9: '播放或暂停录音',
      F10: '开始或停止录音',
      F11: '停止播放并复位',
      F12: '重置移调与八度',
      Coffee: '打开赞助链接',
      ShiftLeft: '按住时把左手音符升高半音',
      ShiftRight: '参与演奏映射的按键',
      ControlLeft: '按住时把左手音符降低半音',
      Space: '编曲视图播放或暂停；聚焦虚拟琴键时弹奏该音'
    },
    shortcuts: {
      title: '快捷键',
      hint: '录音或播放期间，八度与移调快捷键会被锁定，以保证整段演奏使用一致的映射。'
    },
    errorScreen: {
      title: '出错了',
      message: 'KeyPiano 遇到了意外错误。音频引擎可能仍在运行。',
      tryAgain: '重试'
    },
    midi: {
      title: 'MIDI 键盘',
      enable: '启用 MIDI',
      retry: '重试 MIDI 授权',
      requesting: '正在请求权限…',
      connected: 'MIDI 已启用',
      denied: 'MIDI 权限已被拒绝',
      unsupported: '此浏览器不支持 Web MIDI',
      inputs: '个输入设备已连接',
    },
    sampleSource: {
      title: '音源下载线路',
      hint: '如果没有声音或加载很慢，可以换一条线路。中国大陆用户可以优先试试 jsDelivr 线路。',
      options: {
        github: 'GitHub（默认）',
        jsdelivr_fastly: 'jsDelivr 镜像 · Fastly',
        jsdelivr_gcore: 'jsDelivr 镜像 · Gcore',
      },
    },
    takes: {
      title: '最近的录音',
      empty: '录音和导入的文件会自动保存在这里。',
      recordingName: '录音 {date}',
      notes: '{count} 个音',
      notesOne: '{count} 个音',
      current: '当前',
      delete: '删除',
      confirmDelete: '删除这段录音？删除后无法恢复。',
      unavailable: '当前浏览器没有保存录音（例如无痕模式），关闭页面后录音会丢失。',
      confirmDiscard: '当前录音没能保存到浏览器中。仍然要替换它吗？',
    },
    numpadHints: {
      label: '我的键盘有小键盘',
      hint: '默认开启：不需变调的音优先用小键盘和导航键，主键盘负责 #L/bL 变调。没有小键盘可关闭，但部分和弦需分次弹奏。',
    },
    fingering: {
      planning: '正在规划指法…',
      failed: '指法规划失败，请重新载入曲目重试。',
      legend: '建议指法 · 左/右表示手别 · 1 拇指、2 食指、3 中指、4 无名指、5 小指 · • 表示继续按住，提示消失后松键',
      leftShort: '左', rightShort: '右', left: '左手', right: '右手',
      finger: '{hand}第 {finger} 指',
      numpadKey: '小键盘 {key}',
      hold: '继续按住，提示消失后松键',
      adaptations: '{roll} 组和弦需分次弹奏 · {release} 处需提前松键 · {unreachable} 个音超出键位范围',
      release: '先松开 {keys}，再弹奏高亮音符。',
      roll: '先弹奏亮起的键，再跟随下一步提示。',
      useWaitMode: '开启等待模式，可逐步学习分次弹奏的和弦。',
    },
    practiceRange: {
      message: '有 {count} 个音超出键位范围，换到八度 {octave} 后剩 {after} 个。',
      apply: '切换八度',
    },
    waitMode: {
      label: '等我弹',
      toggle: '弹对一个音才往下走；提前弹对，乐曲也会立刻跟上',
      waiting: '请弹奏高亮的音 · 还剩 {count} 个',
      skip: '跳过',
    },
    instruments: {
      salamander: '雅马哈 C5 三角钢琴 (专业)',
      hq_piano: '标准钢琴 (轻量)',
      electric_grand_piano: '电钢琴',
      drawbar_organ: '风琴',
      acoustic_guitar_steel: '木吉他',
      string_ensemble_1: '弦乐合奏',
      lead_1_square: '合成器主音',
      synth_drum: '合成器鼓',
      electric_piano_1: '复古电钢琴',
      harpsichord: '羽管键琴',
      church_organ: '管风琴',
      acoustic_guitar_nylon: '古典吉他',
      orchestral_harp: '竖琴',
      koto: '日本筝',
      cello: '大提琴',
      flute: '长笛',
      music_box: '八音盒',
      marimba: '马林巴',
      gm_suffix: '(快速)',
      custom_suffix: '(高音质)',
      salamander_hint: '需要下载约 3MB 数据。最佳音质。',
      standard_hint: '加载速度快。音质较低。'
    },
    instrumentGroups: { keyboards: '键盘', plucked: '弹拨', orchestral: '弦乐与管乐', other: '敲击与合成器' },
    themes: {
      night: '夜',
      day: '昼',
      studio: '琴房',
      dark: '暗色（经典）',
      light: '亮色（经典）',
      cyber: '赛博朋克',
      fauvism: '野兽派',
      minimalist: '极简',
      pastel: '马卡龙'
    },
    metronome: {
      beep: '哔声',
      click: '点击声',
      woodblock: '木鱼'
    },
    controls: {
      bpm: 'BPM',
      base: '基调',
      vel: '力度',
      sus: '延音',
      oct: '八度',
      off: '关闭',
      short: '短',
      long: '长'
    },
    landscape: {
      title: '请旋转您的设备',
      message: 'KeyPiano 需要横屏模式以获得最佳演奏体验。'
    },
    errors: {
      midiParseFailed: '无法解析 MIDI 文件。',
      nbsParseFailed: '无法读取这个 NBS 文件，可能已损坏，或来自更新版本的 Note Block Studio。',
      nbsNoNotes: '这个 NBS 文件只有打击乐或静音音符，没有可以弹奏的内容。',
      audioUnreadable: '浏览器无法读取这个音频文件，请换成 MP3 或 WAV 试试。',
      audioTooLong: '这个音频太长了，最长 {minutes} 分钟。',
      audioNoNotes: '没有在这个音频里听出清楚的音符。',
      transcriptionFailed: '没能把音频转成音符，请检查网络后重试。',
      midiExportFailed: '同音重叠需要额外 MIDI 通道。请减少重叠音符或腾出通道后再导出。',
      audioInitFailed: '音色加载失败。请重试，或在设置中切换音源下载线路。',
      importDuringRecording: '请先停止录音，再导入文件。',
      lessonDuringRecording: '请先停止录音，再开始课程。',
      samplesFailed: '{count} 个采样加载失败，已改用变调回退。'
    }
  }
};
