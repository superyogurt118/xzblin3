'use strict';

const screenEl = document.getElementById('screen');
const wallpaperEl = document.getElementById('wallpaper');
const statusTimeEl = document.getElementById('statusTime');
const widgetWeekdayEl = document.getElementById('widgetWeekday');
const widgetDateEl = document.getElementById('widgetDate');
const homeScreenEl = document.getElementById('homeScreen');
const appGridEl = document.getElementById('appGrid');
const windowsLayerEl = document.getElementById('windowsLayer');
const dockEl = document.getElementById('dock');
const homeIndicatorEl = document.getElementById('homeIndicator');
const controlCenterEl = document.getElementById('controlCenter');
const controlCenterButtonEl = document.getElementById('controlCenterButton');

const ICONS = {
  notes: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h9l3 3v15H6z"/><path d="M15 3v4h4M9 11h6M9 15h6"/></svg>`,
  calculator: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/></svg>`,
  weather: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M9 2v2M9 12v2M3 8h2M13 8h2M4.8 3.8l1.4 1.4M11.8 10.8l1.4 1.4M4.8 12.2l1.4-1.4M11.8 5.2l1.4-1.4"/><path d="M8 20h9a3 3 0 0 0 0-6 5 5 0 0 0-9.6 1.5A2.5 2.5 0 0 0 8 20z"/></svg>`,
  music: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l10-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/></svg>`,
  photos: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a5 5 0 0 1 5 5c0 2.8-2.2 5-5 5S7 9.8 7 7a5 5 0 0 1 5-5zM22 12a5 5 0 0 1-5 5c-2.8 0-5-2.2-5-5s2.2-5 5-5 5 2.2 5 5zM12 22a5 5 0 0 1-5-5c0-2.8 2.2-5 5-5s5 2.2 5 5a5 5 0 0 1-5 5zM2 12a5 5 0 0 1 5-5c2.8 0 5 2.2 5 5s-2.2 5-5 5a5 5 0 0 1-5-5z" opacity=".92"/></svg>`,
  settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1z"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  stopwatch: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6M12 2v3M18 5l2-2"/></svg>`
};

const APPS = [
  { id: 'notes', name: 'Заметки', icon: 'notes', iconClass: 'icon-notes', width: 680, height: 440, mount: mountNotes },
  { id: 'calculator', name: 'Калькулятор', icon: 'calculator', iconClass: 'icon-calculator', width: 360, height: 500, mount: mountCalculator },
  { id: 'weather', name: 'Погода', icon: 'weather', iconClass: 'icon-weather', width: 480, height: 430, mount: mountWeather },
  { id: 'music', name: 'Музыка', icon: 'music', iconClass: 'icon-music', width: 640, height: 430, mount: mountMusic },
  { id: 'photos', name: 'Фото', icon: 'photos', iconClass: 'icon-photos', width: 560, height: 460, mount: mountPhotos },
  { id: 'settings', name: 'Настройки', icon: 'settings', iconClass: 'icon-settings', width: 520, height: 480, mount: mountSettings },
  { id: 'clock', name: 'Часы', icon: 'clock', iconClass: 'icon-clock', width: 520, height: 420, mount: mountClock },
  { id: 'stopwatch', name: 'Секундомер', icon: 'stopwatch', iconClass: 'icon-stopwatch', width: 520, height: 460, mount: mountStopwatch }
];

const DOCK_IDS = ['notes', 'calculator', 'music', 'photos', 'settings'];
const openWindows = new Map();
const DEFAULT_SETTINGS = {
  dark: false,
  reduceMotion: false,
  wallpaper: 'aurora',
  fullscreenApps: true,
  wifi: true,
  bluetooth: true,
  airplane: false,
  sound: true,
  nightShift: false,
  brightness: 100,
  volume: 70
};
let activeWindowId = null;
let zCounter = 20;
let settings = loadSettings();

const HTML_ESCAPES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => HTML_ESCAPES[character]);
}

function appIconMarkup(app) {
  return `<span class="app-icon ${app.iconClass}">${ICONS[app.icon]}</span>`;
}

function launchButton(app, inDock = false) {
  return `<button class="app-launch" data-app-id="${app.id}" aria-label="Открыть ${app.name}">
    ${appIconMarkup(app)}
    <span class="app-name">${app.name}</span>
    ${inDock ? '<span class="dock-indicator"></span>' : ''}
  </button>`;
}

function renderLaunchers() {
  appGridEl.innerHTML = APPS.map(app => launchButton(app)).join('');
  dockEl.innerHTML = DOCK_IDS
    .map(id => APPS.find(app => app.id === id))
    .filter(Boolean)
    .map(app => launchButton(app, true))
    .join('');
}

function updateClocks() {
  const now = new Date();
  const time = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  statusTimeEl.textContent = time;
  widgetWeekdayEl.textContent = now.toLocaleDateString('ru-RU', { weekday: 'long' });
  widgetDateEl.textContent = now.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
  document.querySelectorAll('[data-clock-time]').forEach(element => {
    element.textContent = time;
  });
  document.querySelectorAll('[data-clock-date]').forEach(element => {
    element.textContent = now.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' });
  });
  document.querySelectorAll('[data-world-time]').forEach(element => {
    element.textContent = now.toLocaleTimeString('en-GB', {
      timeZone: element.dataset.worldTime,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  });
}

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem('ipados-settings') || '{}');
    return { ...DEFAULT_SETTINGS, ...(saved && typeof saved === 'object' ? saved : {}) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

function applySettings() {
  screenEl.classList.toggle('dark', Boolean(settings.dark));
  screenEl.classList.toggle('reduce-motion', Boolean(settings.reduceMotion));
  screenEl.classList.toggle('night-shift', Boolean(settings.nightShift));
  screenEl.classList.toggle('wireless-off', Boolean(settings.airplane || !settings.wifi));
  screenEl.classList.toggle('bluetooth-off', Boolean(settings.airplane || !settings.bluetooth));
  screenEl.style.setProperty('--dim', String(((100 - Number(settings.brightness)) / 100) * 0.65));
  wallpaperEl.className = `wallpaper wallpaper-${settings.wallpaper}`;
  openWindows.forEach(win => {
    if (!settings.fullscreenApps && win.fullscreen) {
      win.fullscreen = false;
      win.maximized = false;
      win.el.classList.remove('fullscreen', 'maximized');
      win.el.style.zIndex = '';
    }
  });
  try {
    localStorage.setItem('ipados-settings', JSON.stringify(settings));
  } catch {
  }
  updateWindowState();
}

function toggleSystemSetting(key) {
  if (key === 'airplane') {
    settings.airplane = !settings.airplane;
    settings.wifi = !settings.airplane;
    settings.bluetooth = !settings.airplane;
  } else {
    settings[key] = !settings[key];
    if ((key === 'wifi' || key === 'bluetooth') && settings[key]) {
      settings.airplane = false;
    }
  }
  applySettings();
}

function showToast(message) {
  screenEl.querySelector('.toast')?.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.textContent = message;
  screenEl.appendChild(toast);
  setTimeout(() => toast.remove(), 1800);
}

function loadNotes() {
  try {
    const saved = JSON.parse(localStorage.getItem('ipados-notes') || 'null');
    if (Array.isArray(saved) && saved.length > 0) {
      return saved;
    }
  } catch {
  }
  return [
    {
      id: 1,
      title: 'Добро пожаловать',
      text: 'Это рабочая заметка iPadOS-симулятора. Измените текст или создайте новую заметку.'
    }
  ];
}

function mountNotes(content) {
  let notes = loadNotes();
  let selectedId = notes[0].id;
  content.innerHTML = `
    <div class="notes-app">
      <aside class="notes-sidebar">
        <button class="new-note" type="button">+ Новая заметка</button>
        <div class="note-list"></div>
      </aside>
      <section class="note-editor">
        <input class="note-title-input" aria-label="Заголовок заметки" placeholder="Заголовок">
        <textarea class="note-text-input" aria-label="Текст заметки" placeholder="Начните писать..."></textarea>
        <span class="note-status">Сохранено локально</span>
      </section>
    </div>`;
  const listEl = content.querySelector('.note-list');
  const titleInput = content.querySelector('.note-title-input');
  const textInput = content.querySelector('.note-text-input');

  function selectedNote() {
    return notes.find(note => note.id === selectedId) || notes[0];
  }

  function saveNotes() {
    try {
      localStorage.setItem('ipados-notes', JSON.stringify(notes));
    } catch {
    }
  }

  function renderList() {
    listEl.innerHTML = notes.map(note => `
      <button class="note-list-item ${note.id === selectedId ? 'active' : ''}" data-note-id="${note.id}" type="button">
        <span class="note-list-title">${escapeHtml(note.title || 'Без названия')}</span>
        <span class="note-list-preview">${escapeHtml(note.text.slice(0, 60) || 'Нет текста')}</span>
      </button>`).join('');
  }

  function renderEditor() {
    const note = selectedNote();
    selectedId = note.id;
    titleInput.value = note.title;
    textInput.value = note.text;
  }

  content.querySelector('.new-note').addEventListener('click', () => {
    const note = { id: Date.now(), title: 'Новая заметка', text: '' };
    notes.unshift(note);
    selectedId = note.id;
    saveNotes();
    renderList();
    renderEditor();
    titleInput.focus();
  });

  listEl.addEventListener('click', event => {
    const item = event.target.closest('[data-note-id]');
    if (!item) {
      return;
    }
    selectedId = Number(item.dataset.noteId);
    renderList();
    renderEditor();
  });

  titleInput.addEventListener('input', () => {
    const note = selectedNote();
    note.title = titleInput.value;
    saveNotes();
    renderList();
  });

  textInput.addEventListener('input', () => {
    const note = selectedNote();
    note.text = textInput.value;
    saveNotes();
    renderList();
  });

  renderList();
  renderEditor();
}

function mountCalculator(content) {
  let current = '0';
  let previous = null;
  let operator = null;
  let waitingForOperand = false;
  content.innerHTML = `
    <div class="calculator-app">
      <output class="calc-display" aria-live="polite">0</output>
      <div class="calc-keys">
        <button class="calc-key function" data-action="clear" type="button">C</button>
        <button class="calc-key function" data-action="sign" type="button">±</button>
        <button class="calc-key function" data-action="percent" type="button">%</button>
        <button class="calc-key operator" data-action="operator" data-value="divide" type="button">÷</button>
        <button class="calc-key" data-digit="7" type="button">7</button>
        <button class="calc-key" data-digit="8" type="button">8</button>
        <button class="calc-key" data-digit="9" type="button">9</button>
        <button class="calc-key operator" data-action="operator" data-value="multiply" type="button">×</button>
        <button class="calc-key" data-digit="4" type="button">4</button>
        <button class="calc-key" data-digit="5" type="button">5</button>
        <button class="calc-key" data-digit="6" type="button">6</button>
        <button class="calc-key operator" data-action="operator" data-value="subtract" type="button">−</button>
        <button class="calc-key" data-digit="1" type="button">1</button>
        <button class="calc-key" data-digit="2" type="button">2</button>
        <button class="calc-key" data-digit="3" type="button">3</button>
        <button class="calc-key operator" data-action="operator" data-value="add" type="button">+</button>
        <button class="calc-key wide" data-digit="0" type="button">0</button>
        <button class="calc-key" data-action="decimal" type="button">.</button>
        <button class="calc-key operator" data-action="equals" type="button">=</button>
      </div>
    </div>`;
  const displayEl = content.querySelector('.calc-display');

  function updateDisplay() {
    displayEl.textContent = current;
  }

  function clearAll() {
    current = '0';
    previous = null;
    operator = null;
    waitingForOperand = false;
    updateDisplay();
  }

  function inputDigit(digit) {
    if (waitingForOperand || current === 'Ошибка') {
      current = digit;
      waitingForOperand = false;
    } else if (current === '0') {
      current = digit;
    } else if (current.replace(/[-.]/g, '').length < 12) {
      current += digit;
    }
    updateDisplay();
  }

  function inputDecimal() {
    if (waitingForOperand || current === 'Ошибка') {
      current = '0.';
      waitingForOperand = false;
    } else if (!current.includes('.')) {
      current += '.';
    }
    updateDisplay();
  }

  function calculate(a, b, operation) {
    let result = b;
    if (operation === 'add') {
      result = a + b;
    } else if (operation === 'subtract') {
      result = a - b;
    } else if (operation === 'multiply') {
      result = a * b;
    } else if (operation === 'divide') {
      result = b === 0 ? NaN : a / b;
    }
    if (!Number.isFinite(result)) {
      return 'Ошибка';
    }
    return String(Math.round((result + Number.EPSILON) * 1e10) / 1e10);
  }

  function chooseOperator(nextOperator) {
    const inputValue = Number(current);
    if (!Number.isFinite(inputValue)) {
      clearAll();
      return;
    }
    if (operator && waitingForOperand) {
      operator = nextOperator;
      return;
    }
    if (previous === null) {
      previous = inputValue;
    } else if (operator) {
      const result = calculate(previous, inputValue, operator);
      if (result === 'Ошибка') {
        current = result;
        previous = null;
        operator = null;
        waitingForOperand = true;
        updateDisplay();
        return;
      }
      current = result;
      previous = Number(result);
    }
    operator = nextOperator;
    waitingForOperand = true;
  }

  function equals() {
    if (operator === null || previous === null || waitingForOperand) {
      return;
    }
    const result = calculate(previous, Number(current), operator);
    current = result;
    previous = null;
    operator = null;
    waitingForOperand = true;
    updateDisplay();
  }

  content.querySelector('.calc-keys').addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) {
      return;
    }
    if (button.dataset.digit !== undefined) {
      inputDigit(button.dataset.digit);
      return;
    }
    const action = button.dataset.action;
    if (action === 'clear') {
      clearAll();
    } else if (action === 'decimal') {
      inputDecimal();
    } else if (action === 'operator') {
      chooseOperator(button.dataset.value);
    } else if (action === 'equals') {
      equals();
    } else if (action === 'sign') {
      if (current !== '0' && current !== 'Ошибка') {
        current = current.startsWith('-') ? current.slice(1) : `-${current}`;
        updateDisplay();
      }
    } else if (action === 'percent') {
      const value = Number(current) / 100;
      current = Number.isFinite(value) ? String(value) : 'Ошибка';
      updateDisplay();
    }
  });
}

const WEATHER_DATA = [
  { city: 'Москва', country: 'Россия', temp: 21, condition: 'Ясно', forecast: [['Пн', '24°'], ['Вт', '23°'], ['Ср', '19°'], ['Чт', '20°'], ['Пт', '22°']] },
  { city: 'Лондон', country: 'Великобритания', temp: 14, condition: 'Переменная облачность', forecast: [['Пн', '15°'], ['Вт', '13°'], ['Ср', '12°'], ['Чт', '14°'], ['Пт', '16°']] },
  { city: 'Нью-Йорк', country: 'США', temp: 26, condition: 'Солнечно', forecast: [['Пн', '27°'], ['Вт', '28°'], ['Ср', '26°'], ['Чт', '25°'], ['Пт', '27°']] }
];

function mountWeather(content) {
  let weatherIndex = 0;

  function render() {
    const weather = WEATHER_DATA[weatherIndex];
    content.innerHTML = `
      <div class="weather-app">
        <div class="weather-top">
          <button class="weather-city-button" type="button" title="Сменить город">
            ${weather.city}
            <span>${weather.country} · нажмите, чтобы сменить</span>
          </button>
          <span class="weather-main-icon">${ICONS.weather}</span>
        </div>
        <p class="weather-temp">${weather.temp}°</p>
        <p class="weather-condition">${weather.condition}</p>
        <div class="weather-forecast">
          ${weather.forecast.map(([day, temp]) => `<div class="forecast-day"><span>${day}</span><strong>${temp}</strong></div>`).join('')}
        </div>
      </div>`;
  }

  content.addEventListener('click', event => {
    if (event.target.closest('.weather-city-button')) {
      weatherIndex = (weatherIndex + 1) % WEATHER_DATA.length;
      render();
    }
  });

  render();
}

const TRACKS = [
  { title: 'Midnight City', artist: 'M83', duration: 243, art: 'music-art-0' },
  { title: 'Sunset Lover', artist: 'Petit Biscuit', duration: 238, art: 'music-art-1' },
  { title: 'Nightcall', artist: 'Kavinsky', duration: 258, art: 'music-art-2' }
];

function formatTime(seconds) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}

function mountMusic(content) {
  let trackIndex = 0;
  let playing = false;
  let elapsed = 0;
  content.innerHTML = `
    <div class="music-app">
      <aside class="track-list">
        <h3>Плейлист</h3>
        ${TRACKS.map((track, index) => `
          <button class="track-item" data-track-index="${index}" type="button">
            <strong>${track.title}</strong>
            <span>${track.artist}</span>
          </button>`).join('')}
      </aside>
      <section class="player">
        <div class="album-art music-art-0" data-album-art></div>
        <h2 class="player-title" data-track-title></h2>
        <p class="player-artist" data-track-artist></p>
        <div class="player-progress" data-progress role="slider" aria-label="Позиция трека" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="player-progress-fill" data-progress-fill></div>
        </div>
        <div class="player-time"><span data-elapsed>0:00</span><span data-duration></span></div>
        <div class="player-controls">
          <button data-music-action="prev" aria-label="Предыдущий трек" type="button">⏮</button>
          <button class="play-toggle" data-music-action="toggle" aria-label="Воспроизвести" type="button">▶</button>
          <button data-music-action="next" aria-label="Следующий трек" type="button">⏭</button>
        </div>
      </section>
    </div>`;

  function render() {
    const track = TRACKS[trackIndex];
    content.querySelector('.music-app').classList.toggle('playing', playing);
    content.querySelectorAll('[data-track-index]').forEach(item => {
      item.classList.toggle('active', Number(item.dataset.trackIndex) === trackIndex);
    });
    content.querySelector('[data-album-art]').className = `album-art ${track.art}`;
    content.querySelector('[data-track-title]').textContent = track.title;
    content.querySelector('[data-track-artist]').textContent = track.artist;
    content.querySelector('[data-duration]').textContent = formatTime(track.duration);
    content.querySelector('[data-elapsed]').textContent = formatTime(elapsed);
    const progress = Math.min(100, (elapsed / track.duration) * 100);
    content.querySelector('[data-progress-fill]').style.width = `${progress}%`;
    content.querySelector('[data-progress]').setAttribute('aria-valuenow', String(Math.round(progress)));
    const toggle = content.querySelector('[data-music-action="toggle"]');
    toggle.textContent = playing ? '❚❚' : '▶';
    toggle.setAttribute('aria-label', playing ? 'Пауза' : 'Воспроизвести');
  }

  function selectTrack(index) {
    trackIndex = (index + TRACKS.length) % TRACKS.length;
    elapsed = 0;
    playing = true;
    render();
  }

  content.addEventListener('click', event => {
    const trackItem = event.target.closest('[data-track-index]');
    if (trackItem) {
      selectTrack(Number(trackItem.dataset.trackIndex));
      return;
    }
    const actionButton = event.target.closest('[data-music-action]');
    if (!actionButton) {
      return;
    }
    const action = actionButton.dataset.musicAction;
    if (action === 'toggle') {
      playing = !playing;
    } else if (action === 'next') {
      selectTrack(trackIndex + 1);
      return;
    } else if (action === 'prev') {
      selectTrack(trackIndex - 1);
      return;
    }
    render();
  });

  content.querySelector('[data-progress]').addEventListener('click', event => {
    const progressEl = event.currentTarget;
    const rect = progressEl.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    elapsed = Math.floor(ratio * TRACKS[trackIndex].duration);
    render();
  });

  const timer = setInterval(() => {
    if (!content.isConnected) {
      clearInterval(timer);
      return;
    }
    if (!playing) {
      return;
    }
    elapsed += 1;
    if (elapsed >= TRACKS[trackIndex].duration) {
      selectTrack(trackIndex + 1);
    } else {
      render();
    }
  }, 1000);

  render();
}

function mountPhotos(content) {
  let selected = 0;

  function render() {
    content.innerHTML = `
      <div class="photos-app">
        <div class="photo-preview photo-${selected}"></div>
        <div class="photo-grid">
          ${Array.from({ length: 8 }, (_, index) => `<button class="photo-thumb photo-${index} ${index === selected ? 'active' : ''}" data-photo-index="${index}" aria-label="Открыть фото ${index + 1}" type="button"></button>`).join('')}
        </div>
      </div>`;
  }

  content.addEventListener('click', event => {
    const thumb = event.target.closest('[data-photo-index]');
    if (thumb) {
      selected = Number(thumb.dataset.photoIndex);
      render();
    }
  });

  render();
}

function mountSettings(content) {
  const toggleRow = (key, label) => `
    <div class="setting-row">
      <span>${label}</span>
      <button class="switch ${settings[key] ? 'on' : ''}" data-setting="${key}" role="switch" aria-checked="${Boolean(settings[key])}" aria-label="${label}" type="button"></button>
    </div>`;

  function render() {
    content.innerHTML = `
      <div class="settings-app">
        <section class="settings-group">
          <h3>Система</h3>
          ${toggleRow('fullscreenApps', 'Приложения на весь экран')}
          ${toggleRow('wifi', 'Wi‑Fi')}
          ${toggleRow('bluetooth', 'Bluetooth')}
          ${toggleRow('airplane', 'Режим полёта')}
          ${toggleRow('sound', 'Звук')}
          ${toggleRow('nightShift', 'Ночной режим')}
        </section>
        <section class="settings-group">
          <h3>Оформление</h3>
          ${toggleRow('dark', 'Тёмная тема')}
          ${toggleRow('reduceMotion', 'Уменьшить движение')}
        </section>
        <section class="settings-group">
          <h3>Обои</h3>
          <div class="wallpaper-options">
            ${['aurora', 'sunset', 'mono'].map(wallpaper => `<button class="wallpaper-option wallpaper-${wallpaper} ${settings.wallpaper === wallpaper ? 'active' : ''}" data-wallpaper="${wallpaper}" aria-label="Обои ${wallpaper}" type="button"></button>`).join('')}
          </div>
        </section>
        <section class="settings-group">
          <h3>Звук и отображение</h3>
          <div class="setting-row setting-range-row">
            <span>Яркость</span>
            <input type="range" min="20" max="100" value="${settings.brightness}" data-settings-range="brightness" aria-label="Яркость">
            <output data-setting-value="brightness">${settings.brightness}%</output>
          </div>
          <div class="setting-row setting-range-row">
            <span>Громкость</span>
            <input type="range" min="0" max="100" value="${settings.volume}" data-settings-range="volume" aria-label="Громкость" ${settings.sound ? '' : 'disabled'}>
            <output data-setting-value="volume">${settings.volume}%</output>
          </div>
        </section>
        <section class="settings-group">
          <h3>Хранилище</h3>
          <div class="setting-row"><span>Локальные данные</span><span class="setting-value">Заметки и настройки</span></div>
          <button class="settings-action danger" data-settings-action="reset" type="button">Сбросить все настройки</button>
        </section>
        <section class="settings-group">
          <h3>Об этом iPad</h3>
          <div class="setting-row"><span>Модель</span><span class="setting-value">iPad Pro 11”</span></div>
          <div class="setting-row"><span>Система</span><span class="setting-value">iPadOS 18 · глобальное обновление</span></div>
          <div class="setting-row"><span>Накопитель</span><span class="setting-value">256 ГБ</span></div>
        </section>
      </div>`;
  }

  content.addEventListener('click', event => {
    const toggle = event.target.closest('[data-setting]');
    if (toggle) {
      toggleSystemSetting(toggle.dataset.setting);
      render();
      return;
    }
    const wallpaperOption = event.target.closest('[data-wallpaper]');
    if (wallpaperOption) {
      settings.wallpaper = wallpaperOption.dataset.wallpaper;
      applySettings();
      render();
      return;
    }
    const action = event.target.closest('[data-settings-action]');
    if (action?.dataset.settingsAction === 'reset' && confirm('Сбросить все настройки симулятора?')) {
      settings = { ...DEFAULT_SETTINGS };
      applySettings();
      render();
      showToast('Настройки сброшены');
    }
  });

  content.addEventListener('input', event => {
    const range = event.target.closest('[data-settings-range]');
    if (!range) {
      return;
    }
    const key = range.dataset.settingsRange;
    settings[key] = Number(range.value);
    if (key === 'volume' && settings.volume > 0) {
      settings.sound = true;
    }
    applySettings();
    const output = content.querySelector(`[data-setting-value="${key}"]`);
    if (output) {
      output.textContent = `${settings[key]}%`;
    }
  });

  render();
}

function mountStopwatch(content) {
  let running = false;
  let startedAt = 0;
  let elapsed = 0;
  let laps = [];
  content.innerHTML = `
    <div class="stopwatch-app">
      <p class="stopwatch-label">Секундомер</p>
      <div class="stopwatch-display" data-stopwatch-display>00:00.00</div>
      <div class="stopwatch-controls">
        <button class="stopwatch-secondary" data-stopwatch-action="reset" type="button">Сброс</button>
        <button class="stopwatch-primary" data-stopwatch-action="toggle" type="button">Старт</button>
        <button class="stopwatch-secondary" data-stopwatch-action="lap" type="button">Круг</button>
      </div>
      <div class="stopwatch-laps" data-stopwatch-laps></div>
    </div>`;
  const displayEl = content.querySelector('[data-stopwatch-display]');
  const toggleEl = content.querySelector('[data-stopwatch-action="toggle"]');
  const lapEl = content.querySelector('[data-stopwatch-action="lap"]');
  const lapsEl = content.querySelector('[data-stopwatch-laps]');

  function currentElapsed() {
    return elapsed + (running ? Date.now() - startedAt : 0);
  }

  function formatStopwatch(milliseconds) {
    const hundredths = Math.floor(milliseconds / 10);
    const minutes = Math.floor(hundredths / 6000);
    const seconds = Math.floor((hundredths % 6000) / 100);
    const remainder = hundredths % 100;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(remainder).padStart(2, '0')}`;
  }

  function render() {
    displayEl.textContent = formatStopwatch(currentElapsed());
    toggleEl.textContent = running ? 'Пауза' : elapsed > 0 ? 'Продолжить' : 'Старт';
    lapEl.disabled = !running;
    lapsEl.innerHTML = laps.length > 0
      ? laps.map((lap, index) => `<div class="stopwatch-lap"><span>Круг ${laps.length - index}</span><strong>${formatStopwatch(lap)}</strong></div>`).join('')
      : '<p class="stopwatch-empty">Круги появятся здесь</p>';
  }

  content.addEventListener('click', event => {
    const button = event.target.closest('[data-stopwatch-action]');
    if (!button) {
      return;
    }
    const action = button.dataset.stopwatchAction;
    if (action === 'toggle') {
      if (running) {
        elapsed = currentElapsed();
        running = false;
      } else {
        startedAt = Date.now();
        running = true;
      }
      render();
    } else if (action === 'lap' && running) {
      laps.unshift(currentElapsed());
      render();
    } else if (action === 'reset') {
      running = false;
      startedAt = 0;
      elapsed = 0;
      laps = [];
      render();
    }
  });

  const timer = setInterval(() => {
    if (!content.isConnected) {
      clearInterval(timer);
      return;
    }
    if (running) {
      render();
    }
  }, 50);

  render();
}

