"use strict";

/* =========================================================================
   Task CIS Team - vanilla JavaScript
   1. Storage helpers
   2. Text dictionary (Arabic / English)
   3. Theme
   4. Language and direction
   5. Counter (with an animated value)
   6. To-Do list, progress and the All / Active / Done filter
   7. Start
   ========================================================================= */

/* ---------- 1. Storage helpers ------------------------------------------- */

const STORAGE_KEYS = {
  theme: "taskCsTeam.theme",
  lang: "taskCsTeam.lang",
  counter: "taskCsTeam.counter",
  todos: "taskCsTeam.todos",
  infoSeen: "taskCsTeam.infoSeen",
};

// Read and parse a saved value. A missing key or broken JSON returns the fallback.
function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
}

// Save a value as JSON. If storage is blocked, the page keeps working.
function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // Nothing to do: a failed save must never break the page.
  }
}

/* ---------- 2. Text dictionary ------------------------------------------- */

// Every visible string lives here, once per language. Functions build the
// strings that depend on a number or on a task name.
const I18N = {
  en: {
    skip: "Skip to content",
    brandEyebrow: "Counter · To-Do",
    themeToDark: "Dark",
    themeToLight: "Light",
    switchThemeDark: "Switch to dark mode",
    switchThemeLight: "Switch to light mode",
    langLabel: "العربية",
    switchLang: "Switch to Arabic",
    counterTitle: "Counter",
    counterHint: "Increase, decrease or reset. The value never drops below zero.",
    decrease: "Decrease by one",
    increase: "Increase by one",
    reset: "Reset",
    todoTitle: "To-Do List",
    todoHint: "Add a task, mark it done, and delete it when you are finished.",
    inputLabel: "New task",
    placeholder: "What needs to be done?",
    add: "Add",
    emptyError: "Type a task first, then press Add.",
    filterLabel: "Filter tasks",
    filterAll: "All",
    filterActive: "Active",
    filterDone: "Done",
    progressLabel: "Tasks completed",
    emptyTitleAll: "Nothing here yet",
    emptyHintAll: "Add your first task above and it will show up here.",
    emptyTitleActive: "All clear",
    emptyHintActive: "Every task is marked done.",
    emptyTitleDone: "Nothing done yet",
    emptyHintDone: "Tick a task to see it here.",
    savedLocally: "Saved in your browser",
    countZero: "No tasks",
    countOne: "1 task",
    countMany: (total) => total + " tasks",
    doneOf: (done, total) => done + " of " + total + " done",
    deleteTask: (text) => "Delete task: " + text,
    markDone: (text) => "Mark as done: " + text,
    markActive: (text) => "Mark as not done: " + text,
    toastAdded: "Task added",
    toastDeleted: "Task deleted",
    toastDone: "Task completed",
    toastUndone: "Task moved back to active",
    toastAllDone: "Every task is done",
    infoLabel: "About",
    infoTitle: "About this project",
    closeLabel: "Close",
    infoP1: "I know this project goes beyond the basic requirements asked for, but I was set on delivering a complete, professional experience that reflects my attention to detail and my wish to hand in work worthy of you and satisfying to me both professionally and personally. I also used AI tools to bring some of the ideas to life.",
    infoP2: "The project is full of details and small touches that I added with care, and I leave you the pleasure of discovering them for yourselves.",
    infoP3: "I hope it earns your admiration, and that the experience lives up to your expectations.",
    infoSign: "Developed by Ahmed Gaber",
  },
  ar: {
    skip: "تخطَّ إلى المحتوى",
    brandEyebrow: "عدّاد · مهام",
    themeToDark: "ليلي",
    themeToLight: "نهاري",
    switchThemeDark: "التحويل للوضع الليلي",
    switchThemeLight: "التحويل للوضع النهاري",
    langLabel: "English",
    switchLang: "التحويل للإنجليزي",
    counterTitle: "العدّاد",
    counterHint: "زوّد، قلّل، أو صفّر. القيمة مش بتنزل تحت الصفر.",
    decrease: "قلّل واحد",
    increase: "زوّد واحد",
    reset: "تصفير",
    todoTitle: "قائمة المهام",
    todoHint: "أضف مهمة، علّمها كمنتهية، وامسحها لما تخلص منها.",
    inputLabel: "مهمة جديدة",
    placeholder: "اكتب مهمة جديدة...",
    add: "إضافة",
    emptyError: "اكتب مهمة الأول وبعدين اضغط إضافة.",
    filterLabel: "تصفية المهام",
    filterAll: "الكل",
    filterActive: "الحالية",
    filterDone: "المنجزة",
    progressLabel: "نسبة المهام المنجزة",
    emptyTitleAll: "لسه فاضي",
    emptyHintAll: "أضف أول مهمة من فوق وهتلاقيها هنا.",
    emptyTitleActive: "كله خلص",
    emptyHintActive: "كل المهام متعلمة كمنتهية.",
    emptyTitleDone: "لسه مفيش منجز",
    emptyHintDone: "علّم على أي مهمة وهتظهر هنا.",
    savedLocally: "محفوظة في المتصفح",
    countZero: "لا مهام",
    countOne: "مهمة واحدة",
    countMany: (total) => total + " مهام",
    doneOf: (done, total) => "خلصت " + done + " من " + total,
    deleteTask: (text) => "امسح المهمة: " + text,
    markDone: (text) => "علّمها كمنتهية: " + text,
    markActive: (text) => "رجّعها كحالية: " + text,
    toastAdded: "تمت إضافة المهمة",
    toastDeleted: "تم مسح المهمة",
    toastDone: "تم تعليم المهمة كمنتهية",
    toastUndone: "رجعت المهمة للحالية",
    toastAllDone: "خلصت كل المهام",
    infoLabel: "معلومات",
    infoTitle: "عن المشروع",
    closeLabel: "إغلاق",
    infoP1: "أعلم أن هذا المشروع يتجاوز المتطلبات الأساسية المطلوبة، لكنني حرصت على تقديم تجربة متكاملة واحترافية، تعكس اهتمامي بالتفاصيل وحرصي على تقديم عمل يليق بكم ويحقق لي الرضا المهني والشخصي كما أنني استعنت بأدوات الذكاء الاصطناعي لتنفيذ بعض الأفكار.",
    infoP2: "المشروع مليء بالتفاصيل واللمسات الصغيرة التي أضفتها بعناية، وأترك لكم متعة اكتشافها بأنفسكم.",
    infoP3: "أتمنى أن ينال إعجابكم، وأن تكون التجربة على قدر تطلعاتكم.",
    infoSign: "تطوير أحمد جابر",
  },
};

