import { mkdir, writeFile } from 'node:fs/promises';

const apiKey = process.env.SPORTSGAMEODDS_API_KEY;
const outputPath = new URL('../data/live-events.json', import.meta.url);
const leagues = 'NBA,NFL,MLB,NHL,NCAAB,NCAAF';

if (!apiKey) {
  console.log('SPORTSGAMEODDS_API_KEY is not configured; keeping the static dashboard in demo/manual mode.');
  process.exit(0);
}

const params = new URLSearchParams({
  leagueID: leagues,
  bookmakerID: 'draftkings,prizepicks',
  oddsAvailable: 'true',
  includeAltLines: 'true',
  limit: '100'
});

const url = `https://api.sportsgameodds.com/v2/events?${params}`;
const response = await fetch(url, {
  headers: { 'x-api-key': apiKey, accept: 'application/json' }
});
const body = await response.json().catch(() => ({}));

if (!response.ok || body.success === false) {
  const message = body.error || `SportsGameOdds returned HTTP ${response.status}`;
  await mkdir(new URL('../data/', import.meta.url), { recursive: true });
  await writeFile(outputPath, JSON.stringify({
    status: 'error',
    fetchedAt: new Date().toISOString(),
    message
  }, null, 2));
  console.error(message);
  process.exit(0);
}

const events = Array.isArray(body.data) ? body.data : [];
const snapshot = {
  status: 'ok',
  provider: 'SportsGameOdds',
  fetchedAt: new Date().toISOString(),
  leagues,
  bookmakers: ['draftkings', 'prizepicks'],
  eventCount: events.length,
  events
};

await mkdir(new URL('../data/', import.meta.url), { recursive: true });
await writeFile(outputPath, JSON.stringify(snapshot));
console.log(`Saved ${events.length} events from SportsGameOdds.`);
