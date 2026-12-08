# Guitar Hearts Project – Webseite

Statische Vue-3-Seite (Vite). Blog und Instrumente kommen aus JSON-Dateien in `public/data/`; ein Backend gibt es nicht mehr.

## Lokal starten (Docker)

```bash
./start.sh          # produktionsnah: Build + nginx → http://localhost:8080
./start.sh dev      # Vite-Dev-Server mit Hot-Reload → http://localhost:5173
./start.sh stop     # Container stoppen
./start.sh logs     # Logs des nginx-Containers
```

## Ohne Docker (Node ≥ 22.18 bzw. ≥ 24.11)

```bash
npm install
npm run dev         # Dev-Server
npm run build       # Produktions-Build → dist/
npm run preview     # gebauten Stand lokal ansehen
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

`../bin/live-deploy.sh` baut die Seite und kopiert `dist/` per `scp` auf den VPS. Der Webserver dort muss unbekannte Pfade auf `index.html` umleiten (SPA-Fallback, siehe `nginx.conf`).
