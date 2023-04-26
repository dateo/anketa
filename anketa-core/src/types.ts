export enum ItemType {
  Catalog,
  Page,
  Group,
  Row,
  Matrix,
  Text,
  Question,
  Section,
  ComplexValueDescription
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
  Suggestions,
  Date,
  Time,
  DateTime,
  List,
  Complex,
}

export enum ValidatorType {
  Text,
  Numeric,
  Scale,
  Options,
  Date,
  Time,
  DateTime,
  Markdown,
}

export enum TextValidatorType {
  Generic,
  EMail,
  Name,
  Word,
  Uri,
  WebUrl,
}

export enum OptionsValidatorType {
  Generic,
  Numeric,
  YesNo,
  TrueFalse,
}

export enum SectionType {
  Generic,
  Volume,
  Chapter,
  SubChapter,
  Paragraph,
}

// https://www.marquette.edu/student-affairs/assessment-likert-scales.php
