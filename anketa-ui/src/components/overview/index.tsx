import { createContext, useState, ReactNode } from 'react';
import {
  EuiPageContent,
  EuiPageContentBody,
  EuiPageContentHeader,
  EuiPageContentHeaderSection,
  EuiTitle,
  EuiI18n,
  EuiResizableContainer,
} from '@elastic/eui';


import { AnketaBase, AnketaCollection } from '../../model';
import { GroupTree } from './group_tree';
import { QuestionTable } from './question_table';
import { ResultChart } from './result_chart';

export type CollectionContextType = {
  collection: AnketaCollection;
  version: number,
  updateItem: (item: AnketaBase) => void;
};

export const collectionContext = createContext<CollectionContextType | null>(null);

export const Overview = () => {
  const _Collection = new AnketaCollection().loadStatic();

  const ContextProvider = ({ children }: { children: ReactNode }) => {
    const [collection, setCollection] = useState<AnketaCollection>(_Collection);
    const [version, setVersion] = useState(0);

    const updateItem = (item: AnketaBase) => {
      collection.items.set(item.id, item);
      setCollection(collection);
      setVersion(version + 1);
      console.log("updateItem", item);
    }
    return (
      <collectionContext.Provider value={{ collection, updateItem, version }}>
        {children}
      </collectionContext.Provider>
    );
  };


  return (
    <EuiPageContent>
      <EuiPageContentHeader>
        <EuiPageContentHeaderSection>
          <EuiTitle>
            <h2>ISO 27001 - <EuiI18n token="euiContext.overview_title" default="Overview" /></h2>
          </EuiTitle>
        </EuiPageContentHeaderSection>
        <EuiPageContentHeaderSection >
        </EuiPageContentHeaderSection>
      </EuiPageContentHeader>
      <EuiPageContentBody >
        <ContextProvider>
            <EuiResizableContainer style={{ height: '500px' }}>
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
          <ResultChart></ResultChart>
        </ContextProvider>
      </EuiPageContentBody>
    </EuiPageContent >
  )

}

export default Overview
