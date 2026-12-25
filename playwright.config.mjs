import { base } from './tests/playwright.base.mjs';

export default base({
  port: 3500,
  command: 'npx next start --hostname 127.0.0.1 --port 3500',
  workers: 2,
  testIgnore: process.env.TOUR ? [] : ['**/tour.spec.mjs'],
});
