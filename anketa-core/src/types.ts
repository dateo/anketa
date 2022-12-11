export enum ItemType {
  Catalog,
  Group,
  Question,
  Choice,
}

// see: https://surveysparrow.com/blog/types-of-survey-questions/
export enum QuestionType {
  // yes/no , radio
  Dichomotous,
  Open,
  Numeric,
  Rating,
  Likert,
  Scale,
  MultipeChoice,
  Rank,
  Matrix,
}

export enum ValidatorType {
  Text,
  Numeric,
  Range,
  List,
  Options,
}

export enum TextValidatorType {
  Generic,
  EMail,
  Name,
}
