# typescript-eslint: `typeToTypeNode` crashes on the tsgo backend

Reproduces [typescript-eslint/typescript-eslint#13303](https://github.com/typescript-eslint/typescript-eslint/issues/13303).

[`eslint.config.js`](./eslint.config.js) has a one-rule plugin that calls `checker.typeToTypeNode` on the type of each
variable in [`index.ts`](./index.ts), with the project service on the experimental tsgo backend.

1. `pnpm install` (the devcontainer runs it on creation)
2. `pnpm lint`: ESLint throws

   ```
   TypeError: Cannot read properties of undefined (reading 'kind')
   Occurred while linting .../index.ts:1
   Rule: "repro/type-to-type-node"
       at isHeritageTypeReference (.../typescript-estree/dist/native/nativeNodeAdapter.js:196:21)
       at translateNodeKind (.../typescript-estree/dist/native/nativeNodeAdapter.js:210:9)
       at Object.wrapNode (.../typescript-estree/dist/native/nativeNodeAdapter.js:503:21)
       at typeToTypeNode (.../typescript-estree/dist/native/nativeCheckerAdapter.js:384:44)
       at Object.typeToTypeNode (.../typescript-estree/dist/native/nativeCheckerAdapter.js:454:28)
       at VariableDeclarator (.../eslint.config.js:10:25)
   ```

3. `pnpm lint:classic`: the same rule on the classic backend passes

Expected: `pnpm lint` passes too.

The adapter seems to read `node.parent.kind` on the node `typeToTypeNode` returns, which has no parent.
