import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

const config = [
  ...nextVitals,
  ...nextTypescript,
  { ignores: ['**/*.js', 'lib/**', 'assets/**', 'public/**', 'dist/**', 'css/**', 'js/**', 'node_modules/**', '.next/**'] }
];
export default config;
