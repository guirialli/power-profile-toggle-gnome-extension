# Power Profile Toggle - GNOME Shell Extension

[![GNOME Shell Version](https://img.shields.io/badge/GNOME%20Shell-45%20--%2049-blue.svg)](https://extensions.gnome.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A lightweight GNOME Shell extension that allows you to cycle through your system's power profiles (`power-saver`, `balanced`, `performance`) using a customizable keyboard shortcut.

Project URL: [https://github.com/guirialli/power-profile-toggle-gnome-extension](https://github.com/guirialli/power-profile-toggle-gnome-extension)

## Features

- **Quick Cycling:** Seamlessly switch between `power-saver`, `balanced`, and `performance` profiles.
- **Visual Feedback:** 
  - Displays a native **On-Screen Display (OSD)** for immediate confirmation.
  - Shows a native **Notification Banner** at the top center of the screen with the active profile name.
- **Modern Architecture:** Built using the latest **ESM (ECMAScript Modules)** standard required for GNOME 45+.
- **Low Overhead:** Communicates directly with `power-profiles-daemon` via DBus.

## Compatibility

- **GNOME Shell:** 45, 46, 47, 48, 49.
- **System Dependency:** Requires `power-profiles-daemon` (PPD) installed and running.

## Installation

### Prerequisites

Ensure you have `glib2` (for compiling schemas) and `power-profiles-daemon` installed on your system.

### Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/guirialli/power-profile-toggle-gnome-extension.git
   cd power-profile-toggle-gnome-extension
   ```

2. **Install locally:**
   ```bash
   make && make install
   ```
   *This will compile the settings schemas and copy the files to `~/.local/share/gnome-shell/extensions/`.*

3. **Restart GNOME Shell:**
   - **X11:** Press `Alt + F2`, type `r`, and hit `Enter`.
   - **Wayland:** Log out and log back in (required for loading new ESM modules and schemas).

4. **Enable the extension:**
   ```bash
   gnome-extensions enable power-profile-toggle@com.gituhub.guirialli
   ```
   Alternatively, use the **Extensions** or **Extension Manager** app.

## Usage

### Default Shortcut
The default keybinding is **`<Super>y`** (Windows + Y). 

You can customize this shortcut in the extension's settings via the **Extensions** app or **Extension Manager**.

## Troubleshooting

### NixOS Users
In NixOS, GNOME might struggle to find schemas installed in `~/.local`. This extension includes logic to load the schema directly from its directory, but you may still need to log out and log back in for the changes to take effect.

### Monitor DBus Changes
If the profiles are not switching, you can monitor the DBus signals manually:
```bash
gdbus monitor --system --dest net.hadess.PowerProfiles --object-path /net/hadess/PowerProfiles
```

### View Logs
To debug issues, check the system logs:
```bash
journalctl -f -o cat _COMM=gnome-shell
```

## License

This project is licensed under the MIT License.
