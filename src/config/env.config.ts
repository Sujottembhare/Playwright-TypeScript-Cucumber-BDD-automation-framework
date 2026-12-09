import dotenv from 'dotenv';

dotenv.config();

export const env = {
  baseUrl: process.env.BASE_URL!,
  qaUsername: process.env.QA_USERNAME!,
  qaPassword: process.env.QA_PASSWORD!,
  browser : process.env.BROWSER || 'chromium',
  headless: process.env.HEADLESS === 'true'
};