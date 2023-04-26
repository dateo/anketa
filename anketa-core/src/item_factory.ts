import { Catalog, OpenQuestion, SuggestionsQuestion, type Question, type Item, Text, QuestionType, Group, ItemType, NumericQuestion, OptionsQuestion, ScaleQuestion, DateQuestion, Row, Page, LikertQuestion, type EvaluatorValue, Matrix, ComplexQuestion } from './'
import { Section } from './group'
import { ListQuestion } from './list_question'

export function questionFromAny (src: any): Question<EvaluatorValue> {
  if (!Object.prototype.hasOwnProperty.call(src, 'questionType')) {
    throw new Error('no questionType specified')
  }

  let qt: QuestionType
  if (typeof (src.questionType) === 'string') {
    qt = (QuestionType[src.questionType] as any) as QuestionType
  } else {
    qt = src.questionType as QuestionType
  }
  switch (qt) {
    case QuestionType.Open as QuestionType: {
      const q = new OpenQuestion('t_m_p', 'tmp')
      q.read(src)
      return q
    }
    case QuestionType.Suggestions as QuestionType: {
      const q = new SuggestionsQuestion('t_m_p', 'tmp', '')
      q.read(src)
      return q
    }
    case QuestionType.Numeric as QuestionType: {
      const q = new NumericQuestion('t_m_p', 'tmp')
      q.read(src)
      return q
    }
    case QuestionType.Options as QuestionType: {
      const q = new OptionsQuestion('t_m_p', 'tmp', '')
      q.read(src)
      return q
    }
    case QuestionType.Scale as QuestionType: {
      const q = new ScaleQuestion('t_m_p', 'tmp')
      q.read(src)
      return q
    }
    case QuestionType.Date as QuestionType: {
      const q = new DateQuestion('t_m_p', 'tmp')
      q.read(src)
      return q
    }
    case QuestionType.Likert as QuestionType: {
      const q = new LikertQuestion('t_m_p', 'tmp', '')
      q.read(src)
      return q
    }
    case QuestionType.List as QuestionType: {
      const q = new ListQuestion('t_m_p', 'tmp')
      q.read(src)
      return q
    }
    case QuestionType.Complex as QuestionType: {
      const q = new ComplexQuestion('t_m_p', 'tmp', 'Generic')
      q.read(src)
      return q
    }
  }
  throw new Error(`unsupported question type ${QuestionType[src.questionType]}`)
}

export function itemFromAny (src: any): Item {
  if (!Object.prototype.hasOwnProperty.call(src, 'type')) {
    console.warn(src)
    throw new Error('Item has no type')
  }
  let typ: ItemType
  if (typeof src.type === 'string') {
    typ = (ItemType[src.type] as any) as ItemType
  } else {
    typ = src.type as ItemType
  }
  switch (typ) {
    case ItemType.Catalog: {
      const cat = new Catalog('t_m_p', 'import')
      return cat.read(src)
    }
    case ItemType.Matrix: {
      const grp = new Matrix('t_m_p', 'import')
      return grp.read(src)
    }
    case ItemType.Section: {
      const grp = new Section('t_m_p', 'import')
      return grp.read(src)
    }
    case ItemType.Group: {
      const grp = new Group('t_m_p', 'import')
      return grp.read(src)
    }
    case ItemType.Row: {
      const grp = new Row('t_m_p', 'import')
      return grp.read(src)
    }
    case ItemType.Page: {
      const grp = new Page('t_m_p', 'import')
      return grp.read(src)
    }
    case ItemType.Text: {
      const txt = new Text('t_m_p', 'import')
      return txt.read(src)
    }
    case ItemType.Question: {
      return questionFromAny(src)
    }
  }
  throw new Error(`unsupported item type '${src.type}'('${ItemType[src.type]}')`)
}
