import React, { useEffect, useState } from 'react';
import * as Sentry from '@sentry/browser';
import {
  EuiButtonGroup,
  EuiCallOut,
  EuiFlexGroup,
  EuiFlexItem,
  EuiLoadingSpinner,
  EuiPage,
  EuiPageBody,
  EuiPageHeader,
  EuiPageHeaderSection,
  EuiPageSideBar,
  EuiTitle,
  useEuiI18n,
} from '@opensearch-project/oui';
import { type Catalog } from 'anketa-core';

import { Avatar, KeycloakAuth, useKeycloak } from './auth';
import { CATALOGS, initialCatalogId, loadCatalog } from './catalogs';
import { APP_NAME } from './common/constant';
import { ErrorBoundary } from './common/error_boundary';
import { AnketaContextProvider, CatalogCard } from './components';
import { ActionConsumer } from './components/action_consumer';
import { CatalogTree } from './components/catalog_tree';

const DemoNotice = (): React.JSX.Element | null => {
  const { status } = useKeycloak();
  if (status !== 'anonymous') {
    return null;
  }
  return (
    <EuiCallOut size="s" iconType="iInCircle" title="Demo mode">
      No backend is configured: you are not signed in and answers are kept in this browser only.
    </EuiCallOut>
  );
};

function App(): React.JSX.Element {
  const [language, setLanguage] = useState('de-de');
  const [catalogId, setCatalogId] = useState(initialCatalogId);
  const [catalog, setCatalog] = useState<Catalog | undefined>();
  const [loadError, setLoadError] = useState<string | undefined>();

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
    const url = new URL(window.location.href);
    url.searchParams.set('catalog', catalogId);
    window.history.replaceState(null, '', url);
  }, [language, catalogId]);

  const languageButtons = [
    { id: 'en-us', label: useEuiI18n('euiContext.english', 'English') },
    { id: 'de-de', label: useEuiI18n('euiContext.german', 'Deutsch') },
  ];

  return (
    <EuiPage>
      <ErrorBoundary>
        <KeycloakAuth>
          {catalog === undefined ? (
            <EuiPageBody component="div">
              {loadError !== undefined ? (
                <EuiCallOut title="The catalog could not be loaded" color="danger" iconType="alert">
                  {loadError}
                </EuiCallOut>
              ) : (
                <EuiLoadingSpinner size="xl" />
              )}
            </EuiPageBody>
          ) : (
            <AnketaContextProvider locale={language} catalog={catalog}>
              <ActionConsumer />
              <EuiPageSideBar paddingSize="l" sticky style={{ minWidth: '30em', width: '35em' }}>
                <CatalogTree showHidden={true} includeLeafs={true}></CatalogTree>
              </EuiPageSideBar>
              <EuiPageBody component="div" className="oui-fullHeight">
                <DemoNotice />
                <EuiPageHeader>
                  <EuiPageHeaderSection>
                    <EuiFlexGroup gutterSize="s" alignItems="center" responsive={false}>
                      <EuiFlexItem grow={false}>
                        <img src="/anketa.svg" alt="" width={36} height={36} />
                      </EuiFlexItem>
                      <EuiFlexItem grow={false}>
                        <EuiTitle size="l">
                          <h1>{APP_NAME}</h1>
                        </EuiTitle>
                      </EuiFlexItem>
                    </EuiFlexGroup>
                  </EuiPageHeaderSection>
                  <EuiPageHeaderSection>
                    <EuiFlexGroup gutterSize="s" alignItems="center">
                      <EuiFlexItem>
                        <EuiButtonGroup
                          options={CATALOGS.map((c) => ({ id: c.id, label: c.label }))}
                          idSelected={catalogId}
                          onChange={(id: string) => setCatalogId(id)}
                          legend="Catalog"
                          color="primary"
                          type="single"
                        />
                      </EuiFlexItem>
                      <EuiFlexItem grow={false}>
                        <EuiButtonGroup
                          options={languageButtons}
                          idSelected={language}
                          onChange={(id: string) => setLanguage(id)}
                          legend="Language"
                          type="single"
                        />
                      </EuiFlexItem>
                      <EuiFlexItem>
                        <Avatar />
                      </EuiFlexItem>
                    </EuiFlexGroup>
                  </EuiPageHeaderSection>
                </EuiPageHeader>
                <CatalogCard />
              </EuiPageBody>
            </AnketaContextProvider>
          )}
        </KeycloakAuth>
      </ErrorBoundary>
    </EuiPage>
  );
}

export default App;
