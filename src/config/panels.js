/**
 * Öffnet das Bewerben- oder Spenden-Panel der Navigation von beliebiger Stelle der Seite aus.
 * Die Navigation lauscht auf dieses Event (siehe components/navigation/Navigation.vue).
 */
export const OPEN_PANEL_EVENT = 'ghp:open-panel';

export function openPanel(panel) {
    window.dispatchEvent(new CustomEvent(OPEN_PANEL_EVENT, { detail: panel }));
}