// Two fixed icons, written once. They never contain anything the visitor typed.
const CHECK_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" ' +
  'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
  '<path d="M20 6.5 9.4 17.1 4 11.7"></path></svg>';

const DELETE_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
  'stroke-linecap="round" aria-hidden="true" focusable="false">' +
  '<path d="M6 6l12 12M18 6L6 18"></path></svg>';

/* ---------- Element references ------------------------------------------- */

const html = document.documentElement;

const themeToggle = document.getElementById("theme-toggle");
const themeLabel = document.getElementById("theme-label");
const langToggle = document.getElementById("lang-toggle");
const langLabel = document.getElementById("lang-label");
const infoToggle = document.getElementById("info-toggle");
const infoModal = document.getElementById("info-modal");
const infoClose = document.getElementById("info-close");

const counterValue = document.getElementById("counter-value");
const counterIncrease = document.getElementById("counter-increase");
const counterDecrease = document.getElementById("counter-decrease");
const counterReset = document.getElementById("counter-reset");

const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const filterThumb = document.getElementById("filter-thumb");
const todoList = document.getElementById("todo-list");
const todoEmpty = document.getElementById("todo-empty");
const todoEmptyTitle = document.getElementById("todo-empty-title");
const todoEmptyHint = document.getElementById("todo-empty-hint");
const todoError = document.getElementById("todo-error");
const todoCount = document.getElementById("todo-count");
const todoProgress = document.getElementById("todo-progress");
const todoProgressFill = document.getElementById("todo-progress-fill");
const filterButtons = Array.from(document.querySelectorAll(".segmented__btn"));

/* ---------- State -------------------------------------------------------- */

const COUNTER_MIN = 0; // a floor, not a ceiling: the number has no upper limit
const ROW_LEAVE_MS = 240;

const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const motionOn = () => !motionQuery.matches;

let lang = "ar";
let theme = "light";
let counter = 0;
let displayedCounter = 0;
let counterRaf = 0;
let todos = [];
let nextId = 1;
let filter = "all";

/* ---------- Text helpers ------------------------------------------------- */

// Look a key up in the current language. Function values are called with the args.
function t(key, ...args) {
  const value = I18N[lang][key];
  return typeof value === "function" ? value(...args) : value;
}

// Fill every element that carries a translation attribute.
function translateStatic() {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = I18N[lang][element.dataset.i18n];
    if (typeof value === "string") {
      element.textContent = value;
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });
}

/* ---------- 3. Theme ----------------------------------------------------- */

function getSavedTheme() {
  const saved = readStorage(STORAGE_KEYS.theme, null);
  return saved === "light" || saved === "dark" ? saved : null;
}

// Paint the theme and keep both tools in sync with the current state.
function applyTheme(next) {
  theme = next === "dark" ? "dark" : "light";
  html.setAttribute("data-theme", theme);
  renderChrome();
}

function renderChrome() {
  const isDark = theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", t(isDark ? "switchThemeLight" : "switchThemeDark"));
  themeLabel.textContent = t(isDark ? "themeToLight" : "themeToDark");
  langLabel.textContent = t("langLabel");
  langToggle.setAttribute("aria-label", t("switchLang"));
}

