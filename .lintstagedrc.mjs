export default {
  '*.{ts,tsx,js,mjs}': ['pnpm run format:fix', 'pnpm run lint:fix'],
  '*.{json,css,md,yml,html}': ['pnpm run format:fix'],
}
