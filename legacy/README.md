# Alter Stand (eingefroren)

Quellcode der bisherigen Seite aus Commit `e92a3aa` („Backend raus + Daten nur noch per JSON“).
Er läuft unter der normalen URL `/`, während die überarbeitete Seite unter `/site/rework/` getestet wird.

- Gebaut wird er mit `vite.legacy.config.js` (Teil von `npm run build`).
- Bilder (`@/assets/…`) und Daten (`public/`) teilt er sich mit der neuen Seite.
- **Nicht weiterentwickeln.** Sobald die neue Seite live geht: diesen Ordner und `vite.legacy.config.js` löschen,
  in `vite.config.js` `APP_BASE` auf `'/'` setzen, das `build`-Script auf `vite build` zurücksetzen und
  den `/site/rework/`-Block aus `nginx.conf` entfernen.
