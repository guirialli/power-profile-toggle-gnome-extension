UUID = power-profile-toggle@com.gituhub.guirialli
DEST = ~/.local/share/gnome-shell/extensions/$(UUID)

all: build

build:
	glib-compile-schemas schemas/

install: build
	mkdir -p $(DEST)
	cp -r * $(DEST)
	@echo "Extension installed to $(DEST). Please restart GNOME Shell (Alt+F2, r, Enter or log out/in) and enable it."

clean:
	rm schemas/gschemas.compiled

.PHONY: all build install clean
