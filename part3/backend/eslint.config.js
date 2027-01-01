import js from '@eslint/js';
import globals from 'globals';
import { defineConfig } from 'eslint/config';
import stylisticJs from '@stylistic/eslint-plugin';

export default defineConfig([
	js.configs.recommended,
	{
		files: ['**/*.{js,mjs,cjs}'],
		languageOptions: { globals: globals.node },
		plugins: {
			'@stylistic/js': stylisticJs,
		},
		rules: {
			eqeqeq: 'error',
			'@stylistic/js/indent': ['error', 'tab'],
			'@stylistic/js/linebreak-style': ['error', 'unix'],
			'@stylistic/js/quotes': ['error', 'single'],
			'object-curly-spacing': ['error', 'always'],
			'@stylistic/js/arrow-spacing': ['error', { before: true, after: true }],
		},
	},
	{
		ignores: ['dist/**'],
	},
]);

