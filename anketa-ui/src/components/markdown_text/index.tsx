import React, { useContext, useMemo } from 'react';
import { EuiMarkdownFormat, getDefaultEuiMarkdownParsingPlugins } from '@opensearch-project/oui';
import { AnketaContext } from '../context_provider';
import { remarkMermaidPlugin } from '../question_card/mermaid_plugin';
import { remarkSimplePlantumlPlugin } from '../question_card/plantuml_plugin';
import { type TextMessage } from '@dateo/anketa-core';

export interface MarkdownTextProps {
  text: TextMessage;
}

type ParsingPluginList = ReturnType<typeof getDefaultEuiMarkdownParsingPlugins>;

export function getParserPlugins(key: string): ParsingPluginList {
  const parsingList = getDefaultEuiMarkdownParsingPlugins();
  parsingList.splice(2, 1);
  parsingList.unshift([remarkSimplePlantumlPlugin, {}] as unknown as ParsingPluginList[number]);
  parsingList.unshift([remarkMermaidPlugin, { key }] as unknown as ParsingPluginList[number]);
  return parsingList;
}

function makeid(length: number): string {
  let result = '';
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const charactersLength = characters.length;
  let counter = 0;
  while (counter < length) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
    counter += 1;
  }
  return result;
}

export const MarkdownText = ({ text }: MarkdownTextProps): JSX.Element => {
  const ctx = useContext(AnketaContext);
  // stable per component instance: a new key on every render remounted the markdown
  const id = useMemo(() => makeid(32), []);

  return (
    <EuiMarkdownFormat parsingPluginList={getParserPlugins(id)} key={id}>
      {ctx.i18nContext.render(text)}
    </EuiMarkdownFormat>
  );
};
