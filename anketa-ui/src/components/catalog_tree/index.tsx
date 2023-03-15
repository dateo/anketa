import React, { useContext } from 'react'
import { EuiTreeView } from '@elastic/eui'
import { type Node } from '@elastic/eui/src/components/tree_view/tree_view'
import { AnketaContext } from '../context_provider'
import { type Hierarchical, Item, ItemType } from 'anketa-core'

export const CatalogTree = (props: any): JSX.Element => {
  const ctx = useContext(AnketaContext)

  const childrenForItem = (item: Item): Node[] => {
    const result = new Array<Node>()
    item.children.forEach((child: Hierarchical) => {
      if (child instanceof Item) {
        if (child.type === ItemType.Group) {
          // .push(<GroupCard key={child.path} group={child as Group}></GroupCard>)
        }
        if (child.type === ItemType.Section) {
          result.push({
            id: child._id,
            label: ctx.i18nContext.render(child.title)
            // children: childrenForItem(item)
          })
        }
      }
    })
    return result
  }

  return (
    <EuiTreeView
      showExpansionArrows={true}
      expandByDefault={true}
      aria-label={ctx.i18nContext.render(ctx.catalog.title)}
      items={childrenForItem(ctx.catalog)}/>
  )
}
