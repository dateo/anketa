import React, { type ChangeEvent, useContext, useState, useEffect, type FocusEvent } from 'react';
import {
  EuiSelect,
  type EuiSelectOption,
  EuiFlexItem,
  EuiFormRow,
  EuiFieldText,
  EuiFieldNumber,
  EuiComboBox,
  EuiRadioGroup,
  type EuiRadioGroupOption,
  type EuiComboBoxOptionOption,
  EuiRadio,
  EuiTextArea,
  EuiMarkdownEditor,
  getDefaultEuiMarkdownParsingPlugins,
} from '@opensearch-project/oui';
import { AnketaContext, EvaluationContext } from '../context_provider';
import {
  OpenQuestion,
  OptionsQuestion,
  DateQuestion,
  NumericQuestion,
  SuggestionsQuestion,
  Severity,
  type TextMessage,
  type Question,
  OptionsValidator,
  type NumericValidator,
  type EvaluatorValue,
  type TextValidator,
  ValidatorType,
  ComplexQuestion,
  MultiSelectOptionsQuestion,
} from '@dateo/anketa-core';
import { SuggestionsQuestionEditor } from './suggestions_question_editor';
import { DateQuestionEditor } from './date_question_editor';

import { remarkMermaidPlugin } from '../question_card/mermaid_plugin';
import { remarkSimplePlantumlPlugin } from '../question_card/plantuml_plugin';
import { ComplexQuestionEditor } from './complex_question_editor';
import { uiText } from '../../common/ui_text';

export interface QuestionCardProps {
  question: Question<EvaluatorValue>;
}