function mountClock(content) {
  content.innerHTML = `
    <div class="clock-app">
      <div class="clock-digital" data-clock-time></div>
      <div class="clock-date" data-clock-date></div>
      <div class="world-clocks">
        <div class="world-clock"><span>Лондон</span><strong data-world-time="Europe/London"></strong></div>
        <div class="world-clock"><span>Нью-Йорк</span><strong data-world-time="America/New_York"></strong></div>
        <div class="world-clock"><span>Токио</span><strong data-world-time="Asia/Tokyo"></strong></div>
      </div>
    </div>`;
  updateClocks();
}

function renderControlCenter() {
  if (!controlCenterEl) {
    return;
  }
  const wireless = settings.wifi && !settings.airplane;
  const bluetooth = settings.bluetooth && !settings.airplane;
  const tiles = [
    { key: 'wifi', label: 'Wi‑Fi', icon: 'Wi', active: wireless },
    { key: 'bluetooth', label: 'Bluetooth', icon: 'BT', active: bluetooth },
    { key: 'airplane', label: 'Полёт', icon: '✈', active: settings.airplane },
    { key: 'dark', label: 'Тёмная тема', icon: '◐', active: settings.dark },
    { key: 'nightShift', label: 'Ночной режим', icon: '☾', active: settings.nightShift },
    { key: 'sound', label: 'Звук', icon: 'Vol', active: settings.sound }
  ];
  controlCenterEl.innerHTML = `
    <div class="control-center-header">
      <strong>Пункт управления</strong>
      <button class="control-close" data-control-action="close" aria-label="Закрыть пункт управления" type="button">×</button>
    </div>
    <div class="control-grid">
      ${tiles.map(tile => `<button class="control-tile ${tile.active ? 'active' : ''}" data-control-toggle="${tile.key}" aria-pressed="${tile.active}" type="button"><span class="control-tile-icon">${tile.icon}</span><span>${tile.label}</span><small>${tile.active ? 'Вкл' : 'Выкл'}</small></button>`).join('')}
    </div>
    <label class="control-slider">
      <span>Яркость <output>${settings.brightness}%</output></span>
      <input type="range" min="20" max="100" value="${settings.brightness}" data-control-range="brightness">
    </label>
    <label class="control-slider">
      <span>Громкость <output>${settings.volume}%</output></span>
      <input type="range" min="0" max="100" value="${settings.volume}" data-control-range="volume" ${settings.sound ? '' : 'disabled'}>
    </label>`;
}

