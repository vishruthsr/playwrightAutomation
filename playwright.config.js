import { defineConfig, devices } from '@playwright/test';
//import { use } from 'react';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests', //specifying the directory where the test cases are stored 
  // ./tests/abc means in the tests folder there is a file called abc.js which has test cases
 
  // stating that maximun time a test can run for is 40 seconds
  timeout: 40 * 1000, //specifying the timeout for each test case.Here timeout is 40 seconds. If the test case takes more than 40 seconds to execute it will be marked as failed
  expect: {
    timeout:6000, //specifying the timeout for assertion vaildation .Here timeout for assertion is 6 seconds 
                    // deafult timeout is automatically 5 seconds in playwright
  },
  reporter: 'html', //specifying the type of report to be generated after running the test cases
  use: {
  
    browserName: 'chromium', //specifying the browser to run the test cases
    headless: false, //specifying whether to run the test cases in headless mode or not
    actionTimeout:10 * 1000,
    navigationTimeout : 30* 1000,
    screenshot : 'on', //to capture screenshot
    trace : 'retain-on-failure' ,// to get report , trace history of every FAILED step 
  },

});

module.exports = config;//exporting the config object to be used in other files

