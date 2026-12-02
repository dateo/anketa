import React, { useContext, useEffect } from 'react';
import { AnketaContext } from '../context_provider';
import { type Action } from '@dateo/anketa-core';

export const ActionConsumer = (): JSX.Element => {
  const ctx = useContext(AnketaContext);

  useEffect(() => {
    const actionObserver = (action: Action): void => {
      if (action.id === 'save') {
        ctx.saveToBrowser();
      } else {
        alert('Action triggered:' + action._id);
      }
    };
    ctx.attachActions(actionObserver);
    return () => {
      ctx.detachActions(actionObserver);
    };
  }, [ctx]);

  return <></>;
};