// The theme change itself, kept separate so a view transition can wrap it.
function changeTheme() {
  applyTheme(theme === "dark" ? "light" : "dark");
  writeStorage(STORAGE_KEYS.theme, theme);
}

// One circle grows out of the theme button and the new theme spreads inside it.
// Browsers without view transitions, and visitors who asked for less motion,
// get the plain change instead.
function toggleTheme() {
  const box = themeToggle.getBoundingClientRect();
  const centreX = Math.round(box.left + box.width / 2);
  const centreY = Math.round(box.top + box.height / 2);

  html.style.setProperty("--theme-x", centreX + "px");
  html.style.setProperty("--theme-y", centreY + "px");

  if (!motionOn() || typeof document.startViewTransition !== "function") {
    changeTheme();
    return;
  }

  document.startViewTransition(() => {
    changeTheme();
  });
}

/* ---------- 4. Language and direction ------------------------------------ */

function getSavedLanguage() {
  const saved = readStorage(STORAGE_KEYS.lang, null);
  return saved === "ar" || saved === "en" ? saved : null;
}

// One switch changes the language, the reading direction, the font and every string.
function applyLanguage(next) {
  lang = next === "en" ? "en" : "ar";
  html.setAttribute("lang", lang);
  html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

  translateStatic();
  renderChrome();
  renderTodos();
  syncTodoForm();
}

let langSwitching = false;

function applyLanguageChoice(next) {
  applyLanguage(next);
  writeStorage(STORAGE_KEYS.lang, lang);
}

// The switch: the page leaves, the language and the direction change while it
// is gone, then it comes back from the other side. The globe turns once.
function toggleLanguage() {
  if (langSwitching) {
    return;
  }

  const next = lang === "ar" ? "en" : "ar";

  langToggle.classList.remove("is-switching");
  void langToggle.offsetWidth; // restart the turn on every press
  langToggle.classList.add("is-switching");

  if (!motionOn()) {
    applyLanguageChoice(next);
    window.setTimeout(() => langToggle.classList.remove("is-switching"), 20);
    return;
  }

  langSwitching = true;
  document.body.classList.add("is-lang-out");

  window.setTimeout(() => {
    applyLanguageChoice(next);

    document.body.classList.remove("is-lang-out");
    document.body.classList.add("is-lang-pre");
    void document.body.offsetWidth;

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        document.body.classList.remove("is-lang-pre");
        document.body.classList.add("is-lang-in");
      });

      window.setTimeout(() => {
        document.body.classList.remove("is-lang-in");
        langToggle.classList.remove("is-switching");
        langSwitching = false;
      }, 380);
    });
  }, 200);
}

/* ---------- 5. Counter --------------------------------------------------- */

// One place paints the number, and tells the stylesheet how wide it has become.
function paintCounter(value) {
  const text = String(value);
  counterValue.textContent = text;
  counterValue.dataset.digits = String(Math.min(text.length, 10));
}

