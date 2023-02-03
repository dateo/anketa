import React, { type ReactNode, useState, createContext } from 'react'
import { EuiContext } from '@elastic/eui'
import { ExecutionContext, I18nContext, Catalog, ValidationContext } from 'anketa-core'

export interface AnketaContextProviderProps {
    catalog: Catalog
    locale: string
    children: ReactNode
}

export class AnketaEuiContext extends ExecutionContext {
    i18n: any
    constructor(catalog: Catalog, locale: string) {
        super(catalog, new I18nContext(locale), new ValidationContext())
        this.i18n = {
            // mapping: language_mappings[language as keyof LanguageMapping],
            formatNumber: (value: number) => this.i18nContext.formatNumber(value)
        }
    }
}

export const AnketaContext = createContext<AnketaEuiContext>(new AnketaEuiContext(Catalog.default, 'en'))

export const AnketaContextProvider = ({ catalog, locale, children }: AnketaContextProviderProps): JSX.Element => {
    return (
        <div>Hallo</div>
    )
}

/*
    const [ctx] = useState(new AnketaEuiContext(catalog, locale))
    return (
        <EuiContext i18n={ctx.i18n}>
            <AnketaContext.Provider value={ctx}>
                {children}
            </AnketaContext.Provider>
        </EuiContext>
    )
*/