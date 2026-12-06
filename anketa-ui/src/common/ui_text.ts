// The few words of the application frame. Catalogs bring their own texts in both languages.
const TEXTS = {
  en: {
    catalogs: 'Catalogs',
    contents: 'Contents',
    language: 'Language',
    openMenu: 'Open navigation',
    closeMenu: 'Close navigation',
    skip: 'Skip to content',
    loading: 'Loading the catalog…',
    loadError: 'The catalog could not be loaded',
    demoTitle: 'Demo mode',
    demoText:
      'No backend is configured. You are not signed in and your answers stay in this browser.',
    optional: 'optional',
    statement: 'Statement',
    expand: 'Expand',
    collapse: 'Collapse',
  },
  de: {
    catalogs: 'Kataloge',
    contents: 'Inhalt',
    language: 'Sprache',
    openMenu: 'Navigation öffnen',
    closeMenu: 'Navigation schließen',
    skip: 'Zum Inhalt springen',
    loading: 'Katalog wird geladen…',
    loadError: 'Der Katalog konnte nicht geladen werden',
    demoTitle: 'Demo-Modus',
    demoText:
      'Es ist kein Backend eingerichtet. Sie sind nicht angemeldet, und Ihre Antworten bleiben in diesem Browser.',
    optional: 'optional',
    statement: 'Aussage',
    expand: 'Aufklappen',
    collapse: 'Zuklappen',
  },
};

export type UiText = (typeof TEXTS)['en'];

export function uiText(locale: string): UiText {
  return locale.toLowerCase().startsWith('de') ? TEXTS.de : TEXTS.en;
}