// Count from the number on screen to the new value, so the change reads as motion.
function tweenCounter(from, to) {
  cancelAnimationFrame(counterRaf);

  if (!motionOn() || from === to) {
    displayedCounter = to;
    paintCounter(to);
    return;
  }

  const duration = 180;
  const started = performance.now();

  const step = (now) => {
    const progress = Math.min(1, (now - started) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    displayedCounter = Math.round(from + (to - from) * eased);
    paintCounter(displayedCounter);

    if (progress < 1) {
      counterRaf = requestAnimationFrame(step);
    } else {
      displayedCounter = to;
      paintCounter(to);
    }
  };

  counterRaf = requestAnimationFrame(step);
}

// The roll: the number travels up into place on the way up, down on the way
// down, while the value counts between the two. Never a swap.
function bumpCounter(direction) {
  if (!motionOn()) {
    return;
  }
  counterValue.style.setProperty("--roll", direction < 0 ? "-1" : "1");
  counterValue.classList.remove("is-bumping");
  void counterValue.offsetWidth; // restart the animation on every change
  counterValue.classList.add("is-bumping");
}

function renderCounter(animate) {
  const from = displayedCounter;
  counterDecrease.disabled = counter <= COUNTER_MIN; // the floor is the only limit

  if (animate) {
    tweenCounter(from, counter);
    bumpCounter(counter - from);
  } else {
    tweenCounter(counter, counter);
  }
}

function changeCounter(step) {
  counter = Math.max(COUNTER_MIN, counter + step);
  renderCounter(true);
  writeStorage(STORAGE_KEYS.counter, counter);
}

function resetCounter() {
  counter = COUNTER_MIN;
  renderCounter(true);
  writeStorage(STORAGE_KEYS.counter, counter);
}

function loadCounter() {
  const saved = readStorage(STORAGE_KEYS.counter, COUNTER_MIN);
  counter = Number.isInteger(saved) ? Math.max(COUNTER_MIN, saved) : COUNTER_MIN;
  displayedCounter = counter;
}

function wireCounter() {
  counterIncrease.addEventListener("click", () => changeCounter(1));
  counterDecrease.addEventListener("click", () => changeCounter(-1));
  counterReset.addEventListener("click", resetCounter);
}

/* ---------- 6. To-Do list ------------------------------------------------ */

// The field opens full width. One class on the form is the whole story: the
// stylesheet unfolds the Add button beside it, and folds it away when the field
// is emptied. Nothing is measured here.
function syncTodoForm() {
  todoForm.classList.toggle("is-split", todoInput.value.trim().length > 0);
}

// Hand the tapped index to the stylesheet. It owns the travel and the easing;
// --dir flips the sign so right-to-left slides the other way.
function moveFilterThumb(index) {
  if (filterThumb) {
    filterThumb.style.setProperty("--i", String(index));
  }
}

function loadTodos() {
  const saved = readStorage(STORAGE_KEYS.todos, []);
  todos = Array.isArray(saved)
    ? saved
        .filter((todo) => todo && typeof todo.text === "string" && todo.text.trim() !== "")
        .map((todo) => ({
          id: Number(todo.id) || 0,
          text: String(todo.text),
          done: todo.done === true,
        }))
    : [];

  nextId = todos.reduce((highest, todo) => Math.max(highest, todo.id), 0) + 1;
}

function saveTodos() {
  writeStorage(STORAGE_KEYS.todos, todos);
}

// The tasks the current filter allows on screen.
function visibleTodos() {
  if (filter === "active") {
    return todos.filter((todo) => !todo.done);
  }
  if (filter === "done") {
    return todos.filter((todo) => todo.done);
  }
  return todos;
}

function createTodoItem(todo) {
  const item = document.createElement("li");
  item.className = todo.done ? "todo-item is-done" : "todo-item";
  item.dataset.id = String(todo.id);

  // The round button that marks a task done / not done.
  const check = document.createElement("button");
  check.type = "button";
  check.className = "todo-item__check";
  check.dataset.action = "toggle";
  check.setAttribute("aria-pressed", String(todo.done));
  check.setAttribute("aria-label", t(todo.done ? "markActive" : "markDone", todo.text));
  check.innerHTML = CHECK_ICON;

  // Task text is always written with textContent, never innerHTML.
  const text = document.createElement("span");
  text.className = "todo-item__text";
  text.textContent = todo.text;

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "todo-item__delete";
  remove.dataset.action = "delete";
  remove.setAttribute("aria-label", t("deleteTask", todo.text));
  remove.innerHTML = DELETE_ICON;

  item.append(check, text, remove);
  return item;
}

// The empty state says which filter is empty, so it never looks broken.
function renderEmpty(shownCount) {
  todoEmpty.hidden = shownCount > 0;

  const suffix = filter === "active" ? "Active" : filter === "done" ? "Done" : "All";
  todoEmptyTitle.textContent = t("emptyTitle" + suffix);
  todoEmptyHint.textContent = t("emptyHint" + suffix);
}

// The progress bar and its label are driven by the real task list.
function renderProgress() {
  const total = todos.length;
  const done = todos.filter((todo) => todo.done).length;

  todoProgress.setAttribute("aria-valuemax", String(total));
  todoProgress.setAttribute("aria-valuenow", String(done));
  todoProgressFill.style.width = total === 0 ? "0%" : Math.round((done / total) * 100) + "%";

  if (total === 0) {
    todoCount.textContent = t("countZero");
  } else if (done === 0) {
    todoCount.textContent = total === 1 ? t("countOne") : t("countMany", total);
  } else {
    todoCount.textContent = t("doneOf", done, total);
  }
}

function renderTodos(enteringId) {
  const shown = visibleTodos();

  todoList.textContent = "";
  shown.forEach((todo) => {
    const item = createTodoItem(todo);
    if (enteringId !== undefined && todo.id === enteringId) {
      item.classList.add("is-entering");
    }
    todoList.appendChild(item);
  });

  renderEmpty(shown.length);
  renderProgress();
}

function addTodo(text) {
  const todo = { id: nextId, text: text, done: false };
  nextId += 1;
  todos.push(todo);
  saveTodos();

  // A new task is never done, so "Done" would hide it: show it instead.
  if (filter === "done") {
    setFilter("all", todo.id);
  } else {
    renderTodos(todo.id);
  }

  showToast(t("toastAdded"));
}

// Slide the row out, then drop it from the data and redraw.
function animateOut(row, then) {
  let finished = false;
  const finish = () => {
    if (finished) {
      return;
    }
    finished = true;
    then();
  };

  if (!row || !motionOn()) {
    finish();
    return;
  }

  row.classList.add("is-leaving");
  row.addEventListener("animationend", finish, { once: true });
  window.setTimeout(finish, ROW_LEAVE_MS + 160);
}

function deleteTodo(id, row) {
  animateOut(row, () => {
    todos = todos.filter((todo) => todo.id !== id);
    saveTodos();
    renderTodos();
    showToast(t("toastDeleted"));
  });
}

function toggleTodo(id, row) {
  const todo = todos.find((item) => item.id === id);
  if (!todo) {
    return;
  }

  todo.done = !todo.done;
  saveTodos();

  // In a filtered view a task can leave the list when its state changes.
  const leavesView =
    (filter === "active" && todo.done) || (filter === "done" && !todo.done);

  if (leavesView) {
    renderProgress();
    animateOut(row, renderTodos);
    announceTask(todo, row);
    return;
  }

  if (!row) {
    renderTodos();
    announceTask(todo, null);
    return;
  }

  // Same row, same place: update it in place so the tick keeps its spring.
  row.classList.toggle("is-done", todo.done);
  const check = row.querySelector(".todo-item__check");
  check.setAttribute("aria-pressed", String(todo.done));
  check.setAttribute("aria-label", t(todo.done ? "markActive" : "markDone", todo.text));
  renderProgress();
  announceTask(todo, row);
}

// A tick is a small burst; the tick that finishes the list is the big one.
function announceTask(todo, row) {
  if (!todo.done) {
    showToast(t("toastUndone"));
    return;
  }

  showToast(t("toastDone"));

  const anchor = row ? row.querySelector(".todo-item__check") : null;
  const box = (anchor || todoList).getBoundingClientRect();
  fireConfetti(box.left + box.width / 2, box.top + box.height / 2, 18, 130);

  if (todos.length > 0 && todos.every((item) => item.done)) {
    window.setTimeout(() => {
      fireConfetti(window.innerWidth / 2, window.innerHeight / 2, 90, 300);
      showToast(t("toastAllDone"));
    }, 170);
  }
}

function setFilter(next, enteringId) {
  filter = next === "active" || next === "done" ? next : "all";

  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  const active = filterButtons.find((button) => button.dataset.filter === filter);
  moveFilterThumb(Number(active ? active.dataset.index : 0) || 0);
  renderTodos(enteringId);
}

function showTodoError() {
  todoError.hidden = false;
  todoInput.setAttribute("aria-invalid", "true");
}

function hideTodoError() {
  todoError.hidden = true;
  todoInput.removeAttribute("aria-invalid");
}

function wireTodos() {
  // Add: the submit event also covers the Enter key inside the field.
  todoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = todoInput.value.trim();

    if (text === "") {
      showTodoError();
      todoInput.focus();
      return;
    }

    hideTodoError();
    addTodo(text);
    todoInput.value = "";
    syncTodoForm();
    todoInput.focus();
  });

  todoInput.addEventListener("input", () => {
    hideTodoError();
    syncTodoForm();
  });

  // One listener on the list handles the tick and the delete of every row.
  todoList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) {
      return;
    }
    const row = button.closest(".todo-item");
    const id = Number(row.dataset.id);

    if (button.dataset.action === "toggle") {
      toggleTodo(id, row);
    } else if (button.dataset.action === "delete") {
      deleteTodo(id, row);
    }
  });

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => setFilter(button.dataset.filter));
  });
}

