import React, { useContext } from 'react'
import { EuiForm, EuiPanel, EuiTitle } from '@elastic/eui'
import { AnketaContext, EvaluationContext } from '../context_provider'

export const CatalogCard = (props: any): JSX.Element => {
  const ctx = useContext(AnketaContext)
  const evalCtx = useContext(EvaluationContext)
  return (
    <EuiPanel
      hasBorder={true}
      grow={true}
      color='subdued'>
        <EuiTitle>
          <h3>{ctx.i18nContext.render(ctx.catalog.title)}</h3>
        </EuiTitle>
        <EuiForm component="form" className="markDownContainer">
          {ctx.childrenForItem(ctx.catalog, evalCtx.focusItem)}
        </EuiForm>
      </EuiPanel>
  )
}
