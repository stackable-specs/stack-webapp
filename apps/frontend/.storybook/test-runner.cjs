/**
 * Storybook test-runner configuration.
 *
 * The built-in a11y integration is activated via parameters.a11y.test = "error"
 * set globally in .storybook/preview.tsx. The test-runner reads violations from
 * the addon's reporter and fails the test when violations are found.
 *
 * Per-story rule overrides: stories can opt out of specific axe rules by
 * setting parameters.a11y.config.rules in their story or meta:
 *
 *   parameters: {
 *     a11y: {
 *       config: {
 *         rules: [{ id: 'color-contrast', enabled: false }],
 *       },
 *     },
 *   },
 *
 * @type {import('@storybook/test-runner').TestRunnerConfig}
 */
const config = {};

module.exports = config;