function hideControlCenter() {
  controlCenterEl.hidden = true;
  controlCenterButtonEl.setAttribute('aria-expanded', 'false');
}

function getApp(id) {
  return APPS.find(app => app.id === id);
}

function applyWindowMode(win) {
  win.el.classList.toggle('fullscreen', win.fullscreen);
  win.el.classList.toggle('maximized', win.maximized);
}

function minimizeOtherWindows(id) {
  openWindows.forEach((win, windowId) => {
    if (windowId !== id) {
      win.el.classList.add('minimized');
    }
  });
}

function goHome() {
  openWindows.forEach(win => win.el.classList.add('minimized'));
  activeWindowId = null;
  updateWindowState();
}

function updateWindowState() {
  const visibleWindows = Array.from(openWindows.values()).filter(win => !win.el.classList.contains('minimized'));
  const hasVisibleWindow = visibleWindows.length > 0;
  const hasFullscreenWindow = visibleWindows.some(win => win.fullscreen);
  homeScreenEl.classList.toggle('dimmed', hasVisibleWindow);
  screenEl.classList.toggle('app-open', hasFullscreenWindow);
  dockEl.querySelectorAll('.app-launch').forEach(button => {
    button.classList.toggle('running', openWindows.has(button.dataset.appId));
  });
}

