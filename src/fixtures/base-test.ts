import { test as base, expect } from '@playwright/test';
import { createHash } from 'crypto';
import { env } from '../config/env';

export const test = base.extend<{ logSecretAndFinish: void }>({
  logSecretAndFinish: [
    async ({}, use, testInfo) => {
      const hash = createHash('sha256')
        .update(env.secretKey)
        .digest('hex');

      console.log(`[${env.testEnv.toUpperCase()}] Secret SHA256: ${hash}`);

      await use();

      console.log(
        `[${testInfo.title}] Finished at: ${new Date().toISOString()}`
      );
    },
    { auto: true },
  ],
});

export { expect };