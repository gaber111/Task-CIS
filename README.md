<div align="center">

<img src="img/logo.png" alt="Task CIS Team Logo" width="104">

# Task CIS Team

**A Counter and To-Do List in One Place.**

A responsive single-page application featuring task management, an interactive counter, dark and light themes, and full Arabic and English support — built with HTML5, CSS3, and Vanilla JavaScript.

<br>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![No Dependencies](https://img.shields.io/badge/Dependencies-None-2f7d5b?style=flat-square)
![Responsive](https://img.shields.io/badge/Layout-Responsive-8a6d1f?style=flat-square)
![Arabic & English](https://img.shields.io/badge/Language-Arabic%20%2B%20English-3c4d20?style=flat-square)

<br>

**[🚀 Live Demo](https://gaber111.github.io/Task-CIS/)**

</div>

---

## 📑 Table of Contents

- [About](#-about)
- [Screenshots](#-screenshots)
- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [How It Works](#-how-it-works)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Technical Notes](#-technical-notes)
- [Author](#-author)

---

## 🧭 About

Task CIS Team started as a course assignment for the CIS Team. I decided to take the original requirements further and develop a more complete and polished application.

The project combines two practical tools — a counter and a task manager — into a single-page interface with an integrated theme and language system.

Beyond the core functionality, additional attention was given to animations, user interactions, accessibility, and persistent settings to create a consistent experience across desktop and mobile devices.

**Built entirely with HTML5, CSS3, and Vanilla JavaScript. No frameworks, package managers, or build tools required.**

---

## 📸 Screenshots

### Desktop — Dark Theme / Arabic

<img src="img/desktop-dark-ar.png" alt="Desktop Dark Theme Arabic" width="100%">

### Desktop — Light Theme / English

<img src="img/desktop-light-en.png" alt="Desktop Light Theme English" width="100%">

### Mobile — Dark Theme / Arabic

<div align="center">
<img src="img/phone-dark-ar.png" alt="Mobile Dark Theme Arabic" width="300">
</div>

---

## ✨ Features

### 1. Interactive Counter

| Feature | Description |
|:---|:---|
| Increment & Decrement | Increase or decrease the counter value. |
| Reset | Reset the counter to zero. |
| Minimum Value | The counter never goes below zero. |
| Unlimited Maximum | No predefined upper limit. |
| Animated Numbers | Digits roll smoothly when the value changes. |
| Smart Controls | The decrement button disables itself at zero. |

### 2. Task Management

| Feature | Description |
|:---|:---|
| Add Tasks | Create tasks directly from the input field. |
| Complete Tasks | Mark tasks as completed. |
| Delete Tasks | Remove tasks from the list. |
| Task Filters | Switch between All, Active, and Done. |
| Sliding Indicator | An animated indicator follows the selected filter. |
| Progress Tracking | A progress bar displays task completion. |
| Task Counter | Displays completed and remaining tasks. |
| Drag & Drop | Rearrange tasks using a mouse or touch interaction. |
| Persistent Ordering | Automatically saves the updated task order. |
| Local Storage | Tasks remain available after refreshing the page. |

### 3. Theme & Language System

**Dark & Light Themes**

- Switch between dark and light appearances.
- Circular transitions originating from the theme button.
- Uses the browser's View Transitions API where supported.
- Provides a fallback for unsupported browsers.
- Automatically saves the selected theme.
- Applies saved preferences before the initial page rendering to prevent flashing.

**Arabic & English Support**

- Switch between Arabic and English.
- Automatic RTL and LTR layout direction.
- Language-specific typography.
- Translates interface elements, buttons, messages, and notifications.
- Animated transitions between languages.
- Saves the selected language between visits.
- Restores the correct language and direction when reopening the application.

### 4. Animations & User Feedback

| Feature | Description |
|:---|:---|
| Toast Notifications | Notifications for task creation, completion, and deletion. |
| Confetti Effects | Gold and green confetti when completing tasks. |
| Completion Celebration | A larger celebration when all tasks are completed. |
| Intro Animation | An opening sequence featuring the team logo and introductory visuals. |
| Skip Intro | Skip the introduction using a click or keyboard input. |
| Information Button | Opens a dedicated project information panel. |
| Pulsing Glow | The information button glows until opened for the first time. |
| Reduced Motion | Respects system-level motion preferences. |

### 5. Layout & Accessibility

- Responsive layouts for desktop and mobile devices.
- Optimized layouts for different screen sizes.
- Keyboard navigation support.
- Visible focus indicators.
- Appropriate ARIA attributes for interactive controls.
- Live regions for counter updates, task changes, and notifications.
- Information dialog supports closing with Escape.
- Focus returns to the button that opened the dialog.

---

## 🧱 Technology Stack

| Layer | Technology |
|:---|:---|
| Structure | HTML5 |
| Styling | CSS3 & CSS Custom Properties |
| Application Logic | Vanilla JavaScript |
| Persistent Storage | Browser Local Storage |
| Theme Transitions | View Transitions API |
| Drag & Drop | Native Browser APIs |
| Animations | CSS Animations & JavaScript |
| Arabic Typography | Amiri |
| English Typography | Inter |
| Branding Typography | Cinzel |

**External Dependencies: None.**

Google Fonts are used for typography. If the fonts cannot be loaded, the application falls back to system fonts and remains functional.

---

## 🗂 Project Structure

```text
Task-CIS/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── img/
    ├── favicon.png
    ├── logo.png
    ├── robot-poster.png
    ├── robot.mp4
    ├── desktop-dark-ar.png
    ├── desktop-light-en.png
    └── phone-dark-ar.png
```

### Main Files

| File | Description |
|:---|:---|
| `index.html` | Application structure, interface, intro, and information dialog. |
| `style.css` | Visual design, themes, responsive layouts, and animations. |
| `script.js` | Counter, task management, filtering, drag and drop, themes, languages, and storage. |
| `img/` | Logo, favicon, intro video and poster, and the screenshots used in this README. |

---

## 🧩 How It Works

Three small pieces of `script.js` carry most of the behaviour. They are worth reading if you want to see how the app stays simple without a framework.

### 1. The counter has a floor, not a ceiling

`COUNTER_MIN` is the only limit. The decrement button disables itself at zero, and every change is clamped before it is drawn and saved:

```javascript
const COUNTER_MIN = 0; // a floor, not a ceiling: the number has no upper limit

function changeCounter(step) {
  counter = Math.max(COUNTER_MIN, counter + step);
  renderCounter(true);
  writeStorage(STORAGE_KEYS.counter, counter);
}

function renderCounter(animate) {
  counterDecrease.disabled = counter <= COUNTER_MIN; // the floor is the only limit
  // ...
}
```

### 2. Storage never breaks the page

Every read and write goes through two helpers that swallow failures. A browser in private mode, a full quota, or corrupted JSON falls back to the default state instead of throwing:

```javascript
function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
}
```

All five keys share the `taskCsTeam.*` namespace, so clearing site data resets the app cleanly.

### 3. The theme change is animated only when it can be

The circular reveal uses the View Transitions API. The click position becomes the origin, and browsers without the API (or users who asked for reduced motion) get an instant switch:

```javascript
if (!motionOn() || typeof document.startViewTransition !== "function") {
  changeTheme();
  return;
}

document.startViewTransition(() => {
  changeTheme();
});
```

---

## ▶️ Getting Started

No installation, package manager, or build process is required.

### Option 1 — Open Directly

Clone the repository:

```bash
git clone https://github.com/gaber111/Task-CIS.git
```

Navigate to the project folder:

```bash
cd Task-CIS
```

Open `index.html` in your browser.

### Option 2 — Run Using a Local Server

Using Python:

```bash
python3 -m http.server 8000
```

Open your browser and visit:

```text
http://localhost:8000
```

---

## 📝 Technical Notes

- All application data is stored locally using `localStorage`.
- No backend or external database is required.
- Task data is not transmitted to an external server.
- Theme, language, counter value, tasks, task ordering, and information-dialog state are persisted locally.
- Application settings use the `taskCsTeam.*` storage key namespace.
- Clearing browser site data restores the default application state.
- Default settings: Dark Theme, Arabic Language, and an empty task list.
- The introductory video and poster are optional.
- If introductory media is unavailable, the application falls back to displaying the team logo.
- The application remains usable when external fonts are unavailable.

---

## 👤 Author

<div align="center">

<img src="img/logo.png" alt="Ahmed Gaber" width="80">

### Ahmed Gaber

**Computer Science Student**

Faculty of Computers and Information  
Mansoura University — Egypt

<br>

[![GitHub](https://img.shields.io/badge/GitHub-gaber111-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/gaber111)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Ahmed%20Gaber-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ahmed-gaber-0424bb344)
[![Email](https://img.shields.io/badge/Email-ahmed.kh.gaber%40gmail.com-D14836?style=flat-square&logo=gmail&logoColor=white)](mailto:ahmed.kh.gaber@gmail.com)

</div>

---

<div align="center">

### Built with attention to detail.

**Designed & Developed by Ahmed Gaber**

*Task CIS Team*

</div>
