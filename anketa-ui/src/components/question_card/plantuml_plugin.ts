import { visit } from 'unist-util-visit';
import plantumlEncoder from 'plantuml-encoder';

// Rendering sends the diagram source to the PlantUML server, so there is no
// public default: set VITE_PLANTUML_URL (e.g. a self-hosted
// https://plantuml.example.org/svg) to render plantuml/puml code blocks.
// Without it they stay code blocks.
const DEFAULT_OPTIONS = {
  baseUrl: import.meta.env.VITE_PLANTUML_URL ?? '',
};

interface Options {
  baseUrl: string;
}

/**
 * Plugin for remark-js
 *
 * See details about plugin API:
 * https://github.com/unifiedjs/unified#plugin
 *
 * You can specify the endpoint of PlantUML with the option 'baseUrl'
 *
 * @param {Object} pluginOptions Remark plugin options.
 */
export function remarkSimplePlantumlPlugin(pluginOptions: any): any {
  const options: Options = { ...DEFAULT_OPTIONS, ...pluginOptions };

  function transformer(syntaxTree: any): any {
    visit(syntaxTree, 'code', (node) => {
      const { lang, value, meta } = node;
      if (!lang || !value || (lang !== 'plantuml' && lang !== 'puml') || options.baseUrl === '') {
        return;
      }

      node.type = 'image';
      node.url = `${options.baseUrl.replace(/\/$/, '')}/${plantumlEncoder.encode(value) as string}`;
      node.alt = meta;
      node.meta = undefined;
    });
    return syntaxTree;
  }

  return transformer;
}
