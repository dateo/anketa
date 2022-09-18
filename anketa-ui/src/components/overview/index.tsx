import { createContext, useState, ReactNode } from 'react';
import {
  EuiPageContent,
  EuiPageContentBody,
  EuiResizableContainer,
} from '@elastic/eui';

import { AnketaBase, AnketaCatalog, GlobalCatalog } from '../../model';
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
    const [filter,setFilter] = useState(defaultFilter);
    const fiterFunction  = ( item: AnketaBase) => {
      return  (item.id.indexOf("4") > -1);
    };
    const [catalog, setCatalog] = useState<AnketaCatalog>(GlobalCatalog);
    const [version,setVersion] = useState(0);

    const updateItem = (item: AnketaBase) => {
      catalog.items.set(item.id, item);
      setCatalog(catalog);
      setVersion(version + 1);
      console.log("updateItem", item);
    }

    return (
      <catalogContext.Provider value={{ catalog: catalog,filter: filter,setFilter, updateItem, version }}>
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
