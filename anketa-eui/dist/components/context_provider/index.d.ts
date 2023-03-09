import React, { type ReactNode } from 'react';
import { RenderContext, Catalog } from 'anketa-core';
export interface AnketaContextProviderProps {
    catalog: Catalog;
    locale: string;
    children: ReactNode;
}
export declare class AnketaEuiContext extends RenderContext {
    i18n: any;
    constructor(catalog: Catalog, locale: string);
}
export declare const AnketaContext: React.Context<AnketaEuiContext>;
export declare const AnketaContextProvider: ({ catalog, locale, children }: AnketaContextProviderProps) => JSX.Element;
export default AnketaContextProvider;
