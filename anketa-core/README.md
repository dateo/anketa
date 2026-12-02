# @dateo/anketa-core

The anketa core in TypeScript: load a questionnaire catalog (YAML or JSON), set answers, evaluate its formulas and validate the answers. It is the reference implementation of the [anketa v1 format](https://github.com/dateo/anketa); the anketa web renderer uses it.

```sh
npm install @dateo/anketa-core
```

```ts
import { catalogFromYaml, ExecutionContext } from '@dateo/anketa-core';

const catalog = catalogFromYaml(source);
const context = new ExecutionContext(catalog);

catalog.item('personal.birthday').setFactValue(new Date('1990-05-17'));
context.evaluate();

const age = catalog.item('personal.age');
console.log(age.visible, age.fact.value);
```

The package is ESM only. Types are included and work with the `bundler`, `node16` and `nodenext` module resolutions.

## License

Apache-2.0
