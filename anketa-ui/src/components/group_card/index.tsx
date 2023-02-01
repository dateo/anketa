import React, { useContext } from 'react'
import { EuiPanel, EuiForm, EuiTitle, EuiFlexGroup } from '@elastic/eui'
import { AnketaContext } from '../context_provider'
import { type Group } from 'anketa-core'

export interface GroupCardProps {
  group: Group
}

export const GroupCard = ({ group }: GroupCardProps): JSX.Element => {
  const ctx = useContext(AnketaContext)
  return (
    <EuiPanel key={group.path} >
        <EuiTitle>
          <h4 title={ctx.i18nContext.render(group.description)}>{ctx.i18nContext.render(group.title)}</h4>
        </EuiTitle>
      <EuiForm key={group.path} component="form">
        <EuiFlexGroup style={{ maxWidth: '100%' }}>
          {ctx.childrenForItem(group)}
        </EuiFlexGroup>
      </EuiForm>
    </EuiPanel>
  )
}
