import React, { type MouseEventHandler, useContext, useState, useEffect } from 'react'
import { EuiButton } from '@elastic/eui'
import { AnketaContext, EvaluationContext } from '../context_provider'
import { type Hierarchical, MessageCollection, Question } from 'anketa-core'

export interface CatalogSubmitButtonProps {
  onClick?: MouseEventHandler<HTMLButtonElement>
}

export const CatalogSubmitButton = ({ onClick }: CatalogSubmitButtonProps): JSX.Element => {
  const ctx = useContext(AnketaContext)
  const evalCtx = useContext(EvaluationContext)
  const [valid, setValid] = useState(true)

  useEffect(() => {
    let newValid = true
    ctx.catalog.children.forAny((item: Hierarchical) => {
      if (item instanceof Question) {
        const testCtx = item.validate(ctx)
        if (testCtx.hasError) {
          newValid = false
        }
      }
    })
    setValid(newValid)
  }, [ctx, valid, evalCtx.evaluationId])

  return (
    <EuiButton disabled={!valid} type="submit" form="modalFormId" onClick={onClick} fill>
    { ctx.i18nContext.render(ctx.messages.get(MessageCollection.save)) }
  </EuiButton>
  )
}
