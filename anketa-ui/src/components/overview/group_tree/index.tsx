import { useContext } from 'react';
import {
  useEuiI18n,
  EuiTreeView,
  EuiProgress,
} from '@elastic/eui';

import { AnketaFact } from '../../../model/anketa_base';
import { ComplianceGroup } from '../../../model/compliance';
import { catalogContext, CatalogContextType } from '../../overview';

export const GroupTree = () => {
  let items: any[] = [];
  const lang = useEuiI18n('euiContext.language_id', 'en');
  const { catalog, filter }  = useContext(catalogContext) as CatalogContextType;

  const getGroupNode = (group: ComplianceGroup, expanded: boolean): any => {
    let completion = group.getCompletionPercent(catalog);
    let color = 'danger';
    if (completion !== undefined) {
      if (completion === 100) {
        color = 'success';
      } else if (completion >= 80) {
        color = 'primary';
      } else if (completion >= 50) {
        color = 'accent';
      } else {
        color = 'danger';
      }
    }
    let node = {
      label: group.getDisplayName(lang),
      id: group.id,
      isExpanded: expanded,
      icon: (
        <EuiProgress
          label={`${completion !== undefined ? Math.floor(completion)+'%' : '-'}`}
          style={{ width: "60px" }}
          max={100}
          value={completion}
          size="s"
          color={color as "danger" | "primary" | "accent" | "secondary" | "subdued" | undefined}
        ></EuiProgress>
  ),
      children: undefined as undefined | string[],
    };
    group.children.forEach((childId) => {
      let child = catalog.items.get(childId);
      if (child && child.type === "group") {
        if (!node.children) {
          node.children = [];
        }
        node.children.push(getGroupNode(child as ComplianceGroup, false));
      }
    });
    return node;
  }

  catalog.getRootItems().forEach((item: AnketaFact) => {
    if (!item.parent && item.type === "group") {
      items.push(getGroupNode(item as ComplianceGroup, true));
    };
  });

  return (
    <EuiTreeView items={items} aria-label="Control Tree"  showExpansionArrows display="compressed"  />
  )

}

export default GroupTree