/* ---------- 6b. Toasts ---------------------------------------------------- */

const toastHost = document.getElementById("toasts");
const TOAST_MS = 3000;
const TOAST_LEAVE_MS = 300;

function dismissToast(toast) {
  if (!toast || !toast.isConnected || toast.classList.contains("is-out")) {
    return;
  }
  toast.classList.add("is-out");
  window.setTimeout(() => toast.remove(), TOAST_LEAVE_MS);
}

// One toast, one timer, one slide. The wording comes from the dictionary, so a
// language switch needs no extra work here.
function showToast(message) {
  if (!toastHost || !message) {
    return null;
  }

  const toast = document.createElement("div");
  toast.className = "toast";

  const dot = document.createElement("span");
  dot.className = "toast__dot";
  dot.setAttribute("aria-hidden", "true");

  const text = document.createElement("span");
  text.className = "toast__text";
  text.textContent = message;

  toast.append(dot, text);
  toastHost.appendChild(toast);

  // Paint the hidden state first, or the slide has nothing to start from.
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => toast.classList.add("is-in"));
  });
  window.setTimeout(() => dismissToast(toast), TOAST_MS);
  return toast;
}

/* ---------- 6c. Confetti -------------------------------------------------- */

const confettiLayer = document.getElementById("confetti");
const CONFETTI_COLOURS = ["#c9a227", "#ecc95f", "#3c4d20", "#7ea04a", "#a37e2a"];

