import React, { useContext, useEffect } from 'react'
import { AnketaContext } from '../context_provider'
import { type Action } from 'anketa-core'

export const ActionConsumer = (): JSX.Element => {
  const ctx = useContext(AnketaContext)
  const actionObserver = (action: Action): void => {
    alert('Action triggered:' + action.path)
  }

  useEffect(() => {
    ctx.attachActions(actionObserver)
    return () => {
      ctx.detachActions(actionObserver)
    }
  }, [ctx])

  return (<></>)
}