function focusWindow(id) {
  const win = openWindows.get(id);
  if (!win) {
    return;
  }
  activeWindowId = id;
  win.el.style.zIndex = win.fullscreen ? '100' : String(++zCounter);
}

function closeApp(id) {
  const win = openWindows.get(id);
  if (!win) {
    return;
  }
  win.el.remove();
  openWindows.delete(id);
  if (activeWindowId === id) {
    activeWindowId = null;
  }
  updateWindowState();
}

function minimizeApp(id) {
  const win = openWindows.get(id);
  if (!win) {
    return;
  }
  win.el.classList.add('minimized');
  if (activeWindowId === id) {
    activeWindowId = null;
  }
  updateWindowState();
}

function toggleMaximize(id) {
  const win = openWindows.get(id);
  if (!win) {
    return;
  }
  if (settings.fullscreenApps) {
    win.fullscreen = !win.fullscreen;
    win.maximized = win.fullscreen;
  } else {
    win.fullscreen = false;
    win.maximized = !win.maximized;
  }
  applyWindowMode(win);
  focusWindow(id);
  updateWindowState();
}

function startDrag(event, id) {
  if (event.button !== 0 || event.target.closest('button')) {
    return;
  }
  const win = openWindows.get(id);
  if (!win || win.fullscreen || win.maximized || win.el.classList.contains('minimized')) {
    return;
  }
  event.preventDefault();
  focusWindow(id);
  const layerRect = windowsLayerEl.getBoundingClientRect();
  const startX = event.clientX;
  const startY = event.clientY;
  const startLeft = Number.parseFloat(win.el.style.left) || 0;
  const startTop = Number.parseFloat(win.el.style.top) || 0;

  function onMove(moveEvent) {
    const maxLeft = Math.max(0, layerRect.width - win.el.offsetWidth);
    const maxTop = Math.max(0, layerRect.height - 46);
    const left = Math.max(-win.el.offsetWidth + 90, Math.min(maxLeft, startLeft + moveEvent.clientX - startX));
    const top = Math.max(0, Math.min(maxTop, startTop + moveEvent.clientY - startY));
    win.el.style.left = `${left}px`;
    win.el.style.top = `${top}px`;
  }

  function onUp() {
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
  }

  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
}

