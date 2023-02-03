import React, { type ChangeEvent, useContext, useState, useEffect, useCallback } from 'react'
import { EuiSelect, type EuiSelectOption, EuiFlexItem, EuiFormRow, EuiFieldText, EuiComboBox, EuiRadioGroup, type EuiRadioGroupOption, type EuiComboBoxOptionOption } from '@elastic/eui'
import { AnketaContext } from '../context_provider'
import { OpenQuestion, OptionsQuestion, Severity, type TextMessage, type Question, ValidationContext, Answer } from 'anketa-core'

export interface QuestionCardProps {
  question: Question
  language: string
}

export const QuestionCard = ({ question, language }: QuestionCardProps): JSX.Element => {
  const ctx = useContext(AnketaContext)
  const lang = useState(language)
  const [invalid, setInvalid] = useState(false)
  const [errors, setErrors] = useState(new Array<string>())
  const [validationContext, setValidationContext] = useState(new ValidationContext(new Answer('')))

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

  function setValue (val: string): void {
    console.log('new value', val, lang)
    question.setAnswerValue(val)
    setValidationContext(question.validate(ctx))
    setInvalid(validationContext.diagnostics.hasProblems)
    updateErrors()
  }

  function getOpenQuestionEditor (question: OpenQuestion): JSX.Element {
    return (
      <EuiFieldText
        name={question.path}
        placeholder={ctx.i18nContext.render(question.help)}
        isInvalid={invalid}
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
    const options = new Array<EuiRadioGroupOption>()
    question.getOptions(ctx).forEach((v: TextMessage, k: string) => {
      const option: EuiRadioGroupOption = {
        id: k,
        label: ctx.i18nContext.render(v)
      }
      options.push(option)
    })
    return (
      <EuiRadioGroup
        key={question.path}
        options={options}
        idSelected={question.answer.raw?.toString()}
        onChange={(id) => { setValue(id) }}
        >
      </EuiRadioGroup>
    )
  }

  function getOptionsQuestionSelect (question: OptionsQuestion): JSX.Element {
    const options: EuiSelectOption[] = []
    question.getOptions(ctx).forEach((v: TextMessage, k: string) => {
      const option: EuiSelectOption = {
        value: k,
        text: ctx.i18nContext.render(v)
      }
      options.push(option)
    })
    return (
      <EuiSelect
        key={question.path}
        placeholder={ctx.i18nContext.render(question.help)}
        options={options}
        value={question.answer.raw?.toString()}
        onChange={(e: ChangeEvent<HTMLSelectElement>) => { setValue(e.target.value) }}/>
    )
  }

  function getOptionsQuestionCombo (question: OptionsQuestion): JSX.Element {
    const options: Array<EuiComboBoxOptionOption<string>> = []
    const selected: Array<EuiComboBoxOptionOption<string>> = []
    question.getOptions(ctx).forEach((v: TextMessage, k: string) => {
      const option: EuiComboBoxOptionOption<string> = {
        key: k,
        label: ctx.i18nContext.render(v)
      }
      if (k === question.answer.raw?.toString()) {
        selected.push(option)
      }
      options.push(option)
    })
    return (
      <EuiComboBox<string>
        key={question.path}
        placeholder={ctx.i18nContext.render(question.help)}
        options={options}
        selectedOptions={selected}
        onChange={(options: Array<EuiComboBoxOptionOption<string>>) => {
          console.log(options)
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

  function getEditor (question: Question): JSX.Element {
    if (question instanceof OpenQuestion) {
      return getOpenQuestionEditor(question)
    }
    if (question instanceof OptionsQuestion) {
      return getOptionsQuestionEditor(question)
    }
    return (
      <pre>Unsupported Question Type</pre>
    )
  }

  useEffect(() => {
    updateErrors()
  }, [ctx.locale, updateErrors])

  return (
    <EuiFlexItem key={question.path}>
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
