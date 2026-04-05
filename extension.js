import Gio from "gi://Gio";
import GLib from "gi://GLib";
import Shell from "gi://Shell";
import Meta from "gi://Meta";
import * as Main from "resource:///org/gnome/shell/ui/main.js";
import { Extension } from "resource:///org/gnome/shell/extensions/extension.js";

const BUS_NAME = "net.hadess.PowerProfiles";
const OBJECT_PATH = "/net/hadess/PowerProfiles";

const PowerProfilesProxyWrapper = Gio.DBusProxy.makeProxyWrapper(`
<node>
  <interface name="net.hadess.PowerProfiles">
    <property name="ActiveProfile" type="s" access="readwrite"/>
    <property name="Profiles" type="aa{sv}" access="read"/>
  </interface>
</node>
`);

class Profile {
  /**
   *
   * @param {string} profile
   */
  constructor(profile) {
    let label = "Balanced";
    let icon = "power-profile-balanced-symbolic";

    if (profile === "power-saver") {
      label = "Power Saver";
      icon = "power-profile-power-saver-symbolic";
    } else if (profile === "performance") {
      label = "Performance";
      icon = "power-profile-performance-symbolic";
    }
    this.label = label;
    this.iconName = icon;
  }
}

export default class PowerProfileToggleExtension extends Extension {
  enable() {
    try {
      const schemaSource = Gio.SettingsSchemaSource.new_from_directory(
        this.dir.get_child("schemas").get_path(),
        Gio.SettingsSchemaSource.get_default(),
        false,
      );
      const schema = schemaSource.lookup(
        "org.gnome.shell.extensions.power-profile-toggle",
        true,
      );
      if (!schema) {
        throw new Error("Schema not found in schemas/ directory");
      }
      this._settings = new Gio.Settings({ settings_schema: schema });

      this._proxy = new PowerProfilesProxyWrapper(
        Gio.DBus.system,
        BUS_NAME,
        OBJECT_PATH,
      );

      Main.wm.addKeybinding(
        "toggle-profile",
        this._settings,
        Meta.KeyBindingFlags.NONE,
        Shell.ActionMode.ALL,
        () => this._toggleProfile(),
      );
    } catch (e) {
      console.error(`Power Profile Toggle: Error in enable(): ${e}`);
    }
  }

  disable() {
    Main.wm.removeKeybinding("toggle-profile");
    this._settings = null;
    this._proxy = null;
  }

  /**
   * @param {string} current
   * @returns {string}
   */
  _nextProfile(current) {
    switch (current) {
      case "power-saver":
        return "balanced";
      case "balanced":
        return "performance";
      default:
        return "power-saver";
    }
  }

  _toggleProfile() {
    if (!this._proxy) return;

    const current = this._proxy.ActiveProfile;
    const next = this._nextProfile(String(current));

    try {
      this._proxy.ActiveProfile = next;
      this._notifyProfileChange(next);
    } catch (e) {
      console.error(`Failed to set power profile: ${e}`);
    }
  }

  /**
   *
   * @param {string} profileName
   */
  _notifyProfileChange(profileName) {
    const { label, iconName } = new Profile(profileName);
    // 1. Show standard GNOME Notification (Top Center banner)
    Main.notify("Power Profile", `Active: ${label}`);

    // 2. Show OSD (Native overlay)
    const icon = Gio.Icon.new_for_string(iconName);
    Main.osdWindowManager.show(-1, icon, label);
  }
}
