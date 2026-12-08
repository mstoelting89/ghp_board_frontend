/**
 * Lädt eine statische JSON-Datei aus public/ (ersetzt die früheren Aufrufe an das Spring-Backend).
 */
export async function loadJson(path) {
    const response = await fetch(import.meta.env.BASE_URL + path);
    if (!response.ok) {
        throw new Error(`${path} konnte nicht geladen werden (HTTP ${response.status})`);
    }
    return response.json();
}

/**
 * Bildpfade in den Daten sind absolut ("/upload/images/…").
 * Läuft die Seite unter einem Unterpfad (z. B. /site/rework/), wird dieser vorangestellt.
 */
export function withBase(url) {
    if (!url || !url.startsWith('/')) return url;
    return import.meta.env.BASE_URL + url.slice(1);
}
