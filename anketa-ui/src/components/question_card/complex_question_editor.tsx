import React, { useContext, useState } from 'react'
import { AnketaContext, AnketaContextProvider } from '../context_provider'
import { MessageCollection, type ComplexQuestion, type EvaluatorValue, type Link, type Hierarchical, Question, ComplexFactory } from 'anketa-core'
import { EuiButtonEmpty, EuiButtonIcon, EuiCode, EuiModal, EuiModalBody, EuiModalFooter, EuiModalHeader, EuiModalHeaderTitle } from '@elastic/eui'
import { CatalogCard } from '../catalog_card'
import { CatalogSubmitButton } from '../catalog_submit_button'

export interface ComplexQuestionEditorProps {
  question: ComplexQuestion
  setValue: (val: EvaluatorValue) => void
  invalid: boolean
}

export const ComplexQuestionEditor = ({ question, setValue, invalid }: ComplexQuestionEditorProps): JSX.Element => {
  const ctx = useContext(AnketaContext)
  const [subCatalog] = useState(question.getForm())

  //   let locale = ctx.i18nContext.language
  const [isModalVisible, setIsModalVisible] = useState(false)

  const showModal = (): void => { setIsModalVisible(true) }
  const closeModal = (): void => { setIsModalVisible(false) }
  const saveModal = (): void => {
    const rawObject = {} as any
    subCatalog.children.forAny((item: Hierarchical) => {
      if (item instanceof Question) {
        console.log('complex', item.path, item.fact)
        if (item.fact?.raw) {
          rawObject[item.id] = item.fact?.raw
        }
      }
    })
    const complexVal = ComplexFactory.new(question.complexType, rawObject)
    console.log(rawObject, complexVal)
    setValue(complexVal)
    setIsModalVisible(false)
  }
  console.log('ComplexQuestionEditor')
  const getModalEditor = (): JSX.Element => {
    return (
      <AnketaContextProvider locale={ctx.i18nContext.language} catalog={ subCatalog }>
        <EuiModal onClose={closeModal} initialFocus="[name=popswitch]">
          <EuiModalHeader>
            <EuiModalHeaderTitle>
              <h1>{ ctx.i18nContext.render(question.title) }</h1>
            </EuiModalHeaderTitle>
          </EuiModalHeader>
            <EuiModalBody>
                <CatalogCard showTitle={false} />
          </EuiModalBody>

          <EuiModalFooter>
            <EuiButtonEmpty onClick={closeModal}>{ ctx.i18nContext.render(ctx.messages.get(MessageCollection.cancel)) }</EuiButtonEmpty>
            <CatalogSubmitButton onClick={saveModal}></CatalogSubmitButton>
          </EuiModalFooter>
        </EuiModal>
      </AnketaContextProvider>
    )
  }

  let control: JSX.Element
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
