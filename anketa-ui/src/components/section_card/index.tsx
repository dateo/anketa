import React, { useContext } from 'react';
import { EuiMarkdownFormat } from '@opensearch-project/oui';
import { AnketaContext } from '../context_provider';
import { Section, SectionType } from '@dateo/anketa-core';

export interface SectionCardProps {
  section: Section;
}

/** How deep a section sits below the last chapter: 1 for the first sub-chapter. */
function subChapterDepth(section: Section): number {
  let parent = section.parent;
  let lvl = 1;
  while (parent !== null) {
    if (parent instanceof Section && parent.sectionType === SectionType.SubChapter) {
      lvl++;
      if (lvl > 3) {
        break;
      }
    }
    parent = parent.parent;
  }
  return lvl;
}

export const SectionCard = ({ section }: SectionCardProps): JSX.Element | null => {
  const ctx = useContext(AnketaContext);

  if (!section.visible) {
    return null;
  }
  const title = ctx.i18nContext.render(section.title);
  const help = ctx.i18nContext.render(section.help);
  // the page has the h1; volumes are h2, chapters h3, sub-chapters h4 to h6
  let heading: JSX.Element;
  if (section.sectionType === SectionType.Volume) {
    heading = <h2 className="sec-h sec-volume">{title}</h2>;
  } else if (section.sectionType === SectionType.Chapter) {
    heading = <h3 className="sec-h sec-chapter">{title}</h3>;
  } else {
    const depth = subChapterDepth(section);
    const Tag = (depth === 1 ? 'h4' : depth === 2 ? 'h5' : 'h6') as 'h4' | 'h5' | 'h6';
    heading = <Tag className={`sec-h sec-sub sec-sub-${depth}`}>{title}</Tag>;
  }
  const description = ctx.i18nContext.render(section.description);

  return (
    <section className="sec" id={section.path} title={help !== '' ? help : undefined}>
      {heading}
      {description !== '' ? (
        <div className="prose">
          <EuiMarkdownFormat>{description}</EuiMarkdownFormat>
        </div>
      ) : null}
      {ctx.childrenForItem(section)}
    </section>
  );
};
