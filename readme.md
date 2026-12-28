# NEXUS – Intelligent Playback Control

**A smarter way to control your YouTube playback.**

NEXUS is a lightweight browser extension designed to make YouTube playback more intelligent by automatically managing video playback based on user activity and browser focus.

It automatically pauses YouTube videos when the user switches to another tab or application and resumes playback when the user returns.

With a simple popup interface, users can enable or disable intelligent playback control whenever they want.

---

## ✨ Features

- **Automatic Pause:** Automatically pauses YouTube videos when the browser tab loses visibility or the browser window loses focus.
- **Automatic Resume:** Resumes video playback when the user returns to the YouTube tab and browser window.
- **User-Controlled Toggle:** Enable or disable intelligent playback control through the extension popup.
- **Persistent Settings:** Remembers the user's ON/OFF preference using browser local storage, even after restarting the browser.
- **Lightweight:** Designed to operate without unnecessary background processes.
- **Simple Interface:** Minimal popup interface for quick and convenient control.
- **Privacy Focused:** Playback management is performed locally within the browser.

---

## 🎯 Why NEXUS?

We often switch between multiple browser tabs, applications, and tasks while watching YouTube.

Sometimes, a video continues playing in the background even when we are no longer watching it.

NEXUS solves this problem by intelligently managing playback according to browser activity.

Whether you're studying, working, browsing, or multitasking, NEXUS helps you maintain control over your YouTube experience.

---

## ⚙️ How It Works

NEXUS uses browser visibility and window focus events to monitor whether the user is actively viewing YouTube.

**Playback workflow:**

1. The user opens a YouTube video.
2. NEXUS monitors the visibility and focus state of the browser.
3. When the user switches to another tab or application, the video is automatically paused.
4. When the user returns to YouTube and the browser regains focus, playback resumes.
5. The feature operates only when intelligent playback control is enabled.

The extension uses browser APIs and JavaScript event listeners to manage this functionality.

---

## 🖥️ User Interface

NEXUS provides a popup interface that allows users to control intelligent playback functionality.

**Available control:**

- ON – Enables automatic pause and resume functionality.
- OFF – Disables automatic playback management.

The selected preference is stored locally so that the extension remembers the user's choice.

---

## 🏗️ Project Architecture

The project follows a lightweight browser extension architecture based on Manifest V3.

```text
NEXUS/
│
├── manifest.json
│
├── content.js
│
├── popup.html
├── popup.css
├── popup.js
│
├── icons/
│   └── nexus.png
│
└── README.md
```

### File Responsibilities

| File | Description |
|---|---|
| `manifest.json` | Defines extension metadata, permissions, browser configuration, and content script registration. |
| `content.js` | Handles YouTube playback control and monitors tab visibility and browser focus events. |
| `popup.html` | Defines the extension popup structure. |
| `popup.css` | Provides styling for the popup interface. |
| `popup.js` | Handles popup interactions and manages the playback control toggle and saved preference. |
| `icons/nexus.png` | Contains the extension icon. |
| `README.md` | Project documentation. |

---

## 🛠️ Technologies Used

- **JavaScript (ES6+)** – Core functionality and playback management.
- **HTML5** – Popup interface structure.
- **CSS3** – Popup styling.
- **Chrome Extension APIs** – Browser extension functionality.
- **Manifest V3** – Modern browser extension architecture.
- **Browser Storage API** – Persistent user preferences.
- **YouTube** – Target video platform.

---

## 🔐 Permissions

NEXUS requests the following permission:

| Permission | Purpose |
|---|---|
| `storage` | Stores the user's playback control preference locally. |

**Website Access:**

The extension is configured to run on:

`https://www.youtube.com/*`

This allows NEXUS to monitor playback-related browser events and control YouTube video playback.

---

## 🚀 Installation

### Option 1: Install from Microsoft Edge Add-ons

1. Visit the Microsoft Edge Add-ons marketplace.
2. Search for **NEXUS – Intelligent Playback Control**.
3. Open the extension listing.
4. Click **Get** to install the extension.
5. Pin NEXUS to your browser toolbar for easy access.

*Marketplace availability depends on approval and publication.*

### Option 2: Install Manually (Developer Mode)

1. Clone this repository:

```bash
git clone https://github.com/sartikmj/Youtube-Play-Pause-Extension.git
```

2. Open Microsoft Edge.

3. Navigate to:

```text
edge://extensions/
```

4. Enable **Developer mode**.

5. Click **Load unpacked**.

6. Select the NEXUS project folder containing `manifest.json`.

7. The extension will appear in your browser.

8. Pin the extension to your toolbar.

**Note:** The same unpacked-extension workflow can be used with compatible Chromium-based browsers.

---

## 🧑‍💻 Development Setup

To contribute or modify NEXUS:

1. Clone the repository.
2. Open the project folder in your preferred code editor.
3. Make changes to the relevant HTML, CSS, or JavaScript files.
4. Open the browser's extension management page.
5. Reload the extension after making changes.
6. Test the functionality on YouTube.

No build tools or additional dependencies are currently required.

---

## 🧪 Testing

The following scenarios should be tested:

| Test Scenario | Expected Behaviour |
|---|---|
| Open a YouTube video | Video plays normally. |
| Switch to another browser tab | Video pauses automatically. |
| Return to the YouTube tab | Video resumes if the browser window is focused. |
| Minimize or switch away from the browser | Video pauses. |
| Return to the browser | Video resumes when the YouTube tab is active. |
| Disable NEXUS | Automatic playback control stops. |
| Enable NEXUS again | Automatic playback control becomes active. |
| Restart the browser | Previously saved ON/OFF preference is retained. |

---

## 🔒 Privacy

NEXUS is designed with simplicity and privacy in mind.

- Playback management happens locally in the browser.
- The extension uses browser storage for its settings.
- No user account is required.
- No separate backend server is required for playback control.

NEXUS does not need access to unrelated websites for its core functionality.

---

## 🗺️ Roadmap

NEXUS is an evolving project. Future improvements may include:

- [x] Automatic YouTube video pause when switching tabs.
- [x] Automatic playback resume when returning to YouTube.
- [x] Popup interface.
- [x] ON/OFF playback control.
- [x] Persistent user preferences.
- [ ] Enhanced playback state management.
- [ ] Improved handling of multiple YouTube tabs.
- [ ] Advanced user customization.
- [ ] Additional browser support.
- [ ] More intelligent playback controls.

---

## 🤝 Contributing

Contributions, suggestions, and feature requests are welcome!

If you have an idea that could improve NEXUS:

1. Fork the repository.
2. Create a new feature branch.
3. Implement your changes.
4. Test the extension.
5. Submit a Pull Request.

For major changes, consider opening an issue first to discuss the proposed improvement.

---

## 📄 License

This project is licensed under the **MIT License**.

You are free to use, modify, and distribute this project in accordance with the license terms.

See the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Sartik**

Software Developer | Computer Science Engineering

GitHub: [@sartikmj](https://github.com/sartikmj)

---

## ⭐ Support the Project

If you find NEXUS useful, consider giving this repository a ⭐ on GitHub.

Your support helps motivate further development and improvements.

**NEXUS – Intelligent Playback Control**

*Stay focused. Let NEXUS handle the playback.*