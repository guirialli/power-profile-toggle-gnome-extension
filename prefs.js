import Adw from 'gi://Adw';
import Gio from 'gi://Gio';
import Gtk from 'gi://Gtk';
import { ExtensionPreferences } from 'resource:///org/gnome/shell/extensions/prefs.js';

export default class PowerProfileTogglePreferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const page = new Adw.PreferencesPage();
        const group = new Adw.PreferencesGroup({
            title: 'Keybinding',
            description: 'Set the keybinding to toggle power profiles (Default: FN+Q which often maps to XF86Launch1)',
        });
        page.add(group);

        const row = new Adw.ActionRow({
            title: 'Toggle Keybinding',
            subtitle: 'Format: ["<Super>q"] or ["XF86Launch1"]',
        });
        group.add(row);

        const entry = new Gtk.Entry({
            text: JSON.stringify(this.getSettings().get_strv('toggle-profile')),
            valign: Gtk.Align.CENTER,
            hexpand: true,
        });

        entry.connect('changed', () => {
            try {
                const val = JSON.parse(entry.text);
                if (Array.isArray(val)) {
                    this.getSettings().set_strv('toggle-profile', val);
                }
            } catch (e) {
                // Invalid JSON
            }
        });

        row.add_suffix(entry);
        window.add(page);
    }
}
