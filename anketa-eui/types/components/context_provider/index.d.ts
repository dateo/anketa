import React, { type ReactNode } from 'react';
import { ExecutionContext, Catalog } from 'anketa-core';
export declare class AnketaEuiContext extends ExecutionContext {
    i18n: any;
    constructor(catalog: Catalog, locale: string);
}
export declare const AnketaContext: React.Context<AnketaEuiContext>;
export declare const AnketaContextProvider: ({ catalog, locale, children }: {
    catalog: Catalog;
    locale: string;
    children: ReactNode;
}) => JSX.Element;
