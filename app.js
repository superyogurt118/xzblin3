'use strict';

const screenEl = document.getElementById('screen');
const wallpaperEl = document.getElementById('wallpaper');
const statusTimeEl = document.getElementById('statusTime');
const widgetWeekdayEl = document.getElementById('widgetWeekday');
const widgetDateEl = document.getElementById('widgetDate');
const homeScreenEl = document.getElementById('homeScreen');
const appGridEl = document.getElementById('appGrid');
const customWidgetsEl = document.getElementById('customWidgets');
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
  stopwatch: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6M12 2v3M18 5l2-2"/></svg>`,
  store: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 13H5L6 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>`,
  browser: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg>`,
  builder: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><path d="M17.5 14v7M14 17.5h7"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M7 14h.01M12 14h.01M17 14h.01M7 17h.01M12 17h.01"/></svg>`,
  contacts: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>`,
  books: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h6a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4V4zM20 4h-4a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h4V4z"/></svg>`
};

const APPS = [
  { id: 'notes', name: 'Заметки', icon: 'notes', iconClass: 'icon-notes', width: 680, height: 440, mount: mountNotes },
  { id: 'calculator', name: 'Калькулятор', icon: 'calculator', iconClass: 'icon-calculator', width: 360, height: 500, mount: mountCalculator },
  { id: 'weather', name: 'Погода', icon: 'weather', iconClass: 'icon-weather', width: 480, height: 430, mount: mountWeather },
  { id: 'music', name: 'Музыка', icon: 'music', iconClass: 'icon-music', width: 640, height: 430, mount: mountMusic },
  { id: 'photos', name: 'Фото', icon: 'photos', iconClass: 'icon-photos', width: 560, height: 460, mount: mountPhotos },
  { id: 'settings', name: 'Настройки', icon: 'settings', iconClass: 'icon-settings', width: 520, height: 480, mount: mountSettings },
  { id: 'clock', name: 'Часы', icon: 'clock', iconClass: 'icon-clock', width: 520, height: 420, mount: mountClock },
  { id: 'stopwatch', name: 'Секундомер', icon: 'stopwatch', iconClass: 'icon-stopwatch', width: 520, height: 460, mount: mountStopwatch },
  { id: 'browser', name: 'Браузер', icon: 'browser', iconClass: 'icon-browser', mount: mountBrowser },
  { id: 'store', name: 'Магазин', icon: 'store', iconClass: 'icon-store', mount: mountStore },
  { id: 'builder', name: 'Конструктор', icon: 'builder', iconClass: 'icon-builder', mount: mountBuilder }
];

const DOCK_IDS = ['notes', 'calculator', 'music', 'photos', 'settings'];
const openApps = new Map();
const DEFAULT_SETTINGS = {
  dark: false,
  reduceMotion: false,
  wallpaper: 'aurora',
  wifi: true,
  bluetooth: true,
  airplane: false,
  sound: true,
  nightShift: false,
  brightness: 100,
  volume: 70
};
let activeAppId = null;
let clockHour12 = false;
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
  return `<span class="app-icon ${app.iconClass}">${ICONS[app.icon] || ICONS.builder}</span>`;
}