function openApp(id) {
  const app = getApp(id);
  if (!app) {
    return;
  }
  hideControlCenter();
  if (settings.fullscreenApps) {
    minimizeOtherWindows(id);
  }
  if (openWindows.has(id)) {
    const existing = openWindows.get(id);
    existing.el.classList.remove('minimized');
    if (settings.fullscreenApps) {
      existing.fullscreen = true;
      existing.maximized = true;
      applyWindowMode(existing);
    }
    focusWindow(id);
    updateWindowState();
    return;
  }

  const el = document.createElement('section');
  const fullscreen = settings.fullscreenApps;
  el.className = `app-window${fullscreen ? ' fullscreen maximized' : ''}`;
  el.dataset.appId = id;
  el.setAttribute('aria-label', app.name);
  el.innerHTML = `
    <header class="window-titlebar">
      <div class="window-leading">
        <div class="traffic-lights">
          <button class="traffic-light close" data-window-action="close" aria-label="Закрыть" type="button"></button>
          <button class="traffic-light minimize" data-window-action="minimize" aria-label="Свернуть" type="button"></button>
          <button class="traffic-light maximize" data-window-action="maximize" aria-label="Развернуть" type="button"></button>
        </div>
        <button class="mobile-back" data-window-action="home" aria-label="Назад на домашний экран" type="button">‹</button>
      </div>
      <span class="window-title">${app.name}</span>
      <span></span>
    </header>
    <div class="window-content"></div>`;

  const layerRect = windowsLayerEl.getBoundingClientRect();
  const width = Math.min(app.width, layerRect.width * 0.84);
  const height = Math.min(app.height, layerRect.height * 0.88);
  const offset = (openWindows.size % 6) * 26;
  const left = Math.max(12, Math.min(layerRect.width - width - 12, (layerRect.width - width) / 2 + offset - 40));
  const top = Math.max(12, Math.min(layerRect.height - height - 12, (layerRect.height - height) / 2 + offset - 40));
  el.style.width = `${width}px`;
  el.style.height = `${height}px`;
  el.style.left = `${left}px`;
  el.style.top = `${top}px`;
  windowsLayerEl.appendChild(el);

  const win = { el, app, maximized: fullscreen, fullscreen };
  openWindows.set(id, win);
  app.mount(el.querySelector('.window-content'));

  el.addEventListener('pointerdown', () => focusWindow(id));
  const titlebar = el.querySelector('.window-titlebar');
  titlebar.addEventListener('pointerdown', pointerEvent => startDrag(pointerEvent, id));
  titlebar.addEventListener('dblclick', pointerEvent => {
    if (!pointerEvent.target.closest('button')) {
      toggleMaximize(id);
    }
  });
  el.querySelectorAll('[data-window-action]').forEach(button => {
    button.addEventListener('click', clickEvent => {
      clickEvent.stopPropagation();
      const action = button.dataset.windowAction;
      if (action === 'close') {
        closeApp(id);
      } else if (action === 'minimize') {
        minimizeApp(id);
      } else if (action === 'maximize') {
        toggleMaximize(id);
      } else if (action === 'home') {
        goHome();
      }
    });
  });

  focusWindow(id);
  updateWindowState();
}

