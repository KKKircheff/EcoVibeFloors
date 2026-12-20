import { runDump, runScrape } from './scrape-run';
import { runLogin } from './session';
import { runUrls } from './sitemap';

function flag(name: string): string | undefined {
    const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
    return hit?.slice(name.length + 3);
}

async function main(): Promise<void> {
    const command = process.argv[2];
    const only = flag('only')?.split(',').map((s) => s.trim()).filter(Boolean);
    const limitRaw = flag('limit');
    const limit = limitRaw ? Number(limitRaw) : undefined;
    const force = process.argv.includes('--force');

    switch (command) {
        case 'login':
            return runLogin();
        case 'urls':
            return runUrls();
        case 'dump':
            return runDump({ only });
        case 'scrape':
            return runScrape({ only, limit, force });
        default:
            console.log('Usage: npx tsx scripts/ter-hurne/scrape.ts <login|urls|dump|scrape> [--only=a,b] [--limit=N] [--force]');
            process.exit(1);
    }
}

main().catch((err) => {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
});
