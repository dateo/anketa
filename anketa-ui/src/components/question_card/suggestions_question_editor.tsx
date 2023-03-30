import React, { useContext, useState, useEffect, type FocusEvent } from 'react'
import { EuiComboBox, type EuiComboBoxOptionOption } from '@elastic/eui'
import { AnketaContext } from '../context_provider'
import { type SuggestionsQuestion, type TextMessage } from 'anketa-core'

export interface SuggestionsQuestionEditorProps {
  question: SuggestionsQuestion
  setValue: (val: string, reevaluate?: boolean) => void
  invalid: boolean
}

export const SuggestionsQuestionEditor = ({ question, setValue, invalid }: SuggestionsQuestionEditorProps): JSX.Element => {
  const ctx = useContext(AnketaContext)

  const [options, setOptions] = useState(new Array<EuiComboBoxOptionOption<string>>())
  const [selected, setSelected] = useState(new Array<EuiComboBoxOptionOption<string>>())

  useEffect(() => {
    const opts: Array<EuiComboBoxOptionOption<string>> = []
    const sel: Array<EuiComboBoxOptionOption<string>> = []
    question.getOptions(ctx).forEach((v: TextMessage, k: string) => {
      const lbl = ctx.i18nContext.render(v)
      const option: EuiComboBoxOptionOption<string> = {
        key: k,
        label: lbl
      }
      if (lbl === question.fact.raw?.toString()) {
        sel.push(option)
      }
      opts.push(option)
    })
    if ((sel.length === 0) && (question.fact.raw?.toString()) && (question.fact.raw?.toString() !== '')) {
      const option: EuiComboBoxOptionOption<string> = {
        key: question.fact.raw?.toString() ?? '?',
        label: question.fact.raw?.toString() ?? '?'
      }
      sel.push(option)
      opts.push(option)
    }
    setSelected(sel)
    setOptions(opts)
  }, [ctx, question, question.fact.raw, ctx.locale])

  const onCreateOption = (searchValue: string, flattenedOptions: EuiComboBoxOptionOption[] = []): void => {
    if (!searchValue) {
      return
    }

    const normalizedSearchValue = searchValue.trim().toLowerCase()

    if (!normalizedSearchValue) {
      return
    }

    const newOption = {
      label: searchValue
    }

    // Create the option if it doesn't exist.
    if (
      flattenedOptions.findIndex(
        (option) => option.label.trim().toLowerCase() === normalizedSearchValue
      ) === -1
    ) {
      setOptions([...options, newOption])
    }

    // Select the option.
    setSelected((prevSelected) => [...prevSelected, newOption])
  }

  return (
    <EuiComboBox
      key={question.path}
      placeholder={ctx.i18nContext.render(question.placeholder)}
      options={options}
      isInvalid={invalid}
      selectedOptions={selected}
      singleSelection={{ asPlainText: true }}
      onCreateOption={onCreateOption}
      onChange={(options: Array<EuiComboBoxOptionOption<string>>) => {
        if ((options.length > 0) && (options[0].label !== undefined)) {
          setValue(options[0].label)
        } else {
          setValue('')
        }
      }}
      onBlur={(e: FocusEvent<HTMLInputElement>) => { setValue(e.target.value, true) }}
    />
  )
}
