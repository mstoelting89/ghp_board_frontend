# Guitar Hearts Project – Webseite

Statische Vue-3-Seite (Vite). Blog und Instrumente kommen aus JSON-Dateien in `public/data/`; ein Backend gibt es nicht mehr.

## Zwei Stände parallel

| URL | Inhalt | Quellcode |
|-----|--------|-----------|
| `/` | bisherige Seite (eingefroren, Commit `e92a3aa`) | `legacy/` |
| `/site/rework/` | überarbeitete Seite (Testversion, `noindex`) | `src/` |

`npm run build` baut beide in ein gemeinsames `dist/`. Zum Livegang der neuen Seite siehe `legacy/README.md`.

## Lokal starten (Docker)

```bash
./start.sh          # produktionsnah: Build + nginx → http://localhost:8080/ und http://localhost:8080/site/rework/
./start.sh dev      # Vite-Dev-Server mit Hot-Reload → http://localhost:5173/site/rework/
./start.sh stop     # Container stoppen
./start.sh logs     # Logs des nginx-Containers
```

## Ohne Docker (Node ≥ 22.18 bzw. ≥ 24.11)

```bash
npm install
npm run dev         # Dev-Server der neuen Seite (/site/rework/)
npm run dev:legacy  # Dev-Server des alten Stands (Port 5174)
npm run build       # Produktions-Build beider Stände → dist/
npm run preview     # gebaute neue Seite ansehen (beide Stände zusammen: ./start.sh)
npm run lint        # ESLint
```

## Daten

- `public/data/blog.json` – öffentliche Blogeinträge, neueste zuerst
- `public/data/instruments.json` – Instrumente, neueste zuerst
- `public/upload/images/` – die dort referenzierten Bilder

Die Dateien wurden einmalig aus dem Datenbank-Export der alten Seite erzeugt:

```bash
npm run convert-export -- ../JSON_Stand_2026-06-20
```

Der Roh-Export enthält personenbezogene Daten (Nutzer, Tokens) und gehört nicht ins Repo (`.gitignore`). Neue Einträge können direkt in den JSON-Dateien ergänzt werden; Bilder dazu nach `public/upload/images/` legen und mit `/upload/images/<datei>` referenzieren.

## Deployment

`../bin/live-deploy.sh` baut beide Stände und kopiert `dist/` per `scp` auf den VPS. Der Webserver braucht **zwei** SPA-Fallbacks (siehe `nginx.conf`):

```nginx
location /site/rework/ { try_files $uri $uri/ /site/rework/index.html; }
location /             { try_files $uri $uri/ /index.html; }
```

Für Apache liegt unter `dist/site/rework/.htaccess` bereits eine passende Regel (benötigt `AllowOverride` und `mod_rewrite`).
