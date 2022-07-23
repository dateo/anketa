import './App.css';
import { useState} from 'react';

import {
  EuiPage,
  EuiPageBody,
  EuiPageHeader,
  EuiPageHeaderSection,
  EuiTitle,
  EuiContext,
  EuiFlexGroup, EuiFlexItem,EuiButton,EuiI18n
} from '@elastic/eui';

import {APP_NAME, language_mappings} from './common/constant'
import { LanguageMapping }   from './model/anketa_base'

import {Overview} from './components/overview'

function App() {
  const [language, setLanguage] = useState('en');

  const i18n = {
    mapping: language_mappings[language as keyof LanguageMapping],
    formatNumber: (value: any) => new Intl.NumberFormat(language).format(value),
  };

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
          <EuiButton fill={language === 'en'} onClick={() => setLanguage('en')}>
            <EuiI18n token="euiContext.english" default="English" />
          </EuiButton>
        </EuiFlexItem>

        <EuiFlexItem grow={false}>
          <EuiButton fill={language === 'de'} onClick={() => setLanguage('de')}>
            <EuiI18n token="euiContext.german" default="Deutsch" />
          </EuiButton>
        </EuiFlexItem>
      </EuiFlexGroup>
              </EuiPageHeaderSection>
        </EuiPageHeader>
        <EuiContext i18n={i18n}>
          <Overview></Overview>
        </EuiContext>
      </EuiPageBody>
    </EuiPage>
  );
}

export default App;
