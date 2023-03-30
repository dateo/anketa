import React, { useContext, useState } from 'react'
import { AnketaContext } from '../context_provider'
import { MessageCollection, type ComplexQuestion, type EvaluatorValue, type Link } from 'anketa-core'
import { EuiButton, EuiButtonEmpty, EuiButtonIcon, EuiCode, EuiForm, EuiModal, EuiModalBody, EuiModalFooter, EuiModalHeader, EuiModalHeaderTitle } from '@elastic/eui'

export interface ComplexQuestionEditorProps {
  question: ComplexQuestion
  setValue: (val: EvaluatorValue) => void
  invalid: boolean
}

export const ComplexQuestionEditor = ({ question, setValue, invalid }: ComplexQuestionEditorProps): JSX.Element => {
  const ctx = useContext(AnketaContext)
  //   let locale = ctx.i18nContext.language
  let control: JSX.Element

  const [isModalVisible, setIsModalVisible] = useState(false)
  const closeModal = (): void => { setIsModalVisible(false) }
  const showModal = (): void => { setIsModalVisible(true) }

  const getModalEditor = (): JSX.Element => {
    const editor = ctx.childrenForItem(question.getForm())
    console.log(editor)
    return (
      <EuiModal onClose={closeModal} initialFocus="[name=popswitch]">
        <EuiModalHeader>
          <EuiModalHeaderTitle>
            <h1>{ ctx.i18nContext.render(question.title) }</h1>
          </EuiModalHeaderTitle>
        </EuiModalHeader>
          <EuiModalBody>
            <EuiForm>
              {editor}
            </EuiForm>
        </EuiModalBody>

        <EuiModalFooter>
          <EuiButtonEmpty onClick={closeModal}>{ ctx.i18nContext.render(ctx.messages.get(MessageCollection.cancel)) }</EuiButtonEmpty>

          <EuiButton type="submit" form="modalFormId" onClick={closeModal} fill>
            { ctx.i18nContext.render(ctx.messages.get(MessageCollection.save)) }
          </EuiButton>
        </EuiModalFooter>
      </EuiModal>
    )
  }

  if (question.complexType === 'Link') {
    if (question.fact.raw) {
      control = (
        <span><a href={(question.fact.raw as Link).url}>{(question.fact.raw as Link).description}</a></span>
      )
    } else {
      control = (
          <span>{(ctx.i18nContext.render(question.placeholder))}</span>
      )
    }
  } else {
    control = (
      <EuiCode language="json" style={{ width: '80%', background: 'white' }} title={question.complexType}>
        { JSON.stringify(question.fact?.raw)}
      </EuiCode>
    )
  }

  let modal
  if (isModalVisible) {
    modal = getModalEditor()
  }
  return (
    <div>
      {modal}
      <div className='euiFieldText'>
        {control}<EuiButtonIcon iconType="documentEdit" display="base" color='text' aria-label={ ctx.i18nContext.render(ctx.messages.get(MessageCollection.edit)) } onClick={() => { showModal() }} style={{ float: 'right' }}></EuiButtonIcon>
      </div>
    </div>
  )
}