function launchButton(app, inDock = false) {
  const id = escapeHtml(app.id);
  const name = escapeHtml(app.name);
  return `<button class="app-launch" data-app-id="${id}" aria-label="Открыть ${name}">
    ${appIconMarkup(app)}
    <span class="app-name">${name}</span>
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
  renderCustomWidgets();
}

function updateClocks() {
  const now = new Date();
  const time = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', hour12: clockHour12 });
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
  try {
    localStorage.setItem('ipados-settings', JSON.stringify(settings));
  } catch {
  }
  updateAppState();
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
  let searchQuery = '';
  content.innerHTML = `
    <div class="notes-app">
      <aside class="notes-sidebar">
        <input class="notes-search" aria-label="Поиск заметок" placeholder="Поиск...">
        <button class="new-note" type="button">+ Новая заметка</button>
        <div class="note-list"></div>
      </aside>
      <section class="note-editor">
        <input class="note-title-input" aria-label="Заголовок заметки" placeholder="Заголовок">
        <textarea class="note-text-input" aria-label="Текст заметки" placeholder="Начните писать..."></textarea>
        <div class="note-editor-footer"><span class="note-status">Сохранено локально</span><button class="delete-note" type="button">Удалить</button></div>
      </section>
    </div>`;
  const listEl = content.querySelector('.note-list');
  const titleInput = content.querySelector('.note-title-input');
  const textInput = content.querySelector('.note-text-input');
  const searchInput = content.querySelector('.notes-search');
  searchInput.addEventListener('input', () => {
    searchQuery = searchInput.value;
    renderList();
  });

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
    const filtered = notes.filter(note => `${note.title} ${note.text}`.toLowerCase().includes(searchQuery.toLowerCase()));
    listEl.innerHTML = filtered.length > 0 ? filtered.map(note => `
      <button class="note-list-item ${note.id === selectedId ? 'active' : ''}" data-note-id="${note.id}" type="button">
        <span class="note-list-title">${escapeHtml(note.title || 'Без названия')}</span>
        <span class="note-list-preview">${escapeHtml(note.text.slice(0, 60) || 'Нет текста')}</span>
      </button>`).join('') : '<p class="notes-empty">Ничего не найдено</p>';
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
    searchQuery = '';
    searchInput.value = '';
    saveNotes();
    renderList();
    renderEditor();
    titleInput.focus();
  });

  content.querySelector('.delete-note').addEventListener('click', () => {
    if (notes.length === 1) {
      notes = [{ id: Date.now(), title: 'Новая заметка', text: '' }];
    } else {
      notes = notes.filter(note => note.id !== selectedId);
    }
    selectedId = notes[0].id;
    saveNotes();
    renderList();
    renderEditor();
    showToast('Заметка удалена');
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
  let history = [];
  content.innerHTML = `
    <div class="calculator-app">
      <output class="calc-display" aria-live="polite">0</output>
      <div class="calc-history-header"><span>История</span><button class="calc-history-clear" type="button">Очистить</button></div>
      <div class="calc-history" data-calc-history></div>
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
  const historyEl = content.querySelector('[data-calc-history]');

  function renderHistory() {
    historyEl.innerHTML = history.length > 0 ? history.map(item => `<div>${escapeHtml(item)}</div>`).join('') : '<span class="calc-history-empty">Пока пусто</span>';
  }

  content.querySelector('.calc-history-clear').addEventListener('click', () => {
    history = [];
    renderHistory();
  });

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
    const expression = `${previous} ${operator} ${current}`;
    const result = calculate(previous, Number(current), operator);
    history.unshift(`${expression} = ${result}`);
    history = history.slice(0, 20);
    renderHistory();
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

  function onKeyDown(event) {
    if (!content.isConnected) {
      document.removeEventListener('keydown', onKeyDown);
      return;
    }
    if (activeAppId !== 'calculator') {
      return;
    }
    if (/^\d$/.test(event.key)) {
      inputDigit(event.key);
    } else if (event.key === '.') {
      inputDecimal();
    } else if (['+', '-', '*', '/'].includes(event.key)) {
      chooseOperator({ '+': 'add', '-': 'subtract', '*': 'multiply', '/': 'divide' }[event.key]);
    } else if (event.key === 'Enter' || event.key === '=') {
      event.preventDefault();
      equals();
    }
  }

  document.addEventListener('keydown', onKeyDown);
  renderHistory();
}

const WEATHER_DATA = [
  { city: 'Москва', country: 'Россия', temp: 21, condition: 'Ясно', forecast: [['Пн', '24°'], ['Вт', '23°'], ['Ср', '19°'], ['Чт', '20°'], ['Пт', '22°']] },
  { city: 'Лондон', country: 'Великобритания', temp: 14, condition: 'Переменная облачность', forecast: [['Пн', '15°'], ['Вт', '13°'], ['Ср', '12°'], ['Чт', '14°'], ['Пт', '16°']] },
  { city: 'Нью-Йорк', country: 'США', temp: 26, condition: 'Солнечно', forecast: [['Пн', '27°'], ['Вт', '28°'], ['Ср', '26°'], ['Чт', '25°'], ['Пт', '27°']] }
];

