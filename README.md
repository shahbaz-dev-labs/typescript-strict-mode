# TypeScript Strict Mode

Setting `"strict": true` in `tsconfig.json` is a master switch that turns on several checks at once.
With it on, TypeScript catches bugs while you write the code, instead of letting them crash at runtime.

## Folders

- `src/error/`: code with a bug
- `src/okay/`: the same code, fixed

## Setup

Requires Node 22.18 or newer.

```bash
npm install
```

## Commands

```bash
npx tsc                                  # check types
node src/error/2-strictNullChecks.ts     # run a broken file (it crashes)
node src/okay/2-strictNullChecks.ts      # run the fixed file
```

Errors from `npx tsc` should only come from `src/error/`. They are there on purpose.

## What each flag catches

| # | Flag | What it catches | Fix |
|---|------|-----------------|-----|
| 1 | `noImplicitAny` | A parameter with no type silently becomes `any` | Add a type: `text: string` |
| 2 | `strictNullChecks` | Using a value that may be `undefined` without checking | `user?.email ?? "..."` |
| 3 | `strictFunctionTypes` | A function that doesn't handle every allowed type | Handle all the types |
| 4 | `strictBindCallApply` | Wrong arguments to `.call` / `.apply` / `.bind` | Pass the correct type |
| 5 | `strictPropertyInitialization` | A class property that is never given a value | `items: string[] = []` |
| 6 | `noImplicitThis` | `this` with an unknown type | Use an arrow function |
| 7 | `useUnknownInCatchVariables` | Assuming `err` is always an Error | Check `err instanceof Error` |
| 8 | `strictBuiltinIteratorReturn` | `undefined` from an empty Set or Map iterator | `first?.toUpperCase()` |

`strict` also includes `alwaysStrict`, which turns on JavaScript's own strict mode. ES modules already have it on.
