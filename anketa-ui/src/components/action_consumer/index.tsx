import React, { useContext, useEffect } from 'react';
import { AnketaContext } from '../context_provider';
import { type Action } from 'anketa-core';

export const ActionConsumer = (): JSX.Element => {
  const ctx = useContext(AnketaContext);
  const actionObserver = (action: Action): void => {
    if (action.id === 'save') {
      console.warn('Current Catalog values:', ctx.catalog.factsToObject());
    } else {
      alert('Action triggered:' + action._id);
    }
  };

  useEffect(() => {
    ctx.attachActions(actionObserver);
    return () => {
      ctx.detachActions(actionObserver);
    };
  }, [ctx]);

  return <></>;
};
