// cypress.config.js
const { defineConfig } = require('cypress');
const { allureCypress } = require('allure-cypress/reporter');

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // mantém Allure
      allureCypress(on, config);
      return config;
    },
    baseUrl: 'https://eb2b.vendas360.cloud',
    specPattern: 'cypress/e2e/**/*.cy.{js,ts}',
    supportFile: 'cypress/support/e2e.js',

    defaultCommandTimeout: 25000,
    viewportWidth: 1366,
    viewportHeight: 768,

    video: true,
    screenshotsFolder: 'cypress/reports/screenshots',
    videosFolder: 'cypress/reports/videos',

    retries: {
      runMode: 1,
      openMode: 0
    }
  },

  // Multireporters: terminal (spec) + mochawesome (json -> html)
  reporter: 'cypress-multi-reporters',
  reporterOptions: {
    reporterEnabled: 'spec, mochawesome',
    mochawesomeReporterOptions: {
      reportDir: 'cypress/reports/mochawesome',
      overwrite: false,
      html: false,   // gera JSONs primeiro
      json: true,
      
    }
  }
});
