# LibreChat Desktop Client

[![Version](https://img.shields.io/github/v/release/umzcio/librechat-client?color=blue)](https://github.com/umzcio/librechat-client/releases)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/platform-macOS%20%7C%20Windows-lightgrey.svg)](https://github.com/umzcio/librechat-client/releases)
[![Electron](https://img.shields.io/badge/Electron-28-47848f.svg)](https://www.electronjs.org/)

Desktop wrapper for LibreChat, providing a native desktop experience with persistent sessions. Works with any LibreChat instance - cloud-hosted or self-hosted.

## Features

- 🖥️ **Native Desktop Experience** - Built with Electron for macOS and Windows
- 🔐 **Persistent Sessions** - Login sessions saved automatically, no repeated authentication
- 🔔 **Auto-Update Notifications** - Automatic update checks with GitHub Releases integration
- 💾 **Window State Persistence** - Remembers window size and position
- 🎨 **Beautiful Custom Dialogs** - Professional About and Update dialogs
- 🔒 **Security First** - Context isolation, disabled node integration, secure session storage
- ⌨️ **Keyboard Shortcuts** - Quick access to all features via familiar shortcuts

## Quick Start

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the app:
```bash
npm start
```

## Development

### Running the App
```bash
npm start
```

### Building for Distribution

Build for both macOS and Windows:
```bash
npm run build
```

Build for macOS only:
```bash
npm run build:mac
```

Build for Windows only:
```bash
npm run build:win
```

Built applications will be in the `dist/` folder.

## Usage

### Keyboard Shortcuts

- `Cmd/Ctrl+R` - Reload page
- `Cmd/Ctrl+Q` - Quit application
- `Cmd/Ctrl+Shift+D` - Toggle Developer Tools

### Login Sessions

- Login sessions are automatically saved and persist between app launches
- Cookies are stored securely in the app's user data directory
- No need to log in again when reopening the app

## Project Structure

```
librechat-client/
├── package.json          # Dependencies and build config
├── main.js              # Main Electron process
├── preload.js           # Preload script for security
├── dialog-preload.js    # Preload script for dialogs
├── assets/
│   ├── icon.png         # Base icon (1024x1024)
│   ├── icon.icns        # macOS icon
│   ├── icon.ico         # Windows icon
│   └── icon.svg         # Original SVG icon
├── renderer/
│   ├── about.html         # About dialog
│   ├── update-dialog.html # Update notifications
│   └── error.html         # Error page
├── build/
│   ├── entitlements.mac.plist # macOS entitlements
│   └── dmg-background/
│       └── background.png # DMG installer background
└── README.md            # This file
```

## Technical Details

### Built With
- [Electron](https://www.electronjs.org/) - Desktop app framework
- [electron-store](https://github.com/sindresorhus/electron-store) - Settings persistence
- [electron-builder](https://www.electron.build/) - Build and packaging
- [electron-updater](https://www.electron.build/auto-update) - Auto-update functionality

### Security Features
- Context isolation enabled
- Node integration disabled
- Secure session storage
- External links open in default browser

### Data Storage
- Settings stored in: `~/Library/Application Support/librechat-client` (macOS)
- Settings stored in: `%APPDATA%/librechat-client` (Windows)
- Includes: window bounds, session cookies

## Distribution

### macOS Installation
1. Download the DMG file
2. Open the DMG
3. Drag "LibreChat" to Applications folder
4. **Right-click** the app and choose "Open" the first time (to bypass Gatekeeper)
5. Click "Open" in the security dialog

### Windows Installation
1. Download the installer `.exe` file
2. Run the installer
3. Follow installation prompts (may need to allow in SmartScreen)
4. Launch from Start Menu or Desktop shortcut

## Troubleshooting

### App won't open on macOS
- Go to System Preferences → Security & Privacy
- Click "Open Anyway" if the app was blocked

### Lost login session
- Try logging in again - the session will be saved automatically

### Need to clear all data
- Close the app
- Delete the settings folder:
  - macOS: `~/Library/Application Support/librechat-client`
  - Windows: `%APPDATA%/librechat-client`

## License

MIT

## Acknowledgments

Built for [LibreChat](https://librechat.ai) - A free and open-source AI chat interface.

## Support

For issues or questions, please open an issue on GitHub.