document.addEventListener('click', event => {
  const launcher = event.target.closest('.app-launch');
  if (launcher) {
    openApp(launcher.dataset.appId);
  }
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') {
    return;
  }
  if (!controlCenterEl.hidden) {
    hideControlCenter();
  } else if (activeWindowId) {
    minimizeApp(activeWindowId);
  }
});

homeIndicatorEl.addEventListener('click', goHome);

controlCenterButtonEl.addEventListener('click', event => {
  event.stopPropagation();
  const opening = controlCenterEl.hidden;
  controlCenterEl.hidden = !opening;
  controlCenterButtonEl.setAttribute('aria-expanded', String(opening));
  if (opening) {
    renderControlCenter();
  }
});

controlCenterEl.addEventListener('click', event => {
  if (event.target.closest('[data-control-action="close"]')) {
    hideControlCenter();
    return;
  }
  const toggle = event.target.closest('[data-control-toggle]');
  if (toggle) {
    toggleSystemSetting(toggle.dataset.controlToggle);
    renderControlCenter();
  }
});

controlCenterEl.addEventListener('input', event => {
  const range = event.target.closest('[data-control-range]');
  if (!range) {
    return;
  }
  const key = range.dataset.controlRange;
  settings[key] = Number(range.value);
  if (key === 'volume' && settings.volume > 0) {
    settings.sound = true;
  }
  applySettings();
  const output = range.closest('.control-slider').querySelector('output');
  if (output) {
    output.textContent = `${settings[key]}%`;
  }
});

document.addEventListener('click', event => {
  if (!controlCenterEl.hidden && !event.target.closest('#controlCenter') && !event.target.closest('#controlCenterButton')) {
    hideControlCenter();
  }
});

renderLaunchers();
applySettings();
renderControlCenter();
updateClocks();
setInterval(updateClocks, 1000);
