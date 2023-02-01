import React, { type ChangeEvent, useContext, useState, useEffect } from 'react'
import { EuiFlexItem, EuiFormRow, EuiFieldText } from '@elastic/eui'
import { AnketaContext } from '../context_provider'
import { Severity, type Question } from 'anketa-core'

export interface QuestionCardProps {
  question: Question
  language: string
}

export const QuestionCard = ({ question, language }: QuestionCardProps): JSX.Element => {
  const ctx = useContext(AnketaContext)
  const lang = useState(language)
  const [invalid, setInvalid] = useState(false)
  const [errors, setErrors] = useState(new Array<string>())

  function updateErrors (): void {
    if (question.validationContext.diagnostics.hasError) {
      const result = new Array<string>()
      for (const diag of question.validationContext.diagnostics) {
        if (diag.severity === Severity.Error) {
          result.push(ctx.i18nContext.render(diag.summary))
        }
      }
      setErrors(result)
    } else {
      setErrors(new Array<string>())
    }
  }

  function setValue (val: string): void {
    console.log('new value', val, lang)
    question.setAnswerValue(val)
    setInvalid(!question.validate())
    updateErrors()
  }

  useEffect(() => {
    updateErrors()
  }, [ctx.locale])

  return (
    <EuiFlexItem key={question.path}>
      <EuiFormRow
        label={ctx.i18nContext.render(question.title)}
        helpText={ctx.i18nContext.render(question.description)}
        isInvalid={invalid}
        error={errors}>
        <EuiFieldText
          name={question.path}
          placeholder={ctx.i18nContext.render(question.help)}
          isInvalid={invalid}
          onChange={(e: ChangeEvent<HTMLInputElement>) => { setValue(e.target.value) }
          } />
      </EuiFormRow>
      {ctx.childrenForItem(question)}
    </EuiFlexItem>
  )
}
