import React, { useContext } from 'react';
import { EuiForm } from '@opensearch-project/oui';
import { AnketaContext, EvaluationContext } from '../context_provider';

export interface CatalogCardProps {
  showTitle?: boolean;
}

/** The focused part of the catalog in one card. */
export const CatalogCard = ({ showTitle }: CatalogCardProps): JSX.Element => {
  const ctx = useContext(AnketaContext);
  const evalCtx = useContext(EvaluationContext);
  return (
    <div className="card catalog-card">
      {showTitle !== false ? <h2>{ctx.i18nContext.render(ctx.catalog.title)}</h2> : null}
      <EuiForm component="form" className="markDownContainer" onSubmit={(e) => e.preventDefault()}>
        {ctx.childrenForItem(ctx.catalog, evalCtx.focusItem)}
      </EuiForm>
    </div>
  );
};
