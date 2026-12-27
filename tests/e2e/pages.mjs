export const PAGES = {
  home: '/',
  'case study with pictures': '/projects/check-inn',
  'case study without pictures': '/projects/license-plate',
  notebooks: '/notebooks',
  'not found': '/no-such-page',
};
export const allow404 = [/status of 404/, /^404 .*\/no-such-page$/];

/** GitHub's Firefox has no 3D graphics, so it rightly shows the still drawing. Chromium must always have them. */
export const moves = async (page, browserName) =>
  browserName === 'chromium' ||
  page.evaluate(() => !!document.createElement('canvas').getContext('webgl2'));
