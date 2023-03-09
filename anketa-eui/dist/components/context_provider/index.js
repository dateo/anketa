import { jsx as _jsx } from "react/jsx-runtime";
import { useState, createContext } from 'react';
import { EuiContext } from '@elastic/eui';
import { RenderContext, I18nContext, Catalog, ValidationContext } from 'anketa-core';
export class AnketaEuiContext extends RenderContext {
    constructor(catalog, locale) {
        super(catalog, new I18nContext(locale), new ValidationContext());
        this.i18n = {
            // mapping: language_mappings[language as keyof LanguageMapping],
            formatNumber: (value) => super.i18nContext.formatNumber(value)
        };
    }
}
export const AnketaContext = createContext(new AnketaEuiContext(Catalog.default, 'en'));
export const AnketaContextProvider = ({ catalog, locale, children }) => {
    const [ctx] = useState(new AnketaEuiContext(catalog, locale));
    return (_jsx(EuiContext, Object.assign({ i18n: ctx.i18n }, { children: _jsx(AnketaContext.Provider, Object.assign({ value: ctx }, { children: children }), void 0) }), void 0));
};
export default AnketaContextProvider;
//# sourceMappingURL=index.js.map