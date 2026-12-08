#!/usr/bin/env bash
# Startet die Webseite lokal in Docker.
#   ./start.sh        – produktionsnah (Build + nginx)
#                       alter Stand → http://localhost:8080/   neue Seite → http://localhost:8080/site/rework/
#   ./start.sh dev    – Vite-Dev-Server (neue Seite) mit Hot-Reload → http://localhost:5173/site/rework/
#   ./start.sh stop   – alle Container stoppen
#   ./start.sh logs   – Logs des produktionsnahen Containers anzeigen
set -euo pipefail
cd "$(dirname "$0")"

if ! docker info >/dev/null 2>&1; then
  echo "Docker läuft nicht. Bitte Docker Desktop starten und erneut versuchen." >&2
  exit 1
fi

case "${1:-prod}" in
  prod)
    docker compose --profile prod up --build -d
    echo "Alter Stand:  http://localhost:8080/"
    echo "Neue Seite:   http://localhost:8080/site/rework/"
    echo "(stoppen mit: ./start.sh stop)"
    ;;
  dev)
    docker compose --profile dev up --build
    ;;
  stop)
    docker compose --profile prod --profile dev down
    ;;
  logs)
    docker compose --profile prod logs -f
    ;;
  *)
    echo "Aufruf: $0 [prod|dev|stop|logs]" >&2
    exit 1
    ;;
esac
