import { PropertyEvaluator } from './base/evaluator'
import { type Evaluator } from './base/evaluator'
import { type TextMessage } from './i18n/text_message'
import { Item } from './item'
import { ItemType  } from './types'

export class Text extends Item {
  /** longer description additonally to the title */
  help?: TextMessage

  visibleEvaluator?: Evaluator<boolean>
  visible: boolean = true

  constructor (id: string, title: TextMessage, type?: ItemType) {
    super(id, type ?? ItemType.Group, title)
  }

  public read (o: any): this {
    super.read(o)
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
