import { createContext, useState, ReactNode } from 'react';
import {
  EuiPageContent,
  EuiPageContentBody,
  EuiResizableContainer,
} from '@elastic/eui';

import { AnketaBase, AnketaCatalog } from '../../model';
import { GroupTree } from './group_tree';
import { QuestionTable } from './question_table';

export type CatalogFilter = {
  surveilanceVisible: boolean;

}
export type CatalogContextType = {
  catalog: AnketaCatalog;
  version: number,
  updateItem: (item: AnketaBase) => void;
  setFilter: (filter: CatalogFilter) => void;
  filter: CatalogFilter;
};

export const catalogContext = createContext<CatalogContextType | null>(null);

let defaultFilter = {

} as CatalogFilter


export const Overview = () => {
  const ContextProvider = ({ children }: { children: ReactNode }) => {
    const [filter, setFilter] = useState(defaultFilter);
    const [catalog, setCatalog] = useState<AnketaCatalog>(new AnketaCatalog());
    const [version, setVersion] = useState(0);

    const updateItem = (item: AnketaBase) => {
      if (catalog){
        catalog.items.set(item.id, item);
        setCatalog(catalog);
        setVersion(version + 1);
        console.log("updateItem", item);
      }
    }

    if (!catalog.source) {
      new AnketaCatalog().loadUrl("example-catalog.yaml").then(catalog => {
        setCatalog(catalog);
      });
    }



    return (
      <catalogContext.Provider value={{ catalog: catalog, filter: filter, setFilter, updateItem, version }}>
        {children}
      </catalogContext.Provider>
    );
  };


  return (
    <EuiPageContent>
      <EuiPageContentBody >
        <ContextProvider>
          <EuiResizableContainer style={{ height: '700px' }}>
            {(EuiResizablePanel, EuiResizableButton) => (
              <>
                <EuiResizablePanel initialSize={33} minSize="50" scrollable={true}>
                  <GroupTree></GroupTree>
                </EuiResizablePanel>
                <EuiResizableButton />
                <EuiResizablePanel initialSize={66} minSize="250px">
                  <QuestionTable></QuestionTable>
                </EuiResizablePanel>
              </>
            )}
          </EuiResizableContainer>
        </ContextProvider>
      </EuiPageContentBody>
    </EuiPageContent >
  )

}

export default Overview
