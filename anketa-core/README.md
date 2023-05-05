# Anketa-Core

anketa core functionality.

## Used Libraries

- https://github.com/typestack/class-transformer#what-is-class-transformer

## Documentation

```bash
npx typedoc src/index.ts
rm -rf dist && tsc --build src && npx madge  --extensions ts,tsx,js,jsx --circular --image docs/graph.svg  ./dist
```