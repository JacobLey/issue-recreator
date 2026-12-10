import parser from '@typescript-eslint/parser';

export default [
    {
        files: ['index.ts'],
        languageOptions: {
            parser,
            parserOptions: {
                // `CLASSIC=1` parses the same file on the classic backend, which doesn't fail
                projectService: process.env.CLASSIC ? true : { EXPERIMENTAL_backend: 'tsgo' },
                tsconfigRootDir: import.meta.dirname,
            },
        },
    },
];
