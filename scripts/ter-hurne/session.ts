import fs from 'node:fs';
import readline from 'node:readline';
import { chromium, type Browser, type BrowserContext } from '@playwright/test';
import { BASE_URL, paths } from './paths';

export async function runLogin(): Promise<void> {
    fs.mkdirSync(paths.scraperDir, { recursive: true });
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/en`);

    console.log('A browser window is open. Log in with your dealer account.');
    console.log('When you are logged in, come back here and press Enter.');
    await new Promise<void>((resolve) => {
        const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
        rl.question('', () => {
            rl.close();
            resolve();
        });
    });

    // Never log the content: this file is as sensitive as a password.
    await context.storageState({ path: paths.authFile });
    await browser.close();
    console.log('Session saved.');
}

export type Session = { browser: Browser; context: BrowserContext; loggedIn: boolean };

export async function openSession(opts: { requireLogin: boolean }): Promise<Session> {
    const loggedIn = fs.existsSync(paths.authFile);
    if (opts.requireLogin && !loggedIn) {
        console.error('No saved session. Run first:');
        console.error('  npx tsx scripts/ter-hurne/scrape.ts login');
        process.exit(1);
    }
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext(loggedIn ? { storageState: paths.authFile } : {});
    return { browser, context, loggedIn };
}
