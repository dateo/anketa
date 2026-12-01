import React from 'react'
import { EuiDroppable } from '@elastic/eui'
import './index.scss'
import { TreeItem } from './tree_item'
import { type ItemWithIndex } from './item_with_index'
import { type Hierarchical, ItemType, isItem } from 'anketa-core'

export interface GroupItemProps {
  includeLeafs?: boolean
  showHidden?: boolean
  item: ItemWithIndex
}

export const GroupItem = ({ includeLeafs, showHidden, item }: GroupItemProps): JSX.Element => {
  const childrenForItem = (item: ItemWithIndex): JSX.Element[] => {
    const result = new Array<JSX.Element>()

    item.children.forEach((child: Hierarchical) => {
      if (isItem(child)) {
        if (
          child.type === ItemType.Group ||
          child.type === ItemType.Section ||
          child.type === ItemType.Catalog
        ) {
          const childElement = (
            <GroupItem key={'gi-' + item.path} item={child as ItemWithIndex}></GroupItem>
          ) // addCollapsibleNode(child)
          if (childElement) {
            result.push(childElement)
          }
        } else {
          const childElement = (
            <TreeItem key={'ti-' + item.path} item={child as ItemWithIndex}></TreeItem>
          ) // addItemNode(child)
          if (childElement) {
            result.push(childElement)
          }
        }
      }
    })
    return result
  }

  return (
    <EuiDroppable key={item.path} droppableId={item.path} grow={true}>
      {(provided) => (
        <ul ref={provided.innerRef} key={'ul-' + item.path} {...provided.droppableProps}>
          <TreeItem key={'ti-' + item.path} item={item} />
          {provided.placeholder}
          {childrenForItem(item)}
        </ul>
      )}
    </EuiDroppable>
  )
}
