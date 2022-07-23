import { useState, useContext } from 'react';
import { collectionContext, CollectionContextType } from '../../overview';
import {
  useEuiI18n,
  EuiPopover,
  EuiButton,
  EuiPopoverFooter,
  EuiBadge,
  EuiI18n,
  ButtonColor,
  EuiFlexGroup,
} from '@elastic/eui';


import { ComplianceItem } from '../../../model/compliance';

export type ResultPopoverProps = {
  item: ComplianceItem,
}

export const ResultPopover = ({ item }: ResultPopoverProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(item.completion);
  const { updateItem } = useContext(collectionContext) as CollectionContextType;
  const completion_names = [
    useEuiI18n('euiContext.completion_level_undefined', '<>'),
    useEuiI18n('euiContext.completion_level_0', 'N/A'),
    useEuiI18n('euiContext.completion_level_1', '1'),
    useEuiI18n('euiContext.completion_level_2', '2'),
    useEuiI18n('euiContext.completion_level_3', '3'),
    useEuiI18n('euiContext.completion_level_4', '4'),
  ]

  const completion_color = [
    'text',
    'text',
    'secondary',
    'primary',
    'accent',
    'danger',
  ]

  const getCompletionTitle = (selected: number | undefined, percent: number | undefined): string => {
    let idx = selected ? selected + 1 : 0;
    let percentTxt = percent !== undefined ? (' - ' + Math.floor(percent) + '%') : '';
    return (completion_names[idx] || completion_names[0]) + percentTxt;
  }

  const selectedChanged = (id: number) => {
    setSelected(id);
    item.completion = id;
    updateItem(item);
    setIsOpen(false);
  };

  const button = (
    <EuiBadge
      title={getCompletionTitle(selected, item.completionPercent)}
      onClick={() => { setIsOpen(!isOpen) }}
      color={selected ? completion_color[selected + 1] : 'default'}
      onClickAriaLabel={useEuiI18n('euiContext.completion_click_to_edit', 'Click to edit completion')} >
      {getCompletionTitle(selected, undefined)}
    </EuiBadge>
  )
  return (
    <EuiPopover
      ownFocus
      button={button}
      closePopover={() => { setIsOpen(false) }}
      anchorPosition={'downCenter'}
      isOpen={isOpen}>
      <EuiFlexGroup wrap gutterSize="xs" >
        <EuiButton
          fill={selected === 1}
          color={completion_color[2] as ButtonColor}
          onClick={() => { selectedChanged(1) }}
          size='s'
        >
          {completion_names[2]}
        </EuiButton>
        <EuiButton
          fill={selected === 2}
          color={completion_color[3] as ButtonColor}
          onClick={() => { selectedChanged(2) }}
          size='s'
        >
          {completion_names[3]}
        </EuiButton>
        <EuiButton
          fill={selected === 3}
          color={completion_color[4] as ButtonColor}
          onClick={() => { selectedChanged(3) }}
          size='s'
        >
          {completion_names[4]}
        </EuiButton>
        <EuiButton
          fill={selected === 4}
          color={completion_color[5] as ButtonColor}
          onClick={() => { selectedChanged(4) }}
          size='s'
        >
          {completion_names[5]}
        </EuiButton>
        <EuiButton
          fill={selected === 0}
          color={completion_color[1] as ButtonColor}
          onClick={() => { selectedChanged(0) }}
          size='s'
        >
          {completion_names[1]}
        </EuiButton>
      </EuiFlexGroup>
      <EuiPopoverFooter>
        <EuiI18n token='euiContext.completion_popup_footer' default='Set Result'></EuiI18n>
      </EuiPopoverFooter>
    </EuiPopover>
  );
}

export default ResultPopover
