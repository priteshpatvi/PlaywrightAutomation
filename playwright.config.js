// @ts-check
import { defineConfig, devices, expect } from '@playwright/test';
import { TIMEOUT } from 'dns';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config= ({
  testDir: './tests',
  timeout:30*1000,

  expect:{
  timeout:5*1000,
  },
  
  reporter: 'html',

  use: {

    browserName:'chromium',
    headless: true,

  },
    
});

module.exports=config

