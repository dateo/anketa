import React, { useContext } from 'react'
import { EuiPanel, EuiTitle } from '@elastic/eui'
import { AnketaContext } from '../context_provider'
// import { ExecutionContext, I18nContext, Catalog, ValidationContext } from 'anketa-core'

export const CatalogCard = (props: any): JSX.Element => {
  const ctx = useContext(AnketaContext)
  return (
    <EuiPanel
      hasBorder={true}
      grow={true}
      color='subdued'>
        <EuiTitle>
          <h3>{ctx.i18nContext.render(ctx.catalog.title)}</h3>
        </EuiTitle>
        {ctx.childrenForItem(ctx.catalog)}
      </EuiPanel>
  )
}
