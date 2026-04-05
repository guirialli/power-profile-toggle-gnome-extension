# Power Profile Toggle - GNOME Extension

A GNOME Shell extension that cycles through power profiles (`power-saver`, `balanced`, `performance`) using a keyboard shortcut (default: `FN+Q` / `XF86Launch1`).

## Project Overview
- **Type:** GNOME Shell Extension (ESM).
- **Compatibility:** GNOME Shell 45, 46, 47, 48, 49.
- **Technology:** JavaScript (GJS), DBus, GLib/GObject.
- **Dependencies:** `power-profiles-daemon` (PPD) must be installed and running on the system.

## Architecture
- **DBus Integration:** Communicates with `net.hadess.PowerProfiles` on the system bus to get/set the `ActiveProfile` property.
- **Keybindings:** Uses `Main.wm.addKeybinding` with a custom GSettings schema.
- **UI/UX:** 
  - Displays a native notification (banner) at the top center of the screen (below the GNOME bar) showing the current profile.
  - Displays a native On-Screen Display (OSD) as a quick visual confirmation.
- **ESM:** Follows the modern ECMAScript Modules (ESM) standard required by GNOME 45+.

## Key Files
- `extension.js`: Main entry point, handles DBus proxy and keybinding registration.
- `metadata.json`: Extension metadata and version compatibility.
- `prefs.js`: User interface for customizing the shortcut (via `Adw` and `Gtk`).
- `schemas/`: Contains the GSettings XML schema for the extension settings.
- `Makefile`: Build and installation automation.

## Building and Running

### Prerequisites
- `glib2` (for `glib-compile-schemas`).
- `power-profiles-daemon`.

### Commands
- **Build schemas:**
  ```bash
  make build
  ```
- **Install locally:**
  ```bash
  make install
  ```
  *(Installs to `~/.local/share/gnome-shell/extensions/power-profile-toggle@com.gituhub.guirialli`)*

- **Clean build artifacts:**
  ```bash
  make clean
  ```

- **Enable extension:**
  ```bash
  gnome-extensions enable power-profile-toggle@com.gituhub.guirialli
  ```

## Troubleshooting & Findings

### NixOS and Wayland Limitations
- **Shell Restart:** On Wayland, the `Alt+F2, r` command does not restart the shell. A logout and login is necessary for GNOME Shell to reload ESM modules and new GSettings schemas installed locally.
- **GSettings Schemas:** On NixOS systems, GNOME may fail to locate schemas installed in `~/.local`. Therefore, the extension uses `Gio.SettingsSchemaSource.new_from_directory` to load the schema directly from the extension folder.

### Keybindings
- **Shortcut Selection:** The original `FN+Q` (`XF86Launch1`) shortcut can be inconsistent across different hardware. The default shortcut was changed to **`<Super>y`** (Windows + Y) for better compatibility.
- **Action Modes:** Using `Shell.ActionMode.ALL` ensures the shortcut works even in the Overview mode.

### Verification
- **Monitor DBus changes:**
  ```bash
  gdbus monitor --system --dest net.hadess.PowerProfiles --object-path /net/hadess/PowerProfiles
  ```
- **Check logs:**
  ```bash
  journalctl -f -o cat _COMM=gnome-shell
  ```
  *(Note: On NixOS, it might be necessary to search for the full gnome-shell binary in the journal)*

## Development Conventions
- **ESM Imports:** Use `gi://` for libraries and `resource:///` for Shell modules.
- **Class-based:** Follow the `Extension` and `ExtensionPreferences` class structure.
- **Surgical Updates:** When modifying `extension.js`, ensure proper cleanup in the `disable()` method to avoid memory leaks or orphaned keybindings.
- **Naming:** Use PascalCase for classes and camelCase for methods/variables.
