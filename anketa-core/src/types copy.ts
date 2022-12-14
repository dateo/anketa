export enum ItemType {
  Catalog,
  Group,
  Question,
  Choice,
}

// see: https://surveysparrow.com/blog/types-of-survey-questions/
export enum QuestionType {
  // yes/no , radio
  Open,
  Numeric,
  Scale,
  MultipeChoice,
  Dichotomous,
  Likert,
  Rating,
  Rank,
  Matrix,
}

export enum ValidatorType {
  Text,
  Numeric,
  Scale,
  List,
  Options,
}

export enum TextValidatorType {
  Generic,
  EMail,
  Name,
}
