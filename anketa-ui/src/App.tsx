import './App.css'
import React, { useState } from 'react'

import {
  EuiPage,
  EuiPageBody,
  EuiPageHeader,
  EuiPageHeaderSection,
  EuiTitle,
  EuiFlexGroup, EuiFlexItem, EuiButton, EuiI18n
} from '@elastic/eui'

import { AnketaContextProvider, CatalogCard } from './components'
import { APP_NAME } from './common/constant'
import { Bsi2023Catalog } from './bsi2023'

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
            <CatalogCard>
            </CatalogCard>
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
