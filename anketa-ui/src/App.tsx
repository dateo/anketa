import './App.css'
import React, { useState } from 'react'

import {
  EuiPage,
  EuiPageBody,
  EuiPageHeader,
  EuiPageHeaderSection,
  EuiTitle,
  EuiFlexGroup, EuiFlexItem, EuiButton, EuiI18n, EuiResizableContainer
} from '@elastic/eui'

import { AnketaContextProvider, CatalogCard } from './components'
import { APP_NAME } from './common/constant'
import { Bsi2023Catalog } from './bsi2023'
import { CatalogTree } from './components/catalog_tree'
// import { EuiResizablePanel } from '@elastic/eui/src/components/resizable_container/resizable_panel'

function App (): JSX.Element {
  const [language, setLanguage] = useState('en-us')
  return (
    <EuiPage>
      < EuiPageBody component="div" >
        <EuiPageHeader>
          <EuiPageHeaderSection>
            <EuiTitle size="l" >
              <h1>{APP_NAME}</h1>
            </EuiTitle>
          </EuiPageHeaderSection>
          <EuiPageHeaderSection>
           <EuiFlexGroup gutterSize="s" alignItems="center">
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

          <AnketaContextProvider locale={language} catalog={Bsi2023Catalog.instance}>
            <EuiResizableContainer>
            {(EuiResizablePanel, EuiResizableButton) => (
              <>
                <EuiResizablePanel initialSize={50} minSize="200px">
                  <CatalogTree>
                  </CatalogTree>
                </EuiResizablePanel>
                <EuiResizablePanel initialSize={50} minSize="200px">
                  <CatalogCard>
                  </CatalogCard>
                </EuiResizablePanel>
              </>
            )}
            </EuiResizableContainer>
          </AnketaContextProvider>
      </EuiPageBody>
    </EuiPage>
  )
}

export default App

/**
<EuiContext i18n={i18n}>
<Overview></Overview>
</EuiContext>
 */
