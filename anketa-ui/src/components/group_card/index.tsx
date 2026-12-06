import React, { useContext } from 'react';
import { AnketaContext } from '../context_provider';
import { type Group } from '@dateo/anketa-core';
import { MarkdownText } from '../markdown_text';

export interface GroupCardProps {
  group: Group;
}

/** A group of questions: a titled block with a hairline above, its questions below. */
export const GroupCard = ({ group }: GroupCardProps): JSX.Element | null => {
  const ctx = useContext(AnketaContext);

  if (!group.visible) {
    return null;
  }
  return (
    <fieldset className="group" id={group.path}>
      <legend className="group-title" title={ctx.i18nContext.render(group.help)}>
        {ctx.i18nContext.render(group.title)}
      </legend>
      {group.description ? (
        <div className="group-desc">
          <MarkdownText text={group.description} />
        </div>
      ) : null}
      <div className="group-body">{ctx.childrenForItem(group)}</div>
    </fieldset>
  );
};
