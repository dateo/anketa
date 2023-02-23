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
  Options,
  Dichotomous,
  Likert,
  Rating,
  Rank,
  Matrix,
  Suggestions,
  Date,
  Time,
  DateTime,
}

export enum ValidatorType {
  Text,
  Numeric,
  Scale,
  Options,
  Date,
  Time,
  DateTime,
}

export enum TextValidatorType {
  Generic,
  EMail,
  Name,
}

export enum OptionsValidatorType {
  Generic,
  Numeric,
  YesNo,
  TrueFalse,
}

// https://www.marquette.edu/student-affairs/assessment-likert-scales.php
