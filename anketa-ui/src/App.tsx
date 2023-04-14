import './App.css'
import React, { useState } from 'react'

import {
  EuiPage,
  EuiPageBody,
  EuiPageHeader,
  EuiPageHeaderSection,
  EuiTitle,
  EuiRadioGroup,
  EuiFlexGroup, EuiFlexItem, EuiButton, EuiI18n, EuiPageSideBar
} from '@elastic/eui'

import { AnketaContextProvider, CatalogCard } from './components'
import { APP_NAME } from './common/constant'
import { CatalogTree } from './components/catalog_tree'
// import { Catalog } from 'anketa-core'
import { Bsi2023Catalog } from './bsi2023'
import { IsmsCatalog } from './isms'
import { Catalog } from 'anketa-core'
// import { EuiResizablePanel } from '@elastic/eui/src/components/resizable_container/resizable_panel'

function App (): JSX.Element {
  /* Bsi2023Catalog.instance */
  const [language, setLanguage] = useState('de-de')
  const [catalog, setCatalog] = useState(Catalog.default.clone())
  const catalogs = [
    {
      id: 'default',
      label: 'Default'
    },
    {
      id: 'bsi2023',
      label: 'BSI 2023'
    },
    {
      id: 'isms',
      label: 'Isms'
    }
  ]

  const updateCatalog = (id: string): void => {
    switch (id) {
      case 'default':
        setCatalog(Catalog.default.clone())
        break
      case 'bsi2023':
        setCatalog(Bsi2023Catalog.instance.clone())
        break
      case 'isms':
        setCatalog(IsmsCatalog.instance.clone())
        break
    }
  }

  return (
    <EuiPage>
    <AnketaContextProvider locale={ language } catalog={ catalog }>
      <EuiPageSideBar paddingSize="l" sticky style={{ minWidth: '30em', width: '35em' }}>
        <CatalogTree>
        </CatalogTree>
      </EuiPageSideBar>
      < EuiPageBody component="div" className="oui-fullHeight">
        <EuiPageHeader>
          <EuiPageHeaderSection>
            <EuiTitle size="l" >
              <h1>{APP_NAME}</h1>
            </EuiTitle>
          </EuiPageHeaderSection>
          <EuiPageHeaderSection>
           <EuiFlexGroup gutterSize="s" alignItems="center">
           <EuiRadioGroup
            options={catalogs}
            idSelected={catalog.id}
            onChange={(id: string): void => { updateCatalog(id) }}
            name="catalog"></EuiRadioGroup>
            <EuiFlexItem grow={false}>
                <EuiButton fill={language === 'en-us'} onClick={() => { setLanguage('en-us') }}>
                <EuiI18n token="euiContext.english" default="English" />
              </EuiButton>
            </EuiFlexItem>
            <EuiFlexItem grow={false}>
              <EuiButton fill={language === 'de-de'} onClick={() => { setLanguage('de-de') }}>
                <EuiI18n token="euiContext.german" default="Deutsch" />
                </EuiButton>
            </EuiFlexItem>
           </EuiFlexGroup>
          </EuiPageHeaderSection>
        </EuiPageHeader>
            <CatalogCard/>
        </EuiPageBody>
      </AnketaContextProvider>
    </EuiPage>
  )
}

export default App

/**
<EuiContext i18n={i18n}>
<Overview></Overview>
</EuiContext>
 */
