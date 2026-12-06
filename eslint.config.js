import parser from '@typescript-eslint/parser';

const typeToTypeNode = {
    create(context) {
        const { program, esTreeNodeToTSNodeMap } = context.sourceCode.parserServices;
        const checker = program.getTypeChecker();
        return {
            VariableDeclarator(node) {
                const type = checker.getTypeAtLocation(esTreeNodeToTSNodeMap.get(node.id));
                checker.typeToTypeNode(type, undefined, undefined);
            },
        };
    },
};

export default [
    {
        files: ['index.ts'],
        languageOptions: {
            parser,
            parserOptions: {
                // `CLASSIC=1` runs the same rule on the classic backend, which doesn't crash
                projectService: process.env.CLASSIC ? true : { EXPERIMENTAL_backend: 'tsgo' },
                tsconfigRootDir: import.meta.dirname,
            },
        },
        plugins: { repro: { rules: { 'type-to-type-node': typeToTypeNode } } },
        rules: { 'repro/type-to-type-node': 'error' },
    },
];
