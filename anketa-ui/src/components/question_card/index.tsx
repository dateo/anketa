import React, { type ChangeEvent, useContext, useState, useEffect, useCallback } from 'react'
import { EuiSelect, type EuiSelectOption, EuiFlexItem, EuiFormRow, EuiFieldText, EuiFieldNumber, EuiComboBox, EuiRadioGroup, type EuiRadioGroupOption, type EuiComboBoxOptionOption } from '@elastic/eui'
import { AnketaContext, EvaluationContext } from '../context_provider'
import { OpenQuestion, OptionsQuestion, DateQuestion, NumericQuestion, SuggestionsQuestion, Severity, type TextMessage, type Question, ValidationContext, Fact, OptionsValidator, type NumericValidator, type EvaluatorValue } from 'anketa-core'
import { SuggestionsQuestionEditor } from './suggestions_question_editor'
import { DateQuestionEditor } from './date_question_editor'

export interface QuestionCardProps {
  question: Question<EvaluatorValue>
}

export const QuestionCard = ({ question }: QuestionCardProps): JSX.Element => {
  const ctx = useContext(AnketaContext)
  const evalCtx = useContext(EvaluationContext)
  const [invalid, setInvalid] = useState(false)
  const [displayMode, setDisplayMode] = useState('block')
  const [errors, setErrors] = useState(new Array<string>())
  const [validationContext, setValidationContext] = useState(new ValidationContext(new Fact('')))

  const updateErrors = useCallback(() => {
    if (validationContext.diagnostics.hasError) {
      const result = new Array<string>()
      for (const diag of validationContext.diagnostics) {
        if (diag.severity === Severity.Error) {
          result.push(ctx.i18nContext.render(diag.summary))
        }
      }
      setErrors(result)
    } else {
      setErrors(new Array<string>())
    }
  }, [ctx.i18nContext, validationContext.diagnostics])

  function setValue (val: EvaluatorValue): void {
    // console.trace(question.id, 'setValue', val)
    question.setFactValue(val)
    setValidationContext(question.validate(ctx))
    setInvalid(validationContext.diagnostics.hasProblems)
    ctx.reevaluate()
    updateErrors()
    evalCtx.nextEvaluationId()
  }

  function getOpenQuestionEditor (question: OpenQuestion): JSX.Element {
    return (
      <EuiFieldText
        name={question.path}
        placeholder={ctx.i18nContext.render(question.placeholder)}
        isInvalid={invalid}
        readOnly={question.readonly}
        onChange={(e: ChangeEvent<HTMLInputElement>) => { setValue(e.target.value) }}/>
    )
  }

  function getNumericQuestionEditor (question: NumericQuestion): JSX.Element {
    const validator = question.getValidator<NumericValidator>()
    const min = (validator?.min) ? question.getValidator<NumericValidator>()?.min : undefined
    const max = (validator?.max) ? question.getValidator<NumericValidator>()?.max : undefined
    let val: number | undefined = question.fact.getFloatValue(ctx.i18nContext)
    if (isNaN(val)) {
      val = undefined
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
        onChange={(e: ChangeEvent<HTMLInputElement>) => { setValue(e.target.value) }}/>
    )
  }

  function getOptionsQuestionEditor (question: OptionsQuestion): JSX.Element {
    const count = question.getOptions(ctx).size
    if (count < 7) {
      return getOptionsQuestionRadio(question)
    }
    if (count > 250) {
      return getOptionsQuestionCombo(question)
    }
    return getOptionsQuestionSelect(question)
  }

  function getOptionsQuestionRadio (question: OptionsQuestion): JSX.Element {
    const opts = new Array<EuiRadioGroupOption>()
    question.getOptions(ctx).forEach((v: TextMessage, k: string) => {
      const option: EuiRadioGroupOption = {
        id: question.path + '.' + k,
        label: ctx.i18nContext.render(v)
      }
      opts.push(option)
    })
    const selectedId = question.fact.raw ? question.path + '.' + question.fact.raw?.toString() : undefined
    return (
      <EuiRadioGroup
        key={question.path}
        options={opts}
        idSelected={selectedId}
        onChange={(id) => { setValue(id.substring(question.path.length + 1)) }}
        >
      </EuiRadioGroup>
    )
  }

  function getOptionsQuestionSelect (question: OptionsQuestion): JSX.Element {
    const opts: EuiSelectOption[] = []

    if ((!question.required) || question.fact.raw === undefined || question.fact.raw.toString() === '') {
      const option: EuiSelectOption = {
        value: '',
        text: ctx.i18nContext.render(ctx.messages.get(OptionsValidator.options_choose))
      }
      opts.push(option)
    }

    question.getOptions(ctx).forEach((v: TextMessage, k: string) => {
      const option: EuiSelectOption = {
        value: k,
        text: ctx.i18nContext.render(v)
      }
      opts.push(option)
    })

    return (
      <EuiSelect
        key={question.path}
        placeholder={ctx.i18nContext.render(question.placeholder)}
        options={opts}
        value={question.fact.raw?.toString()}
        onChange={(e: ChangeEvent<HTMLSelectElement>) => { setValue(e.target.value) }}/>
    )
  }

  function getOptionsQuestionCombo (question: OptionsQuestion): JSX.Element {
    const opts: Array<EuiComboBoxOptionOption<string>> = []
    const sel: Array<EuiComboBoxOptionOption<string>> = []
    question.getOptions(ctx).forEach((v: TextMessage, k: string) => {
      const option: EuiComboBoxOptionOption<string> = {
        key: k,
        label: ctx.i18nContext.render(v)
      }
      if (k === question.fact.raw?.toString()) {
        sel.push(option)
      }
      opts.push(option)
    })
    return (
      <EuiComboBox<string>
        key={question.path}
        placeholder={ctx.i18nContext.render(question.placeholder)}
        options={opts}
        selectedOptions={sel}
        onChange={(options: Array<EuiComboBoxOptionOption<string>>) => {
          if ((options.length > 0) && (options[0].key !== undefined)) {
            setValue(options[0].key)
          } else {
            setValue('')
          }
        }
        }
        />
    )
  }

  function getEditor (question: Question<EvaluatorValue>): JSX.Element {
    if (question instanceof OpenQuestion) {
      return getOpenQuestionEditor(question)
    }
    if (question instanceof DateQuestion) {
      return (<DateQuestionEditor question={question} setValue={setValue} invalid={invalid}></DateQuestionEditor>)
    }
    if (question instanceof SuggestionsQuestion) {
      return (<SuggestionsQuestionEditor question={question} setValue={setValue} invalid={invalid}></SuggestionsQuestionEditor>)
    }
    if (question instanceof OptionsQuestion) {
      return getOptionsQuestionEditor(question)
    }
    if (question instanceof NumericQuestion) {
      return getNumericQuestionEditor(question)
    }
    return (
      <pre>Unsupported Question Type</pre>
    )
  }

  useEffect(() => {
    updateErrors()
  }, [ctx.locale, updateErrors])

  useEffect(() => {
    setDisplayMode(question.visible ? 'block' : 'none')
  }, [evalCtx.evaluationId, question.visible, question.id, displayMode])

  return (
    <EuiFlexItem key={question.path}
      grow={false}
      style={{ display: displayMode, minWidth: '200px', width: '100%' }}>
      <EuiFormRow
        label={ctx.i18nContext.render(question.title)}
        helpText={ctx.i18nContext.render(question.description)}
        isInvalid={invalid}
        error={errors}>
        {getEditor(question)}
      </EuiFormRow>
      {ctx.childrenForItem(question)}
    </EuiFlexItem>
  )
}
