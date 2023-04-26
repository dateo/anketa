import React, { useContext } from 'react'
import { EuiDescribedFormGroup, EuiFormFieldset, EuiTitle } from '@elastic/eui'
import { AnketaContext } from '../context_provider'
import { type Group } from 'anketa-core'

export interface GroupCardProps {
  group: Group
}

export const GroupCard = ({ group }: GroupCardProps): JSX.Element => {
  const ctx = useContext(AnketaContext)

  if (!group.visible) {
    return <div></div>
  }
  if (group.description) {
    return (
      <EuiDescribedFormGroup
          title={(<EuiTitle size='xxxs'>
          <h4 title={ctx.i18nContext.render(group.help)}>{ctx.i18nContext.render(group.title)}</h4>
          </EuiTitle>)}
          fullWidth={false}
          description={<p>{ctx.i18nContext.render(group.description)}</p>}>
        {ctx.childrenForItem(group)}
      </EuiDescribedFormGroup>
    )
  }
  return (
  <EuiFormFieldset key={group.id}>
    <EuiTitle size='xxxs'>
        <h5 title={ctx.i18nContext.render(group.help)}>{ctx.i18nContext.render(group.title)}</h5>
      </EuiTitle>
    {ctx.childrenForItem(group)}
  </EuiFormFieldset>
  )
}
