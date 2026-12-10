# typescript-eslint: `es2026.*` libs fail to parse on the tsgo backend

TypeScript 7.1 resolves `ESNext.Array` (and `ESNext.Collection`, `.Error`, `.Iterator`, `.TypedArrays`) to the new
`lib.es2026.*.d.ts` files ([microsoft/TypeScript#64096](https://github.com/microsoft/TypeScript/pull/64096)).
[`tsconfig.json`](./tsconfig.json) lists `ESNext.Array`, and [`eslint.config.js`](./eslint.config.js) parses
[`index.ts`](./index.ts) with the project service on the experimental tsgo backend. No rules are needed.

1. `pnpm install` (the devcontainer runs it on creation)
2. `pnpm lint`: parsing fails

   ```
   index.ts
     0:0  error  Parsing error: Invalid value for lib provided: es2026.array
   ```

3. `pnpm lint:classic`: the same file on the classic backend passes

Expected: `pnpm lint` passes too.

Also fails on `@typescript-eslint/parser` 8.75.0 and 8.75.1-alpha.12.
