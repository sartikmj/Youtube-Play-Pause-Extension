# YouTube Auto Pause & Play

A lightweight browser extension that automatically pauses YouTube videos when the user switches to another browser tab or application and resumes playback when they return.

Built using JavaScript and Chrome Extension Manifest V3.

## 🚀 Features

- **Automatic Pause:** Automatically pauses YouTube videos when the browser tab becomes hidden or loses focus.
- **Automatic Resume:** Resumes video playback when the user returns to the YouTube tab.
- **Playback State Preservation:** Remembers whether the video was playing before the extension paused it, preventing unwanted autoplay of manually paused videos.
- **Dynamic Video Detection:** Uses MutationObserver to detect dynamically added or replaced video elements.
- **Lightweight:** No external libraries or frameworks required.
- **Cross-Browser Compatibility:** Designed for Chromium-based browsers, including Google Chrome and Microsoft Edge.

## 🛠️ Technologies Used

- **JavaScript (ES6):** Core programming logic and event handling.
- **HTML DOM API:** Accessing and interacting with YouTube's webpage elements.
- **HTML5 Video API:** Controlling video playback using `play()` and `pause()`.
- **Chrome Extensions API (Manifest V3):** Extension configuration and content script injection.
- **MutationObserver:** Monitoring DOM changes and detecting dynamically replaced video elements.
- **Browser Events:** Using `visibilitychange`, `blur`, and `focus` to detect changes in browser activity.

## 📂 Project Structure

```text
youtube-auto-pause/
│
├── manifest.json
├── content.js
└── README.md
```

### File Description

**1. manifest.json**

Defines the extension configuration, including its name, version, description, and content script settings.

**2. content.js**

Contains the main functionality of the extension, including:

- Detecting YouTube video elements.
- Monitoring browser tab visibility and window focus.
- Automatically pausing and resuming video playback.
- Tracking playback state.
- Detecting dynamically replaced video elements using MutationObserver.

## ⚙️ How It Works

The extension uses browser events to determine whether the YouTube page is currently active.

### 1. Detecting Browser Activity

It listens for three events:

- `visibilitychange`: Detects when the YouTube tab becomes visible or hidden.
- `blur`: Detects when the browser window loses focus.
- `focus`: Detects when the browser window regains focus.

### 2. Playback Decision

The extension evaluates two conditions:

```javascript
const shouldPause =
    document.visibilityState === "hidden" ||
    !document.hasFocus();
```

If either condition is true, the extension attempts to pause the video.

### 3. Managing Playback State

Two variables maintain playback state:

- `wasPlaying`: Tracks whether the video was playing before being paused.
- `pausedByExtension`: Tracks whether the extension was responsible for pausing the video.

This helps prevent unwanted automatic playback when the user has manually paused a video.

### 4. Dynamic Video Detection

YouTube is a Single Page Application (SPA), meaning it can navigate between videos without completely reloading the webpage.

The extension uses `MutationObserver` to monitor DOM changes and detect when the video element is replaced.

## 📥 Installation

### Install in Google Chrome

1. Download or clone this repository.
2. Open Chrome and navigate to `chrome://extensions`.
3. Enable Developer Mode.
4. Click **Load unpacked**.
5. Select the project folder.
6. Open YouTube and start watching a video.

### Install in Microsoft Edge

1. Open Microsoft Edge.
2. Navigate to `edge://extensions`.
3. Enable Developer Mode.
4. Click **Load unpacked**.
5. Select the project folder.
6. Open YouTube and test the extension.

## 🧪 Expected Behaviour

| User Action | Extension Behaviour |
|---|---|
| Switch to another browser tab | Pauses video |
| Switch to another application | Pauses video |
| Return to YouTube | Resumes video if extension paused it |
| Manually pause video | Keeps video paused |
| Navigate to another YouTube video | Detects the new video element |

## 🔮 Future Improvements

- Add a popup interface with an Enable/Disable toggle.
- Add user-configurable playback preferences.
- Improve handling of manual playback changes while the page is inactive.
- Improve handling of rapid tab and window switching.
- Add support for multiple video elements and embedded YouTube players.
- Add automated testing for playback and browser events.

## 🎯 Learning Outcomes

This project helped explore practical browser extension development and understand:

- Chrome Extension Manifest V3 architecture.
- JavaScript event-driven programming.
- DOM manipulation and element selection.
- HTML5 Video API.
- JavaScript Promises and asynchronous operations.
- MutationObserver and dynamic DOM updates.
- Browser tab visibility and window focus management.

## 📄 License

This project is open-source and available under the MIT License.

---

**Developed as a hands-on project to explore JavaScript and browser extension development.**