// A burst of chips from one point. Gold and green only, gone in a moment.
function fireConfetti(originX, originY, count, power) {
  if (!confettiLayer || !motionOn()) {
    return;
  }

  for (let index = 0; index < count; index += 1) {
    const bit = document.createElement("span");
    bit.className = "confetti__bit";

    const angle = Math.random() * Math.PI * 2;
    const distance = power * (0.35 + Math.random() * 0.95);
    const driftX = Math.cos(angle) * distance;
    const driftY = Math.sin(angle) * distance * 0.75 - power * 0.4;

    bit.style.left = originX + "px";
    bit.style.top = originY + "px";
    bit.style.setProperty("--dx", driftX.toFixed(1) + "px");
    bit.style.setProperty("--dy", driftY.toFixed(1) + "px");
    bit.style.setProperty("--rot", Math.round(Math.random() * 720 - 360) + "deg");
    bit.style.setProperty("--w", (5 + Math.random() * 5).toFixed(1) + "px");
    bit.style.setProperty("--h", (8 + Math.random() * 8).toFixed(1) + "px");
    bit.style.setProperty("--c", CONFETTI_COLOURS[index % CONFETTI_COLOURS.length]);
    bit.style.setProperty("--t", Math.round(850 + Math.random() * 450) + "ms");
    bit.style.setProperty("--delay", Math.round(Math.random() * 90) + "ms");

    confettiLayer.appendChild(bit);
    window.setTimeout(() => bit.remove(), 1900);
  }
}

/* ---------- 6d. Drag and drop -------------------------------------------- */

const DRAG_TAP_MS = 300;     // a touch has to rest this long before it drags
const DRAG_MOVE_PX = 6;      // a mouse has to travel this far before it drags

let dragState = null;

// Move every other row by the amount its layout position changed, so the list
// rearranges smoothly instead of jumping.
function flipRows(container, mutate) {
  const rows = Array.from(container.children);
  const before = new Map(rows.map((row) => [row, row.getBoundingClientRect().top]));

  mutate();

  rows.forEach((row) => {
    if (row === dragState.row) {
      return;
    }
    const start = before.get(row);
    if (start === undefined) {
      return;
    }
    const shift = start - row.getBoundingClientRect().top;
    if (!shift) {
      return;
    }
    row.style.transition = "none";
    row.style.transform = "translateY(" + shift + "px)";
    window.requestAnimationFrame(() => {
      row.style.transition = "";
      row.style.transform = "";
    });
  });
}

function beginDrag() {
  const state = dragState;
  if (!state || state.active) {
    return;
  }

  const rect = state.row.getBoundingClientRect();
  state.active = true;
  state.grabY = state.startY - rect.top;
  state.width = rect.width;
  state.left = rect.left;

  const placeholder = document.createElement("li");
  placeholder.className = "drag-placeholder";
  placeholder.style.height = rect.height + "px";
  state.placeholder = placeholder;

  state.row.parentNode.insertBefore(placeholder, state.row);
  state.row.classList.add("is-dragging");
  state.row.style.top = rect.top + "px";
  state.row.style.left = rect.left + "px";
  state.row.style.width = rect.width + "px";

  todoList.classList.add("is-sorting");
}

function moveDrag(event) {
  const state = dragState;
  if (!state || !state.active) {
    return;
  }

  state.row.style.top = event.clientY - state.grabY + "px";

  const siblings = Array.from(todoList.children).filter(
    (child) => child !== state.row && child !== state.placeholder
  );

  let target = null;
  for (const sibling of siblings) {
    const box = sibling.getBoundingClientRect();
    if (event.clientY < box.top + box.height / 2) {
      target = sibling;
      break;
    }
  }

  const current = state.placeholder;
  const alreadyThere = target ? current.nextElementSibling === target : current.nextElementSibling === null;
  if (alreadyThere) {
    return;
  }

  flipRows(todoList, () => {
    if (target) {
      todoList.insertBefore(current, target);
    } else {
      todoList.appendChild(current);
    }
  });
}

function endDrag() {
  const state = dragState;
  dragState = null;
  if (!state) {
    return;
  }

  window.clearTimeout(state.timer);

  if (!state.active) {
    return;
  }

  const placeholder = state.placeholder;
  const row = state.row;

  // Put the row back into the list where the slot sits, then take the slot away.
  placeholder.parentNode.insertBefore(row, placeholder);
  placeholder.remove();

  row.classList.remove("is-dragging");
  row.style.top = "";
  row.style.left = "";
  row.style.width = "";
  todoList.classList.remove("is-sorting");

  // The visible rows now carry the new order; fold it back into the full list so
  // a filtered view cannot lose the tasks it is hiding.
  const orderedIds = Array.from(todoList.children)
    .map((child) => Number(child.dataset.id))
    .filter((id) => Number.isFinite(id) && id > 0);

  if (!orderedIds.length) {
    return;
  }

  const byId = new Map(todos.map((todo) => [todo.id, todo]));
  const order = new Map(orderedIds.map((id, position) => [id, position]));
  const moved = todos.filter((todo) => order.has(todo.id)).map((todo) => todo.id).join(",");
  if (moved === orderedIds.join(",")) {
    return;
  }

  let cursor = 0;
  todos = todos.map((todo) => {
    if (!order.has(todo.id)) {
      return todo;
    }
    const next = byId.get(orderedIds[cursor]);
    cursor += 1;
    return next || todo;
  });

  saveTodos();
}

