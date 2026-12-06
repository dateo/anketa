import React, { useContext, useEffect, useState } from 'react';
import * as Sentry from '@sentry/browser';
import { type Catalog } from '@dateo/anketa-core';

import { Avatar, KeycloakAuth, useKeycloak } from './auth';
import { CATALOGS, initialCatalogId, loadCatalog } from './catalogs';
import { APP_NAME } from './common/constant';
import { ErrorBoundary } from './common/error_boundary';
import { type UiText, uiText } from './common/ui_text';
import { AnketaContext, AnketaContextProvider, CatalogCard, EvaluationContext } from './components';
import { findByPath } from './components/context_provider';
import { scrollToItem } from './common/scroll';
import { ActionConsumer } from './components/action_consumer';
import { CatalogTree } from './components/catalog_tree';
import { Icon } from './components/icons';

const LANGUAGES = [
  { id: 'de-de', label: 'Deutsch', short: 'DE' },
  { id: 'en-us', label: 'English', short: 'EN' },
];

const DemoNotice = ({ t }: { t: UiText }): React.JSX.Element | null => {
  const { status } = useKeycloak();
  if (status !== 'anonymous') {
    return null;
  }
  return (
    <div className="banner banner-info" role="status">
      <Icon name="info" />
      <p>
        <b>{t.demoTitle}</b> · {t.demoText}
      </p>
    </div>
  );
};

/** The page of the open catalog: heading, then the focused part of the catalog. */
const CatalogPage = ({ t, catalogLabel }: { t: UiText; catalogLabel: string }): JSX.Element => {
  const ctx = useContext(AnketaContext);
  const evalCtx = useContext(EvaluationContext);

  // a click in the tree moves the focus: bring its heading into view, a top-level section from the top
  useEffect(() => {
    const item = findByPath(ctx.catalog, evalCtx.focusItem);
    scrollToItem(evalCtx.focusItem, item === undefined || item.parent === ctx.catalog);
  }, [evalCtx.focusItem, ctx.catalog]);

  return (
    <>
      <div className="ph">
        <p className="crumb">
          <span>{t.catalogs}</span>
          <Icon name="chevron-right" size={12} />
          <span>{catalogLabel}</span>
        </p>
        <h1>{ctx.i18nContext.render(ctx.catalog.title)}</h1>
      </div>
      <CatalogCard showTitle={false} />
    </>
  );
};

function App(): React.JSX.Element {
  const [language, setLanguage] = useState('de-de');
  const [catalogId, setCatalogId] = useState(initialCatalogId);
  const [catalog, setCatalog] = useState<Catalog | undefined>();
  const [loadError, setLoadError] = useState<string | undefined>();
  const [navOpen, setNavOpen] = useState(false);
  const t = uiText(language);
  const entry = CATALOGS.find((c) => c.id === catalogId);

  useEffect(() => {
    let cancelled = false;
    setCatalog(undefined);
    setLoadError(undefined);
    loadCatalog(catalogId)
      .then((c) => {
        if (!cancelled) {
          setCatalog(c);
        }
      })
      .catch((e: unknown) => {
        if (!cancelled) {
          setLoadError(e instanceof Error ? e.message : String(e));
        }
      });
    return () => {
      cancelled = true;
    };
  }, [catalogId]);

  useEffect(() => {
    Sentry.setContext('anketa', { locale: language, catalog: catalogId });
    const label = CATALOGS.find((c) => c.id === catalogId)?.label;
    document.title = label !== undefined ? `${APP_NAME} · ${label}` : APP_NAME;
    document.documentElement.lang = language.slice(0, 2);
    const url = new URL(window.location.href);
    url.searchParams.set('catalog', catalogId);
    window.history.replaceState(null, '', url);
  }, [language, catalogId]);

  const switchCatalog = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    // a plain click switches in place; Ctrl+click and middle click open the link in a new tab
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    if (id !== catalogId) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
      setCatalogId(id);
    }
    setNavOpen(false);
  };

  const shell = (tree: React.ReactNode, page: React.ReactNode): JSX.Element => (
    <div className="shell" data-nav={navOpen ? 'open' : 'closed'}>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <aside className="nav" id="nav" aria-label={t.contents}>
        <div className="nav-brand">
          {/* the wordmark alone: never the symbol beside a typed name */}
          <img src="/anketa-wordmark-dark.svg" alt={APP_NAME} width={92} height={24} />
          <button
            type="button"
            className="btn-icon nav-close"
            aria-label={t.closeMenu}
            onClick={() => setNavOpen(false)}
          >
            <Icon name="x" size={18} />
          </button>
        </div>
        <div className="nav-scroll">
          <h2 className="nav-h">{t.catalogs}</h2>
          {CATALOGS.map((c) => (
            <a
              key={c.id}
              href={`?catalog=${c.id}`}
              className={c.id === catalogId ? 'on' : undefined}
              aria-current={c.id === catalogId ? 'page' : undefined}
              onClick={switchCatalog(c.id)}
            >
              <Icon name={c.icon} size={18} />
              <span className="t">{c.label}</span>
            </a>
          ))}
          <h2 className="nav-h">{t.contents}</h2>
          {tree}
        </div>
      </aside>
      <div className="scrim" aria-hidden="true" onClick={() => setNavOpen(false)} />
      <header className="top">
        <button
          type="button"
          className="btn-icon nav-open"
          aria-label={t.openMenu}
          aria-controls="nav"
          aria-expanded={navOpen}
          onClick={() => setNavOpen(true)}
        >
          <Icon name="menu" size={18} />
        </button>
        <span className="top-scope">
          <Icon name={entry?.icon ?? 'list-checks'} />
          <span className="t">{entry?.label}</span>
        </span>
        <span className="spacer" />
        <div className="seg" role="group" aria-label={t.language}>
          {LANGUAGES.map((l) => (
            <button
              key={l.id}
              type="button"
              lang={l.id.slice(0, 2)}
              aria-pressed={language === l.id}
              title={l.label}
              onClick={() => setLanguage(l.id)}
            >
              <span className="long">{l.label}</span>
              <span className="short" aria-hidden="true">
                {l.short}
              </span>
            </button>
          ))}
        </div>
        <Avatar />
      </header>
      <main className="main" id="main" tabIndex={-1}>
        <div className="page">
          <DemoNotice t={t} />
          {page}
        </div>
      </main>
    </div>
  );

  return (
    <ErrorBoundary>
      <KeycloakAuth>
        {catalog === undefined ? (
          shell(
            null,
            loadError !== undefined ? (
              <div className="banner banner-danger" role="alert">
                <Icon name="circle-alert" />
                <p>
                  <b>{t.loadError}</b> · {loadError}
                </p>
              </div>
            ) : (
              <div className="state" aria-busy="true">
                <span className="spin" aria-hidden="true" />
                {t.loading}
              </div>
            )
          )
        ) : (
          <AnketaContextProvider locale={language} catalog={catalog}>
            <ActionConsumer />
            {shell(
              <CatalogTree onNavigate={() => setNavOpen(false)} t={t} />,
              <CatalogPage t={t} catalogLabel={entry?.label ?? ''} />
            )}
          </AnketaContextProvider>
        )}
      </KeycloakAuth>
    </ErrorBoundary>
  );
}

export default App;
