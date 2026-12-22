// Only what we use. Importing the whole package dynamically would keep all of it,
// because a bundler cannot know which parts of a dynamic import you will need.
export { captureException, captureMessage, init } from '@sentry/react';