function mountWeather(content) {
  let weatherIndex = 0;
  let fahrenheit = false;

  function render() {
    const weather = WEATHER_DATA[weatherIndex];
    const currentTemp = fahrenheit ? Math.round(weather.temp * 9 / 5 + 32) : weather.temp;
    content.innerHTML = `
      <div class="weather-app">
        <div class="weather-top">
          <button class="weather-city-button" type="button" title="Сменить город">
            ${weather.city}
            <span>${weather.country} · нажмите, чтобы сменить</span>
          </button>
          <div class="weather-top-actions"><button class="weather-unit" data-weather-unit type="button">${fahrenheit ? '°F' : '°C'}</button><span class="weather-main-icon">${ICONS.weather}</span></div>
        </div>
        <p class="weather-temp">${currentTemp}°${fahrenheit ? 'F' : 'C'}</p>
        <p class="weather-condition">${weather.condition}</p>
        <div class="weather-forecast">
          ${weather.forecast.map(([day, temp]) => {
            const value = Number.parseInt(temp, 10);
            const converted = fahrenheit ? Math.round(value * 9 / 5 + 32) : value;
            return `<div class="forecast-day"><span>${day}</span><strong>${converted}°</strong></div>`;
          }).join('')}
        </div>
      </div>`;
  }

  content.addEventListener('click', event => {
    if (event.target.closest('.weather-unit')) {
      fahrenheit = !fahrenheit;
      render();
    } else if (event.target.closest('.weather-city-button')) {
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
  let shuffled = false;
  let repeat = false;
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
          <button data-music-action="shuffle" aria-label="Шафл" aria-pressed="${shuffled}" type="button">⤨</button>
          <button data-music-action="prev" aria-label="Предыдущий трек" type="button">⏮</button>
          <button class="play-toggle" data-music-action="toggle" aria-label="Воспроизвести" type="button">▶</button>
          <button data-music-action="next" aria-label="Следующий трек" type="button">⏭</button>
          <button data-music-action="repeat" aria-label="Повтор" aria-pressed="${repeat}" type="button">↻</button>
        </div>
        <label class="music-volume">Громкость <input type="range" min="0" max="100" value="${settings.volume}" data-music-volume ${settings.sound ? '' : 'disabled'}></label>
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
    const shuffleButton = content.querySelector('[data-music-action="shuffle"]');
    const repeatButton = content.querySelector('[data-music-action="repeat"]');
    shuffleButton.classList.toggle('active', shuffled);
    repeatButton.classList.toggle('active', repeat);
    shuffleButton.setAttribute('aria-pressed', String(shuffled));
    repeatButton.setAttribute('aria-pressed', String(repeat));
    const volume = content.querySelector('[data-music-volume]');
    volume.value = settings.volume;
    volume.disabled = !settings.sound;
  }

  function selectTrack(index) {
    trackIndex = (index + TRACKS.length) % TRACKS.length;
    elapsed = 0;
    playing = true;
    render();
  }

  function nextTrack() {
    if (shuffled && TRACKS.length > 1) {
      let next = trackIndex;
      while (next === trackIndex) {
        next = Math.floor(Math.random() * TRACKS.length);
      }
      selectTrack(next);
    } else {
      selectTrack(trackIndex + 1);
    }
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
      nextTrack();
      return;
    } else if (action === 'prev') {
      selectTrack(trackIndex - 1);
      return;
    } else if (action === 'shuffle') {
      shuffled = !shuffled;
    } else if (action === 'repeat') {
      repeat = !repeat;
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

  content.querySelector('[data-music-volume]').addEventListener('input', event => {
    settings.volume = Number(event.target.value);
    if (settings.volume > 0) {
      settings.sound = true;
    }
    applySettings();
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
      if (repeat) {
        elapsed = 0;
        render();
      } else {
        nextTrack();
      }
    } else {
      render();
    }
  }, 1000);

  render();
}

function mountPhotos(content) {
  let selected = 0;
  let favorites = new Set();
  try {
    favorites = new Set(JSON.parse(localStorage.getItem('ipados-photo-favorites') || '[]'));
  } catch {
  }

  function render() {
    const favorite = favorites.has(selected);
    content.innerHTML = `
      <div class="photos-app">
        <div class="photo-preview photo-${selected}">
          <div class="photo-preview-bar"><button data-photo-action="prev" aria-label="Предыдущее фото" type="button">←</button><button class="photo-favorite ${favorite ? 'active' : ''}" data-photo-action="favorite" aria-label="В избранное" type="button">${favorite ? '★' : '☆'}</button><button data-photo-action="next" aria-label="Следующее фото" type="button">→</button></div>
        </div>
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
      return;
    }
    const action = event.target.closest('[data-photo-action]');
    if (!action) {
      return;
    }
    if (action.dataset.photoAction === 'prev') {
      selected = (selected - 1 + 8) % 8;
    } else if (action.dataset.photoAction === 'next') {
      selected = (selected + 1) % 8;
    } else if (action.dataset.photoAction === 'favorite') {
      if (favorites.has(selected)) {
        favorites.delete(selected);
      } else {
        favorites.add(selected);
      }
      try {
        localStorage.setItem('ipados-photo-favorites', JSON.stringify(Array.from(favorites)));
      } catch {
      }
    }
    render();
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
        <button class="stopwatch-secondary" data-stopwatch-action="clear-laps" type="button">Очистить круги</button>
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
    } else if (action === 'clear-laps') {
      laps = [];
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
      <button class="clock-format" data-clock-format type="button">Формат: ${clockHour12 ? '12ч' : '24ч'}</button>
      <div class="clock-digital" data-clock-time></div>
      <div class="clock-date" data-clock-date></div>
      <div class="world-clocks">
        <div class="world-clock"><span>Лондон</span><strong data-world-time="Europe/London"></strong></div>
        <div class="world-clock"><span>Нью-Йорк</span><strong data-world-time="America/New_York"></strong></div>
        <div class="world-clock"><span>Токио</span><strong data-world-time="Asia/Tokyo"></strong></div>
      </div>
    </div>`;
  content.querySelector('[data-clock-format]').addEventListener('click', event => {
    clockHour12 = !clockHour12;
    event.currentTarget.textContent = `Формат: ${clockHour12 ? '12ч' : '24ч'}`;
    updateClocks();
  });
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

function updateAppState() {
  const visibleApps = Array.from(openApps.values()).filter(app => !app.el.classList.contains('minimized'));
  const hasVisibleApp = visibleApps.length > 0;
  homeScreenEl.classList.toggle('dimmed', hasVisibleApp);
  screenEl.classList.toggle('app-open', hasVisibleApp);
  dockEl.querySelectorAll('.app-launch').forEach(button => {
    button.classList.toggle('running', openApps.has(button.dataset.appId));
  });
}

function goHome() {
  openApps.forEach(app => app.el.classList.add('minimized'));
  activeAppId = null;
  updateAppState();
}

function openApp(id) {
  const app = getApp(id);
  if (!app) {
    return;
  }
  hideControlCenter();
  openApps.forEach((openAppState, appId) => {
    if (appId !== id) {
      openAppState.el.classList.add('minimized');
    }
  });
  if (openApps.has(id)) {
    const existing = openApps.get(id);
    existing.el.classList.remove('minimized');
    activeAppId = id;
    updateAppState();
    return;
  }

  const el = document.createElement('section');
  el.className = 'app-screen';
  el.dataset.appId = id;
  el.setAttribute('aria-label', app.name);
  el.innerHTML = `
    <header class="app-header">
      <button class="mobile-back" data-app-action="home" aria-label="Назад на домашний экран" type="button">‹</button>
      <span class="app-title">${escapeHtml(app.name)}</span>
      <span class="app-header-spacer"></span>
    </header>
    <div class="app-content"></div>`;
  windowsLayerEl.appendChild(el);
  openApps.set(id, { el, app });
  app.mount(el.querySelector('.app-content'), app);
  el.querySelector('[data-app-action="home"]').addEventListener('click', goHome);
  activeAppId = id;
  updateAppState();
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
  } else if (activeAppId) {
    goHome();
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

const STORE_CATALOG = [
  { id: 'calendar', name: 'Календарь', description: 'Месячный календарь с выбором дат.', icon: 'calendar', iconClass: 'icon-calendar', mount: mountCalendar },
  { id: 'contacts', name: 'Контакты', description: 'Поиск контактов и быстрые действия.', icon: 'contacts', iconClass: 'icon-contacts', mount: mountContacts },
  { id: 'books', name: 'Книги', description: 'Читалка с списком книг и страницами.', icon: 'books', iconClass: 'icon-books', mount: mountBooks }
];

function normalizeUrl(value) {
  let input = String(value || '').trim();
  if (!input) {
    return 'https://example.com';
  }
  if (!/^https?:\/\//i.test(input)) {
    input = `https://${input}`;
  }
  try {
    const url = new URL(input);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : 'https://example.com';
  } catch {
    return 'https://example.com';
  }
}

function loadInstalledApps() {
  let ids = [];
  try {
    const saved = JSON.parse(localStorage.getItem('ipados-installed-apps') || '[]');
    ids = Array.isArray(saved) ? saved : [];
  } catch {
  }
  ids.forEach(id => {
    const app = STORE_CATALOG.find(item => item.id === id);
    if (app && !getApp(id)) {
      APPS.push(app);
    }
  });
}

function saveInstalledApps() {
  const ids = APPS.filter(app => STORE_CATALOG.some(item => item.id === app.id)).map(app => app.id);
  try {
    localStorage.setItem('ipados-installed-apps', JSON.stringify(ids));
  } catch {
  }
}

function makeCustomApp(item) {
  const colors = ['violet', 'blue', 'green', 'orange', 'pink'];
  const color = colors.includes(item.color) ? item.color : 'violet';
  return {
    id: String(item.id),
    name: String(item.name),
    icon: 'builder',
    iconClass: `icon-custom icon-custom-${color}`,
    custom: true,
    widgetType: item.widgetType,
    initialContent: String(item.initialContent || ''),
    showWidget: Boolean(item.showWidget),
    color,
    mount: mountCustomApp
  };
}

function loadCustomApps() {
  let items = [];
  try {
    const saved = JSON.parse(localStorage.getItem('ipados-custom-apps') || '[]');
    items = Array.isArray(saved) ? saved : [];
  } catch {
  }
  items.forEach(item => {
    if (item && item.id && item.name && !getApp(item.id)) {
      APPS.push(makeCustomApp(item));
    }
  });
}

function saveCustomApps() {
  const items = APPS.filter(app => app.custom).map(app => ({
    id: app.id,
    name: app.name,
    widgetType: app.widgetType,
    initialContent: app.initialContent,
    showWidget: app.showWidget,
    color: app.color
  }));
  try {
    localStorage.setItem('ipados-custom-apps', JSON.stringify(items));
  } catch {
  }
}

function widgetLabel(type) {
  return { note: 'Заметка', counter: 'Счётчик', clock: 'Часы', link: 'Ссылка' }[type] || 'Виджет';
}

function renderCustomWidgets() {
  if (!customWidgetsEl) {
    return;
  }
  const widgets = APPS.filter(app => app.custom && app.showWidget);
  customWidgetsEl.innerHTML = widgets.length > 0 ? `
    <div class="custom-widgets-heading">Мои виджеты</div>
    <div class="custom-widget-grid">
      ${widgets.map(app => `<button class="app-launch custom-widget" data-app-id="${escapeHtml(app.id)}" type="button">${appIconMarkup(app)}<span class="custom-widget-info"><strong>${escapeHtml(app.name)}</strong><small>${widgetLabel(app.widgetType)}</small></span></button>`).join('')}
    </div>` : '';
}

function mountBrowser(content) {
  let pages = ['https://example.com'];
  let pageIndex = 0;
  content.innerHTML = `
    <div class="browser-app">
      <div class="browser-toolbar">
        <button data-browser-action="back" aria-label="Назад" type="button">←</button>
        <button data-browser-action="forward" aria-label="Вперёд" type="button">→</button>
        <button data-browser-action="reload" aria-label="Обновить" type="button">↻</button>
        <button data-browser-action="home" aria-label="Домашняя страница" type="button">⌂</button>
        <input class="browser-address" aria-label="Адрес страницы" value="${escapeHtml(pages[pageIndex])}">
        <button class="browser-go" data-browser-action="go" type="button">Открыть</button>
      </div>
      <div class="browser-bookmarks">
        <button data-browser-url="https://example.com" type="button">Example</button>
        <button data-browser-url="https://en.wikipedia.org" type="button">Wikipedia</button>
        <button data-browser-url="https://www.openstreetmap.org/export/embed.html?bbox=-0.1276,51.5033,-0.0996,51.5176&layer=mapnik" type="button">Карта</button>
      </div>
      <iframe class="browser-frame" title="Содержимое браузера" src="${escapeHtml(pages[pageIndex])}" referrerpolicy="no-referrer"></iframe>
      <div class="browser-status"><span data-browser-status></span><a data-browser-external target="_blank" rel="noopener">Открыть в новой вкладке</a></div>
    </div>`;
  const frame = content.querySelector('.browser-frame');
  const address = content.querySelector('.browser-address');
  const status = content.querySelector('[data-browser-status]');
  const external = content.querySelector('[data-browser-external]');
  const back = content.querySelector('[data-browser-action="back"]');
  const forward = content.querySelector('[data-browser-action="forward"]');

  function render() {
    frame.src = pages[pageIndex];
    address.value = pages[pageIndex];
    external.href = pages[pageIndex];
    status.textContent = `Страница ${pageIndex + 1} из ${pages.length}`;
    back.disabled = pageIndex === 0;
    forward.disabled = pageIndex === pages.length - 1;
  }

  function navigate(value) {
    const url = normalizeUrl(value);
    pages = pages.slice(0, pageIndex + 1);
    pages.push(url);
    pageIndex = pages.length - 1;
    render();
  }

  content.addEventListener('click', event => {
    const actionButton = event.target.closest('[data-browser-action]');
    if (actionButton) {
      const action = actionButton.dataset.browserAction;
      if (action === 'back' && pageIndex > 0) {
        pageIndex -= 1;
        render();
      } else if (action === 'forward' && pageIndex < pages.length - 1) {
        pageIndex += 1;
        render();
      } else if (action === 'reload') {
        frame.src = pages[pageIndex];
      } else if (action === 'go') {
        navigate(address.value);
      } else if (action === 'home') {
        pages = ['https://example.com'];
        pageIndex = 0;
        render();
      }
      return;
    }
    const bookmark = event.target.closest('[data-browser-url]');
    if (bookmark) {
      navigate(bookmark.dataset.browserUrl);
    }
  });

  address.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      navigate(address.value);
    }
  });

  render();
}

function mountStore(content) {
  function render() {
    content.innerHTML = `
      <div class="store-app">
        <div class="store-heading"><div><h2>Магазин apps</h2><p>Устанавливайте apps прямо на главный экран.</p></div><span class="store-badge">Локально</span></div>
        <div class="store-list">
          ${STORE_CATALOG.map(app => {
            const installed = Boolean(getApp(app.id));
            return `<article class="store-item">${appIconMarkup(app)}<div class="store-item-info"><strong>${app.name}</strong><p>${app.description}</p></div><button class="store-action ${installed ? 'installed' : ''}" data-store-action="${installed ? 'uninstall' : 'install'}" data-store-id="${app.id}" type="button">${installed ? 'Удалить' : 'Установить'}</button></article>`;
          }).join('')}
        </div>
      </div>`;
  }

  content.addEventListener('click', event => {
    const button = event.target.closest('[data-store-action]');
    if (!button) {
      return;
    }
    const id = button.dataset.storeId;
    const catalogApp = STORE_CATALOG.find(app => app.id === id);
    if (!catalogApp) {
      return;
    }
    if (button.dataset.storeAction === 'install' && !getApp(id)) {
      APPS.push(catalogApp);
      saveInstalledApps();
      renderLaunchers();
      showToast(`${catalogApp.name} установлен`);
    } else if (button.dataset.storeAction === 'uninstall' && getApp(id)) {
      const index = APPS.findIndex(app => app.id === id);
      if (index >= 0) {
        APPS.splice(index, 1);
      }
      const state = openApps.get(id);
      if (state) {
        state.el.remove();
        openApps.delete(id);
        if (activeAppId === id) {
          activeAppId = null;
        }
      }
      saveInstalledApps();
      renderLaunchers();
      updateAppState();
      showToast(`${catalogApp.name} удалён`);
    }
    render();
  });

  render();
}

function mountBuilder(content) {
  function render() {
    const customApps = APPS.filter(app => app.custom);
    content.innerHTML = `
      <div class="builder-app">
        <div class="builder-heading"><h2>Конструктор apps</h2><p>Создайте своё приложение и виджет за несколько секунд.</p></div>
        <form class="builder-form">
          <label>Название<input name="name" required maxlength="40" placeholder="Мое приложение"></label>
          <div class="builder-row">
            <label>Цвет<select name="color"><option value="violet">Фиолетовый</option><option value="blue">Синий</option><option value="green">Зелёный</option><option value="orange">Оранжевый</option><option value="pink">Розовый</option></select></label>
            <label>Тип<select name="widgetType"><option value="note">Заметка</option><option value="counter">Счётчик</option><option value="clock">Часы</option><option value="link">Ссылка</option></select></label>
          </div>
          <label>Содержимое<textarea name="content" placeholder="Текст заметки или ссылка"></textarea></label>
          <label class="builder-checkbox"><input type="checkbox" name="showWidget"> Показать виджет на главном экране</label>
          <button class="builder-submit" type="submit">Создать приложение</button>
        </form>
        <div class="builder-list-heading">Мои приложения</div>
        <div class="builder-list">
          ${customApps.length > 0 ? customApps.map(app => `<div class="builder-item"><span>${escapeHtml(app.name)}</span><small>${widgetLabel(app.widgetType)}</small><button data-delete-custom="${escapeHtml(app.id)}" type="button">Удалить</button></div>`).join('') : '<p class="builder-empty">Пока ничего не создано.</p>'}
        </div>
      </div>`;
  }

  content.addEventListener('submit', event => {
    const form = event.target.closest('.builder-form');
    if (!form) {
      return;
    }
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    if (!name) {
      showToast('Введите название приложения');
      return;
    }
    const item = {
      id: `custom-${Date.now()}`,
      name,
      widgetType: String(data.get('widgetType')),
      initialContent: String(data.get('content') || '').trim(),
      showWidget: data.get('showWidget') === 'on',
      color: String(data.get('color'))
    };
    APPS.push(makeCustomApp(item));
    saveCustomApps();
    renderLaunchers();
    render();
    showToast('Приложение создано');
  });

  content.addEventListener('click', event => {
    const button = event.target.closest('[data-delete-custom]');
    if (!button) {
      return;
    }
    const id = button.dataset.deleteCustom;
    const index = APPS.findIndex(app => app.custom && app.id === id);
    if (index >= 0) {
      APPS.splice(index, 1);
    }
    const state = openApps.get(id);
    if (state) {
      state.el.remove();
      openApps.delete(id);
      if (activeAppId === id) {
        activeAppId = null;
      }
    }
    saveCustomApps();
    renderLaunchers();
    updateAppState();
    render();
    showToast('Приложение удалено');
  });

  render();
}

function mountCustomApp(content, app) {
  const storageKey = `ipados-custom-${app.id}`;
  if (app.widgetType === 'counter') {
    let count = 0;
    try {
      count = Number(localStorage.getItem(storageKey) || 0) || 0;
    } catch {
    }
    content.innerHTML = `
      <div class="custom-counter-app">
        <span class="custom-counter-value" data-custom-counter>${count}</span>
        <div class="custom-counter-controls"><button data-counter-action="decrement" type="button">−</button><button data-counter-action="reset" type="button">Сброс</button><button data-counter-action="increment" type="button">+</button></div>
      </div>`;
    const valueEl = content.querySelector('[data-custom-counter]');
    function renderCounter() {
      valueEl.textContent = count;
      try {
        localStorage.setItem(storageKey, String(count));
      } catch {
      }
    }
    content.addEventListener('click', event => {
      const button = event.target.closest('[data-counter-action]');
      if (!button) {
        return;
      }
      if (button.dataset.counterAction === 'increment') {
        count += 1;
      } else if (button.dataset.counterAction === 'decrement') {
        count -= 1;
      } else if (button.dataset.counterAction === 'reset') {
        count = 0;
      }
      renderCounter();
    });
    renderCounter();
    return;
  }
  if (app.widgetType === 'clock') {
    content.innerHTML = `<div class="custom-clock-app"><div class="clock-digital" data-clock-time></div><p>Текущее время</p></div>`;
    updateClocks();
    return;
  }
  if (app.widgetType === 'link') {
    const url = normalizeUrl(app.initialContent || 'https://example.com');
    content.innerHTML = `<div class="custom-link-app"><iframe src="${escapeHtml(url)}" title="${escapeHtml(app.name)}" referrerpolicy="no-referrer"></iframe><a href="${escapeHtml(url)}" target="_blank" rel="noopener">Открыть ссылку</a></div>`;
    return;
  }
  let value = app.initialContent || '';
  try {
    value = localStorage.getItem(storageKey) || value;
  } catch {
  }
  content.innerHTML = `<div class="custom-note-app"><textarea aria-label="Текст виджета" placeholder="Запишите что-нибудь...">${escapeHtml(value)}</textarea><span>Сохраняется автоматически</span></div>`;
  const textarea = content.querySelector('textarea');
  textarea.addEventListener('input', () => {
    try {
      localStorage.setItem(storageKey, textarea.value);
    } catch {
    }
  });
}

function mountCalendar(content) {
  let visible = new Date();
  let selected = new Date().getDate();
  const monthNames = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];

  function render() {
    const year = visible.getFullYear();
    const month = visible.getMonth();
    const firstDay = (new Date(year, month, 1).getDay() + 6) % 7;
    const days = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    content.innerHTML = `
      <div class="calendar-app">
        <div class="calendar-header"><button data-calendar-action="prev" type="button">‹</button><strong>${monthNames[month]} ${year}</strong><button data-calendar-action="next" type="button">›</button></div>
        <div class="calendar-grid">
          ${['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map(day => `<span class="calendar-weekday">${day}</span>`).join('')}
          ${Array.from({ length: firstDay }, () => '<span></span>').join('')}
          ${Array.from({ length: days }, (_, index) => index + 1).map(day => `<button class="calendar-day ${day === selected && month === today.getMonth() && year === today.getFullYear() ? 'active' : ''}" data-calendar-day="${day}" type="button">${day}</button>`).join('')}
        </div>
        <p class="calendar-hint">Нажмите на дату, чтобы выбрать её.</p>
      </div>`;
  }

  content.addEventListener('click', event => {
    const action = event.target.closest('[data-calendar-action]');
    if (action) {
      visible = new Date(visible.getFullYear(), visible.getMonth() + (action.dataset.calendarAction === 'next' ? 1 : -1), 1);
      render();
      return;
    }
    const day = event.target.closest('[data-calendar-day]');
    if (day) {
      selected = Number(day.dataset.calendarDay);
      render();
    }
  });

  render();
}

const CONTACTS = [
  { id: 1, name: 'Анна Смирнова', phone: '+7 900 123-45-67', role: 'Дизайн' },
  { id: 2, name: 'Иван Петров', phone: '+7 900 765-43-21', role: 'Разработка' },
  { id: 3, name: 'Мария Кузнецова', phone: '+7 900 555-12-12', role: 'Продукты' }
];

function mountContacts(content) {
  let query = '';
  content.innerHTML = `<div class="contacts-app"><input class="contacts-search" placeholder="Поиск контактов" aria-label="Поиск контактов"><div class="contact-list"></div></div>`;
  const list = content.querySelector('.contact-list');
  const search = content.querySelector('.contacts-search');

  function renderList() {
    const filtered = CONTACTS.filter(contact => `${contact.name} ${contact.role}`.toLowerCase().includes(query.toLowerCase()));
    list.innerHTML = filtered.length > 0 ? filtered.map(contact => `<button class="contact-item" data-contact-id="${contact.id}" type="button"><span class="contact-avatar">${contact.name.charAt(0)}</span><span><strong>${contact.name}</strong><small>${contact.role} · ${contact.phone}</small></span></button>`).join('') : '<p class="builder-empty">Контакты не найдены.</p>';
  }

  search.addEventListener('input', () => {
    query = search.value;
    renderList();
  });
  list.addEventListener('click', event => {
    const item = event.target.closest('[data-contact-id]');
    if (item) {
      const contact = CONTACTS.find(entry => entry.id === Number(item.dataset.contactId));
      showToast(`Звонок: ${contact.name}`);
    }
  });
  renderList();
}

const BOOKS = [
  { title: 'Мастер и Маргарита', author: 'М. Булгаков', text: 'Рукописи не горят. Это одна из самых известных строк русской литературы.' },
  { title: 'Преступление и наказание', author: 'Ф. Достоевский', text: 'Роман о совести, свободе и ответственности человека.' },
  { title: 'Война и мир', author: 'Л. Толстой', text: 'Эпическая история любви, семьи и истории.' }
];

function mountBooks(content) {
  let selected = null;
  function render() {
    if (selected === null) {
      content.innerHTML = `<div class="books-app"><h2>Моя библиотека</h2><div class="book-list">${BOOKS.map((book, index) => `<button class="book-item" data-book-index="${index}" type="button"><span class="book-cover">${book.title.charAt(0)}</span><span><strong>${book.title}</strong><small>${book.author}</small></span></button>`).join('')}</div></div>`;
      return;
    }
    const book = BOOKS[selected];
    content.innerHTML = `<div class="reader-app"><button class="reader-back" data-book-action="back" type="button">← Библиотека</button><h2>${book.title}</h2><p class="reader-author">${book.author}</p><p class="reader-text">${book.text}</p><div class="reader-controls"><button data-book-action="prev" type="button">← Предыдущая</button><span>${selected + 1} / ${BOOKS.length}</span><button data-book-action="next" type="button">Следующая →</button></div></div>`;
  }
  content.addEventListener('click', event => {
    const book = event.target.closest('[data-book-index]');
    if (book) {
      selected = Number(book.dataset.bookIndex);
      render();
      return;
    }
    const action = event.target.closest('[data-book-action]');
    if (!action) {
      return;
    }
    if (action.dataset.bookAction === 'back') {
      selected = null;
    } else if (action.dataset.bookAction === 'prev') {
      selected = (selected - 1 + BOOKS.length) % BOOKS.length;
    } else if (action.dataset.bookAction === 'next') {
      selected = (selected + 1) % BOOKS.length;
    }
    render();
  });
  render();
}

loadInstalledApps();
loadCustomApps();

renderLaunchers();
applySettings();
renderControlCenter();
updateClocks();
setInterval(updateClocks, 1000);
