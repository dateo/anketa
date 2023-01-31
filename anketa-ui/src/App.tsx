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

import { AnketaContextProvider } from './components'
import { Catalog } from 'anketa-core'

import { APP_NAME } from './common/constant'

function App (): JSX.Element {
  const [language, setLanguage] = useState('en')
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
          <EuiButton fill={language === 'en'} onClick={() => { setLanguage('en') }}>
            <EuiI18n token="euiContext.english" default="English" />
          </EuiButton>
        </EuiFlexItem>

        <EuiFlexItem grow={false}>
          <EuiButton fill={language === 'de'} onClick={() => { setLanguage('de') }}>
            <EuiI18n token="euiContext.german" default="Deutsch" />
          </EuiButton>
        </EuiFlexItem>
      </EuiFlexGroup>
              </EuiPageHeaderSection>
        </EuiPageHeader>

        <AnketaContextProvider locale={language} catalog={Catalog.default}>
            <hr/>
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