export const QuestionCard = ({ question }: QuestionCardProps): JSX.Element => {
  const ctx = useContext(AnketaContext);
  const evalCtx = useContext(EvaluationContext);
  const [invalid, setInvalid] = useState(false);
  const [displayMode, setDisplayMode] = useState('block');
  const [errors, setErrors] = useState(new Array<string>());

  function setValue(val: EvaluatorValue, revaluate?: boolean): void {
    question.setFactValue(val);
    const evaluationResult = question.validate(ctx);

    if (revaluate !== false) {
      if (!evaluationResult.diagnostics.hasProblems) {
        ctx.reevaluate();
      }
    }

    const errorList = new Array<string>();
    if (errors.length > 0 || (revaluate !== false && evaluationResult.diagnostics.hasError)) {
      for (const diag of evaluationResult.diagnostics) {
        if (diag.severity === Severity.Error) {
          errorList.push(ctx.i18nContext.render(diag.summary));
        }
      }
    }
    setErrors(errorList);
    setInvalid(evaluationResult.hasProblems);
    evalCtx.nextEvaluationId();
    if (!evaluationResult.diagnostics.hasError && revaluate) {
      ctx.saveToBrowser();
    }
  }

  function getOpenQuestionEditor(question: OpenQuestion): JSX.Element {
    if (question.validator && question.validator.type === ValidatorType.Markdown) {
      const parsingList = getDefaultEuiMarkdownParsingPlugins();
      parsingList.splice(2, 1);
      /*
      const emoticonPlugin = parsingList[2]
      if (emoticonPlugin) {
        (emoticonPlugin as any[])[1].emoticon = false
      }
      */
      // parsingList.push(remarkMermaidPlugin)
      parsingList.unshift([remarkSimplePlantumlPlugin, {}]);
      parsingList.unshift([remarkMermaidPlugin, { key: question.path.replaceAll('.', '_') }]);

      return (
        <EuiMarkdownEditor
          style={{ marginRight: '2em', width: '100%' }}
          aria-label={ctx.i18nContext.render(question.description)}
          parsingPluginList={parsingList}
          editorId={question.path}
          placeholder={ctx.i18nContext.render(question.placeholder)}
          initialViewMode="viewing"
          value={question.fact.toString()}
          onChange={(value: string) => {
            setValue(value, false);
          }}
        />
      );
    }

    if (question.validator && question.validator.type === ValidatorType.Text) {
      const validator = question.getValidator<TextValidator>();
      if (validator?.multiLine) {
        return (
          <EuiTextArea
            name={question.path}
            placeholder={ctx.i18nContext.render(question.placeholder)}
            isInvalid={invalid}
            readOnly={question.readonly}
            value={question.fact.toString()}
            onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
              setValue(e.target.value, false);
            }}
            onBlur={(e: ChangeEvent<HTMLTextAreaElement>) => {
              setValue(e.target.value);
            }}
          />
        );
      }
    }
    return (
      <EuiFieldText
        name={question.path}
        placeholder={ctx.i18nContext.render(question.placeholder)}
        isInvalid={invalid}
        readOnly={question.readonly}
        value={question.fact.toString()}
        onChange={(e: ChangeEvent<HTMLInputElement>) => {
          setValue(e.target.value, false);
        }}
        onBlur={(e: FocusEvent<HTMLInputElement>) => {
          setValue(e.target.value, true);
        }}
      />
    );
  }

  function getNumericQuestionEditor(question: NumericQuestion): JSX.Element {
    const validator = question.getValidator<NumericValidator>();
    const min = validator?.min ? question.getValidator<NumericValidator>()?.min : undefined;
    const max = validator?.max ? question.getValidator<NumericValidator>()?.max : undefined;
    let val: number | undefined = question.fact.getFloatValue(ctx.i18nContext);
    if (isNaN(val)) {
      val = undefined;
    }

    return (
      <EuiFieldNumber
        name={question.path}
        placeholder={ctx.i18nContext.render(question.placeholder)}
        isInvalid={invalid}
        min={min}
        max={max}
        value={val}
        readOnly={question.readonly}
        onChange={(e: ChangeEvent<HTMLInputElement>) => {
          setValue(e.target.value, false);
        }}
        onBlur={(e: ChangeEvent<HTMLInputElement>) => {
          setValue(e.target.value, true);
        }}
      />
    );
  }

  function getOptionsQuestionEditor(question: OptionsQuestion): JSX.Element {
    const count = question.getOptions(ctx).size;
    if (count < 4) {
      return getOptionsQuestionRadio(question);
    } else if (count < 8) {
      return getTable(question);
    }
    if (count > 250) {
      return getOptionsQuestionCombo(question);
    }
    return getOptionsQuestionSelect(question);
  }

  // The selection is read from the fact on every render (it is the single
  // source of truth) and changes go through setValue, so they are validated,
  // re-evaluated and saved like every other answer.
  function getMultiQuestionEditor(question: MultiSelectOptionsQuestion): JSX.Element {
    const options: Array<EuiComboBoxOptionOption<string>> = [];
    question.getOptions(ctx).forEach((v: TextMessage, k: string) => {
      options.push({ value: k, label: ctx.i18nContext.render(v) });
    });
    const raw = question.fact.raw;
    const selected = (Array.isArray(raw) ? (raw as string[]) : []).map(
      (value) => options.find((o) => o.value === value) ?? { value, label: value }
    );
    return (
      <EuiComboBox
        key={question.path}
        placeholder={ctx.i18nContext.render(question.placeholder)}
        options={options}
        selectedOptions={selected}
        isInvalid={invalid}
        isDisabled={question.readonly}
        onChange={(selection: Array<EuiComboBoxOptionOption<string>>) => {
          setValue(
            selection.map((o) => o.value ?? o.label),
            true
          );
        }}
        isClearable={true}
        fullWidth={false}
      />
    );
  }

  /** A scale (degree of fulfilment, level): one row of radio pills that wraps when narrow. */
  function getTable(q: OptionsQuestion): JSX.Element {
    const items: JSX.Element[] = [];
    q.getOptions(ctx).forEach((value: TextMessage, key: string) => {
      items.push(
        <label className="scale-opt" key={q.path + '.' + key}>
          <input
            type="radio"
            name={q.path}
            value={key}
            checked={q.fact.toString() === key}
            onChange={() => {
              setValue(key, true);
            }}
          />
          <span>{ctx.i18nContext.render(value)}</span>
        </label>
      );
    });
    return (
      <div className="scale" role="radiogroup" aria-label={ctx.i18nContext.render(q.title)}>
        {items}
      </div>
    );
  }

  function getOptionsQuestionRadio(question: OptionsQuestion): JSX.Element {
    const opts = new Array<EuiRadioGroupOption>();
    question.getOptions(ctx).forEach((v: TextMessage, k: string) => {
      const option: EuiRadioGroupOption = {
        id: question.path + '.' + k,
        label: ctx.i18nContext.render(v),
      };
      opts.push(option);
    });
    const selectedId = question.fact.raw
      ? question.path + '.' + question.fact.raw?.toString()
      : undefined;
    if (opts.length < 4) {
      return (
        <EuiRadioGroup
          key={question.path}
          options={opts}
          idSelected={selectedId}
          onChange={(id) => {
            setValue(id.substring(question.path.length + 1));
          }}
        ></EuiRadioGroup>
      );
    } else {
      // the option ids carry the question path; the answer is the key after it
      const items = new Array<JSX.Element>();
      opts.forEach((opt) => {
        const key = opt.id.substring(question.path.length + 1);
        items.push(
          <EuiRadio
            label={opt.label}
            checked={selectedId === opt.id}
            name={question.path}
            id={opt.id}
            key={opt.id}
            onChange={() => {
              setValue(key);
            }}
          ></EuiRadio>
        );
      });
      return <div className="radio-list">{items}</div>;
    }
  }

  function getOptionsQuestionSelect(question: OptionsQuestion): JSX.Element {
    const opts: EuiSelectOption[] = [];

    if (
      !question.required ||
      question.fact.raw === undefined ||
      question.fact.raw.toString() === ''
    ) {
      const option: EuiSelectOption = {
        value: '',
        text: ctx.i18nContext.render(ctx.messages.get(OptionsValidator.options_choose)),
      };
      opts.push(option);
    }

    question.getOptions(ctx).forEach((v: TextMessage, k: string) => {
      const option: EuiSelectOption = {
        value: k,
        text: ctx.i18nContext.render(v),
      };
      opts.push(option);
    });

    return (
      <EuiSelect
        key={question.path}
        placeholder={ctx.i18nContext.render(question.placeholder)}
        options={opts}
        value={question.fact.raw?.toString()}
        onChange={(e: ChangeEvent<HTMLSelectElement>) => {
          setValue(e.target.value);
        }}
      />
    );
  }

  function getOptionsQuestionCombo(question: OptionsQuestion): JSX.Element {
    const opts: Array<EuiComboBoxOptionOption<string>> = [];
    const sel: Array<EuiComboBoxOptionOption<string>> = [];
    question.getOptions(ctx).forEach((v: TextMessage, k: string) => {
      const option: EuiComboBoxOptionOption<string> = {
        key: k,
        label: ctx.i18nContext.render(v),
      };
      if (k === question.fact.raw?.toString()) {
        sel.push(option);
      }
      opts.push(option);
    });
    return (
      <EuiComboBox<string>
        key={question.path}
        placeholder={ctx.i18nContext.render(question.placeholder)}
        options={opts}
        selectedOptions={sel}
        onChange={(options: Array<EuiComboBoxOptionOption<string>>) => {
          if (options.length > 0 && options[0].key !== undefined) {
            setValue(options[0].key);
          } else {
            setValue('');
          }
        }}
      />
    );
  }

  function getEditor(question: Question<EvaluatorValue>): JSX.Element {
    if (question instanceof OpenQuestion) {
      return getOpenQuestionEditor(question);
    }
    if (question instanceof DateQuestion) {
      return (
        <DateQuestionEditor
          question={question}
          setValue={setValue}
          invalid={invalid}
        ></DateQuestionEditor>
      );
    }
    if (question instanceof SuggestionsQuestion) {
      return (
        <SuggestionsQuestionEditor
          question={question}
          setValue={setValue}
          invalid={invalid}
        ></SuggestionsQuestionEditor>
      );
    }
    if (question instanceof OptionsQuestion) {
      return getOptionsQuestionEditor(question);
    }
    if (question instanceof NumericQuestion) {
      return getNumericQuestionEditor(question);
    }
    if (question instanceof ComplexQuestion) {
      return (
        <ComplexQuestionEditor
          question={question}
          setValue={setValue}
          invalid={invalid}
        ></ComplexQuestionEditor>
      );
    }
    if (question instanceof MultiSelectOptionsQuestion) {
      return getMultiQuestionEditor(question);
    }
    return <pre>Unsupported Question Type</pre>;
  }

  useEffect(() => {
    setDisplayMode(question.visible ? 'block' : 'none');
  }, [evalCtx.evaluationId, invalid, question.visible, question.id, displayMode]);

  // required is the rule, so only optional questions are marked (dateo FormField)
  const label = (
    <>
      {ctx.i18nContext.render(question.title)}
      {question.required ? null : (
        <span className="q-optional"> ({uiText(ctx.locale).optional})</span>
      )}
    </>
  );

  return (
    <EuiFlexItem
      key={question.path}
      grow={false}
      className="q"
      id={question.path}
      style={{ display: displayMode }}
    >
      <EuiFormRow
        label={label}
        hasEmptyLabelSpace={false}
        helpText={ctx.i18nContext.render(question.description)}
        isInvalid={invalid}
        fullWidth={true}
        error={errors}
      >
        {getEditor(question)}
      </EuiFormRow>
      {ctx.childrenForItem(question)}
    </EuiFlexItem>
  );
};
