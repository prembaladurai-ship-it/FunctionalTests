const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    // Environment variables configuration
    env: {
      // These values can be overridden by:
      // 1. cypress.env.json file (add to .gitignore!)
      // 2. Command line: cypress run --env TEST_EMAIL=xxx
      // 3. Environment variables: CYPRESS_TEST_EMAIL=xxx
      
      // Do not commit real credentials here
      // Use cypress.env.json or environment variables instead
    },
  },
})
