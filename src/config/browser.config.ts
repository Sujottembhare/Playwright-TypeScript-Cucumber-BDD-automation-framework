import { chromium , firefox ,webkit, BrowserType } from '@playwright/test';
import { env } from './env.config';

export function getBrowserType(): BrowserType {
  switch (env.browser) {
    case 'chromium':
      return chromium;
    case 'firefox':
      return firefox;
    case 'webkit':
      return webkit;
    default:
      throw new Error(`Unsupported browser: ${env.browser}`);
  }
}
