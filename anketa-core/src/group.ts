import { readTextMessage, saveTextMessage, Item, ItemType, type TextMessage, type Question, QuestionType, type EvaluatorValue, type Evaluator } from './'
import { PropertyEvaluator } from './base/evaluator'
import { SectionType } from './types'

export class Group extends Item {
  /** longer description additonally to the title */
  description?: TextMessage
  help?: TextMessage

  visibleEvaluator?: Evaluator<boolean>
  visible: boolean = true

  constructor (id: string, title: TextMessage, type?: ItemType) {
    super(id, type ?? ItemType.Group, title)
  }

  public read (o: any): this {
    super.read(o)
    if (Object.prototype.hasOwnProperty.call(o, 'description') && (o.description !== undefined)) {
      this.description = readTextMessage(o.description, this.path)
    }
    if (Object.prototype.hasOwnProperty.call(o, 'visible') && (o.visible !== undefined)) {
      if (typeof o.visible === 'boolean') {
        this.visible = o.visible
      } else {
        if (this.visibleEvaluator === undefined) {
          this.visibleEvaluator = new PropertyEvaluator<boolean>('true', this, 'visible')
        }
        this.visibleEvaluator = this.visibleEvaluator.read(o.visible)
      }
    }
    return this
  }

  public save (): any {
    const result = super.save()
    if (this.description !== undefined) {
      result.description = saveTextMessage(this.description)
    }
    if (this.visibleEvaluator) {
      result.visible = this.visibleEvaluator.save()
    } else {
      if (!this.visible) {
        result.visible = this.visible
      }
    }
    return result
  }
}

export class Row extends Group {
  constructor (id: string, title: TextMessage) {
    super(id, title, ItemType.Row)
  }
}

export class Section extends Group {
  sectionType!: SectionType

  constructor (id: string, title: TextMessage, sectionType?: SectionType) {
    super(id, title, ItemType.Section || SectionType.Generic)
    if (sectionType) {
      this.sectionType = sectionType
    }
  }

  public read (o: any): this {
    super.read(o)
    if (Object.prototype.hasOwnProperty.call(o, 'sectionType') && (o.sectionType !== undefined)) {
      this.sectionType = o.sectionType as SectionType
    } else {
      this.sectionType = SectionType.Generic
    }
    return this
  }

  public save (): any {
    const result = super.save()
    if (this.sectionType !== SectionType.Generic) {
      result.sectionType = SectionType[this.sectionType]
    }
    return result
  }
}

export class Matrix extends Group {
  constructor (id: string, title: TextMessage) {
    super(id, title, ItemType.Matrix)
  }

  public addChild (item: Item): void {
    if ((item.type !== ItemType.Question) && ((item as Question<EvaluatorValue>).questionType !== QuestionType.Likert)) {
      throw new Error('Only LikertQuestions can be added to a matrix')
    }
    super.addChild(item)
  }
}

export class Page extends Group {
  constructor (id: string, title: TextMessage) {
    super(id, title, ItemType.Page)
  }
}
