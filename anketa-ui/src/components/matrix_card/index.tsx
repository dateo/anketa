import React, { useContext } from 'react'
import { EuiDescribedFormGroup, EuiFormFieldset, EuiTitle } from '@elastic/eui'
import { AnketaContext } from '../context_provider'
import { type LikertQuestion, type TextMessage, type Matrix, type Hierarchical } from 'anketa-core'

export interface MatrixCardProps {
  matrix: Matrix
}

export const MatrixCard = ({ matrix }: MatrixCardProps): JSX.Element => {
  const ctx = useContext(AnketaContext)

  if (matrix.children.size === 0) {
    console.warn('Emtpty matrix', matrix.id)
    return (<div>empty matrix</div>)
  }

  function getTable (): JSX.Element {
    const header = new Array<JSX.Element>()
    const items = new Array<JSX.Element>()
    matrix.children.forEach((item: Hierarchical) => {
      const line = new Array<JSX.Element>()
      const q = item as LikertQuestion
      const opts = q.getOptions(ctx)
      if (header.length === 0) {
        header.push(<th>&nbsp;</th>)
        opts.forEach((value: TextMessage, key: string) => {
          header.push(<th style={{ textAlign: 'center', verticalAlign: 'middle' }} id={item.path + '.' + key}>{ctx.i18nContext.render(value)}</th>)
        })
      }

      line.push((<td align="left" style={{ textAlign: 'center', verticalAlign: 'middle' }} id={item.path}><span>{ctx.i18nContext.render(q.title)}</span></td>))
      opts.forEach((value: TextMessage, key: string) => {
        line.push(<td align="center" style={{ textAlign: 'center', verticalAlign: 'middle' }} id={item.path + '.' + key}><input type="radio" name={item.path} id={item.path + '.' + key} key={item.path + '.' + key} onChange={() => {}}></input></td>)
      })
      items.push(<tr>{line}</tr>)
    })

    return (
      <table style={{ border: '4px', borderColor: 'black', borderSpacing: 2, background: 'silver' }}>
        <thead>
          <tr>
            {header}
          </tr>
        </thead>
        <tbody>
          {items}
        </tbody>
      </table>
    )
  }

  if (matrix.description) {
    return (
      <EuiDescribedFormGroup
          /* ratio='quarter' */
          title={(<EuiTitle>
          <h4 title={ctx.i18nContext.render(matrix.help)}>Matrix {ctx.i18nContext.render(matrix.title)}</h4>
          </EuiTitle>)}
          fullWidth={false}
          description={<p>{ctx.i18nContext.render(matrix.description)}</p>}>
        {getTable()}
      </EuiDescribedFormGroup>
    )
  }
  return (
  <EuiFormFieldset key={matrix.id}>
    {getTable()}
  </EuiFormFieldset>
  )
}