function onDragPointerDown(event) {
  if (event.button !== undefined && event.button !== 0) {
    return;
  }
  if (event.target.closest("button")) {
    return;
  }

  const row = event.target.closest(".todo-item");
  if (!row || !todoList.contains(row)) {
    return;
  }

  dragState = {
    row,
    startX: event.clientX,
    startY: event.clientY,
    active: false,
    timer: 0,
  };

  if (event.pointerType === "touch") {
    dragState.timer = window.setTimeout(() => {
      if (dragState && !dragState.active) {
        beginDrag();
      }
    }, DRAG_TAP_MS);
  }
}

function onDragPointerMove(event) {
  const state = dragState;
  if (!state) {
    return;
  }

  if (!state.active) {
    const travelled = Math.abs(event.clientX - state.startX) + Math.abs(event.clientY - state.startY);
    if (event.pointerType === "touch") {
      // A finger that moves before the hold is a scroll, not a drag.
      if (travelled > 10) {
        window.clearTimeout(state.timer);
        dragState = null;
      }
      return;
    }
    if (travelled > DRAG_MOVE_PX) {
      beginDrag();
    }
    return;
  }

  if (event.cancelable) {
    event.preventDefault();
  }
  moveDrag(event);
}

function wireDrag() {
  todoList.addEventListener("pointerdown", onDragPointerDown);
  window.addEventListener("pointermove", onDragPointerMove, { passive: false });
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);
  // While a touch drag is live the page must not scroll under the finger.
  document.addEventListener("touchmove", (event) => {
    if (dragState && dragState.active && event.cancelable) {
      event.preventDefault();
    }
  }, { passive: false });
}

/* ---------- 6e. The info note --------------------------------------------- */

// The glow stops for good the first time the note is opened, and stays gone
// after a reload because the fact is saved.
function markInfoSeen() {
  writeStorage(STORAGE_KEYS.infoSeen, true);
  if (infoToggle) {
    infoToggle.classList.add("is-seen");
  }
}

function openInfo() {
  if (!infoModal || !infoModal.hidden) {
    return;
  }

  infoModal.hidden = false;
  document.body.classList.add("has-modal");
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => infoModal.classList.add("is-open"));
  });
  markInfoSeen();
  window.setTimeout(() => {
    if (infoClose) {
      infoClose.focus();
    }
  }, 80);
}

function closeInfo() {
  if (!infoModal || infoModal.hidden) {
    return;
  }

  infoModal.classList.remove("is-open");
  document.body.classList.remove("has-modal");
  window.setTimeout(() => {
    infoModal.hidden = true;
  }, 300);

  if (infoToggle) {
    infoToggle.focus();
  }
}

function wireInfo() {
  if (!infoToggle || !infoModal) {
    return;
  }

  if (readStorage(STORAGE_KEYS.infoSeen, false) === true) {
    infoToggle.classList.add("is-seen");
  }

  infoToggle.addEventListener("click", openInfo);
  infoModal.addEventListener("click", (event) => {
    if (event.target.closest("[data-close]")) {
      closeInfo();
    }
  });
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !infoModal.hidden) {
      closeInfo();
    }
  });
}

/* ---------- 7. Intro ------------------------------------------------------ */

// The page opens on black: the robot, then the logo and the wordmark, then a
// fade to the page. Name the robot files here when they arrive; empty strings
// keep the logo-only reveal and request nothing.
const INTRO_ROBOT = {
  still: "",                    // a still image, used only if the clip fails
  poster: "img/robot-poster.png",
  video: "img/robot.mp4",
};

const INTRO_HOLD_MS = 2500;        // black before the fade starts, when there is no clip
const INTRO_FADE_MS = 650;         // the fade itself
const INTRO_VIDEO_CAP_MS = 12000;      // never sit on a stalled clip
const INTRO_DISSOLVE_MS = 1300;        // the clip's slow fade back to black
const INTRO_MARK_AFTER_CLIP_MS = 700;  // the wordmark's beat on the black

const introEl = document.getElementById("intro");
const introRobot = document.getElementById("intro-robot");
const introRobotStill = document.getElementById("intro-robot-still");
const introRobotVideo = document.getElementById("intro-robot-video");
let introTimer = 0;

