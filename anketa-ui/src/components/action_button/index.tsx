import React, { useContext } from 'react';
import { EuiButton } from '@opensearch-project/oui';
import { AnketaContext } from '../context_provider';
import { type Action } from '@dateo/anketa-core';

export interface ActionButtonProps {
  action: Action;
}

export const ActionButton = ({ action }: ActionButtonProps): JSX.Element => {
  const ctx = useContext(AnketaContext);

  const onClick = (): void => {
    ctx.onAction(action);
  };

  return (
    <EuiButton
      disabled={!action.enabled}
      onClick={onClick}
      title={ctx.i18nContext.render(action.help)}
      fill
    >
      {ctx.i18nContext.render(action.title)}
    </EuiButton>
  );
};
