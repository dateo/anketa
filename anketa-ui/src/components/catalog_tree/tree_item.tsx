import React, { useContext } from 'react'
import { EuiDraggable } from '@elastic/eui'
import { AnketaContext } from '../context_provider'
import './index.scss'
import { type ItemWithIndex } from './item_with_index'

export interface TreeItemProps {
  includeLeafs?: boolean
  showHidden?: boolean
  item: ItemWithIndex
}

export const TreeItem = ({ item }: TreeItemProps): JSX.Element => {
  const ctx = useContext(AnketaContext)

  if (Number.isNaN(item.treeIndex)) {
    console.error('missing treeIndex', item.path)
    return <></>
  }
  return (
    <EuiDraggable
      customDragHandle={false}
      key={item.path}
      index={item.treeIndex}
      draggableId={item.path}
      spacing="s"
    >
      {(provided, state) => {
        return (
          <li
            key={'li-' + item.path}
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
          >
            {ctx.i18nContext.render(item.title)}
          </li>
        )
      }}
    </EuiDraggable>
  )
}