// Show the robot if there is one. A missing or broken file leaves it hidden and
// the intro carries on with the logo, so the flow never depends on the asset.
function setupIntroRobot() {
  if (!introRobot) {
    return;
  }

  const hasStill = Boolean(INTRO_ROBOT.still);
  const hasVideo = Boolean(INTRO_ROBOT.video);
  if (!hasStill && !hasVideo) {
    return;
  }

  // Unhide first and let the browser paint the transparent layer, otherwise the
  // opacity transition has no starting frame to animate from.
  const fadeIn = () => {
    if (introRobot.classList.contains("is-ready")) {
      return;
    }
    introRobot.hidden = false;
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => introRobot.classList.add("is-ready"));
    });
  };

  const revealVideo = fadeIn;

  const reveal = (element) => {
    introRobotStill.hidden = element !== introRobotStill;
    introRobotVideo.hidden = element !== introRobotVideo;
    introEl.classList.add("has-robot");
    fadeIn();
  };

  const tryStill = () => {
    if (!hasStill) {
      return;
    }
    introRobotStill.addEventListener("load", () => reveal(introRobotStill), { once: true });
    introRobotStill.addEventListener("error", () => {
      introRobotStill.hidden = true;
    }, { once: true });
    introRobotStill.src = INTRO_ROBOT.still;
  };

  if (hasVideo) {
    // The clip is the intro. It plays once, then the mark takes the black and
    // the page fades in behind it.
    introEl.classList.add("is-video");
    if (INTRO_ROBOT.poster) {
      introRobotVideo.poster = INTRO_ROBOT.poster;
    }
    introRobotVideo.hidden = false;
    introRobotVideo.addEventListener("loadeddata", revealVideo, { once: true });
    introRobotVideo.addEventListener("playing", revealVideo, { once: true });
    introRobotVideo.addEventListener("ended", () => {
      // The last frame dissolves to black first, then the mark comes up.
      introEl.classList.add("clip-done");
      window.setTimeout(() => introEl.classList.add("mark-shown"), INTRO_DISSOLVE_MS);
      holdIntro(INTRO_DISSOLVE_MS + INTRO_MARK_AFTER_CLIP_MS);
    });
    introRobotVideo.addEventListener("error", () => {
      // A missing or unplayable clip must not strand the visitor on black.
      introRobotVideo.hidden = true;
      introEl.classList.remove("is-video");
      tryStill();
      holdIntro(INTRO_HOLD_MS);
    }, { once: true });

    introRobotVideo.src = INTRO_ROBOT.video;
    introRobotVideo.load();
    const started = introRobotVideo.play();
    if (started && started.catch) {
      started.catch(() => {
        // Autoplay refused: fall back to the still, or to the plain mark.
        introRobotVideo.hidden = true;
        introEl.classList.remove("is-video");
        tryStill();
        holdIntro(INTRO_HOLD_MS);
      });
    }
    window.setTimeout(revealVideo, 1500);
    holdIntro(INTRO_VIDEO_CAP_MS);
    return;
  }

  tryStill();
}

// One timer decides when the black goes, whatever set it.
function holdIntro(ms) {
  window.clearTimeout(introTimer);
  introTimer = window.setTimeout(endIntro, ms);
}

// Fade the black away, or drop it at once when motion is off. Either way the
// page is fully interactive the moment the overlay is gone.
function endIntro() {
  if (!introEl || introEl.classList.contains("is-leaving") || introEl.classList.contains("is-gone")) {
    return;
  }

  window.clearTimeout(introTimer);
  introEl.classList.add("is-leaving");
  window.removeEventListener("keydown", endIntro);
  window.removeEventListener("pointerdown", endIntro);
  introEl.removeEventListener("click", endIntro);

  if (!motionOn()) {
    introEl.classList.add("is-gone");
    return;
  }

  introTimer = window.setTimeout(() => introEl.classList.add("is-gone"), INTRO_FADE_MS);
}

function initIntro() {
  if (!introEl) {
    return;
  }

  // Reduced motion: no black screen and no clip, the page is simply there.
  if (!motionOn()) {
    introEl.classList.add("is-gone");
    return;
  }

  setupIntroRobot();
  introEl.addEventListener("click", endIntro);
  window.addEventListener("pointerdown", endIntro, { passive: true });
  window.addEventListener("keydown", endIntro);
  if (!introTimer) {
    holdIntro(INTRO_HOLD_MS);
  }
}

/* ---------- 8. Start ----------------------------------------------------- */

function init() {
  initIntro();
  loadCounter();
  loadTodos();

  // A first visit opens dark and Arabic; a saved choice always wins.
  applyTheme(getSavedTheme() || "dark");
  applyLanguage(getSavedLanguage() || "ar");

  renderCounter(false);
  wireCounter();
  wireTodos();
  wireDrag();
  wireInfo();
  syncTodoForm();
  moveFilterThumb(0);

  themeToggle.addEventListener("click", toggleTheme);
  langToggle.addEventListener("click", toggleLanguage);

}

init();
