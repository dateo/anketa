import React, { useContext } from 'react'
import { EuiText, OuiMarkdownFormat } from '@elastic/eui'
import { AnketaContext } from '../context_provider'
import { type Section } from 'anketa-core'
import { SectionType } from 'anketa-core/types'

export interface SectionCardProps {
  section: Section
}

export const SectionCard = ({ section }: SectionCardProps): JSX.Element => {
  const ctx = useContext(AnketaContext)

  if (!section.visible) {
    return <div></div>
  }
  let title
  if (section.sectionType === SectionType.Volume) {
    title = <h2 title={ctx.i18nContext.render(section.help)}>{ctx.i18nContext.render(section.title)}</h2>
  } else if (section.sectionType === SectionType.Chapter) {
    title = <h3 title={ctx.i18nContext.render(section.help)}>{ctx.i18nContext.render(section.title)}</h3>
  } else if (section.sectionType === SectionType.SubChapter) {
    title = <h4 title={ctx.i18nContext.render(section.help)}>{ctx.i18nContext.render(section.title)}</h4>
  } else {
    title = <h5 title={ctx.i18nContext.render(section.help)}>{ctx.i18nContext.render(section.title)}</h5>
  }

  return (
    <div>
      <EuiText>
        <a href={'#tree-' + section.path} id={section.path}>{title}</a>
        <OuiMarkdownFormat>
          {ctx.i18nContext.render(section.description)}
        </OuiMarkdownFormat>
      </EuiText>
      {ctx.childrenForItem(section)}
  </div>
  )
}
