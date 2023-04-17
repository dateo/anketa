import React from 'react'
import ReactDOM from 'react-dom'
import './index.css'

// import reportWebVitals from './reportWebVitals';

import '@elastic/eui/dist/eui_theme_amsterdam_light.css'

// Make sure all locales are loaded
import 'moment/locale/fr'
import 'moment/locale/de'
import 'moment/locale/pt'
import 'moment/locale/es'
import 'moment/locale/pl'
import 'moment/locale/ru'
import 'moment/locale/nl'
import 'moment/locale/en-gb'
import 'moment/locale/de-ch'
import 'moment/locale/de-at'

import KeycloakAuth from './auth'
ReactDOM.render(<KeycloakAuth />, document.getElementById('root'))

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals();
