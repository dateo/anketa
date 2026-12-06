import React, { useContext } from 'react';
import { AnketaContext, EvaluationContext } from '../context_provider';
import {
  type LikertQuestion,
  type TextMessage,
  type Matrix,
  type Hierarchical,
} from '@dateo/anketa-core';
import { uiText } from '../../common/ui_text';

export interface MatrixCardProps {
  matrix: Matrix;
  stripes?: boolean;
}

/**
 * A Likert matrix: one row per statement, one column per answer. The table scrolls
 * inside its own box, and below 640px each statement stacks its answers (issue #11).
 */
export const MatrixCard = ({ matrix }: MatrixCardProps): JSX.Element | null => {
  const ctx = useContext(AnketaContext);
  const evalCtx = useContext(EvaluationContext);
  const t = uiText(ctx.locale);

  if (!matrix.visible || matrix.children.size === 0) {
    return null;
  }

  function setValue(question: LikertQuestion, val: string): void {
    question.setFactValue(parseInt(val));
    ctx.reevaluate();
    evalCtx.nextEvaluationId();
    ctx.saveToBrowser();
  }

  const questions: LikertQuestion[] = [];
  matrix.children.forEach((item: Hierarchical) => {
    questions.push(item as LikertQuestion);
  });
  const options: Array<[string, string]> = [];
  questions[0].getOptions(ctx).forEach((value: TextMessage, key: string) => {
    options.push([key, ctx.i18nContext.render(value)]);
  });
  const description = ctx.i18nContext.render(matrix.description);

  return (
    <fieldset className="q likert" id={matrix.path}>
      <legend className="q-label" title={ctx.i18nContext.render(matrix.help)}>
        {ctx.i18nContext.render(matrix.title)}
      </legend>
      {description !== '' ? <p className="q-help">{description}</p> : null}
      <div className="tbl-wrap">
        <table className="tbl likert-tbl">
          <thead>
            <tr>
              <th scope="col">
                <span className="sr">{t.statement}</span>
              </th>
              {options.map(([key, label]) => (
                <th scope="col" key={key}>
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {questions.map((q) => (
              <tr key={q.path} style={{ display: q.visible ? undefined : 'none' }}>
                <th scope="row">{ctx.i18nContext.render(q.title)}</th>
                {options.map(([key, label]) => (
                  <td key={key}>
                    <label>
                      <input
                        type="radio"
                        name={q.path}
                        value={key}
                        checked={q.fact.toString() === key}
                        onChange={() => setValue(q, key)}
                      />
                      <span className="likert-opt">{label}</span>
                    </label>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </fieldset>
  );
};
