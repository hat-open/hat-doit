import eslintJs from '@eslint/js';
import globals from 'globals';
import stylistic from '@stylistic/eslint-plugin';
import tseslint from 'typescript-eslint';


export function indent(options = {}) {
    return ['error', 4, {
        ArrayExpression: 'off',
        SwitchCase: 1,
        CallExpression: {arguments: 'first'},
        ...options
    }];
}


const common = {
    languageOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        globals: {
            ...globals.browser,
            ...globals.node,
            ...globals.commonjs
        }
    },
    plugins: {
        '@stylistic': stylistic
    },
    rules: {
        '@stylistic/indent': indent(),
        '@stylistic/semi': ['error', 'always'],
        '@stylistic/linebreak-style': ['error', 'unix'],
        'no-constant-condition': ['error', {checkLoops: false}]
    }
};


export const js = [
    eslintJs.configs.recommended,
    common,
    {
        rules: {
            'no-unused-vars': ['error', {argsIgnorePattern: '^_$'}]
        }
    }
];


export const ts = [
    eslintJs.configs.recommended,
    ...tseslint.configs.recommended,
    common,
    {
        rules: {
            '@typescript-eslint/no-unused-vars': [
                'error', {argsIgnorePattern: '^_$'}
            ],
            '@typescript-eslint/no-explicit-any': 'off',
            '@typescript-eslint/ban-ts-comment': 'off'
        }
    }
];
