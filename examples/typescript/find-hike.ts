// Find a hike by name, then get its climb. Two calls, US$0.015 together.
// Run with Node 22.6+ (`node --experimental-strip-types find-hike.ts "Hallett Peak"`), tsx or Deno. No dependencies.
const API = `${process.env.EARTHKIT_API_URL ?? 'https://api.earthkit.dev'}/v1/tools`;
const key = process.env.EARTHKIT_API_KEY;
if (!key) throw new Error('Set EARTHKIT_API_KEY (get a key at https://earthkit.dev/login?start=1)');

type Usage = { tool?: string; costMicros?: number; balanceMicros?: number };
type Trail = { id: string; name: string; park: string | null; lengthKm: number; difficulty: string | null };
type Profile = { name: string; lengthM: number; elevationGainM: number; estimatedHours: number; difficulty: string | null; attribution: string[] };

async function call<T>(tool: string, args: Record<string, unknown>): Promise<{ data: T; usage?: Usage }> {
  const res = await fetch(`${API}/${tool}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  });
  const body = await res.json().catch(() => ({ error: { code: res.status, message: res.statusText } }));
  if (!res.ok || body.error) throw new Error(`${tool}: ${body.error?.code ?? res.status} ${body.error?.message ?? ''}`);
  return body;
}

const dollars = (usage?: Usage) => `$${((usage?.costMicros ?? 0) / 1e6).toFixed(3)}`;

const query = process.argv[2] ?? 'Hallett Peak';
const search = await call<{ trails: Trail[] }>('search_trails', { query, limit: 3 });
for (const t of search.data.trails) {
  // difficulty is null until a trail's climb has been measured: that never means easy
  console.log(`${t.id}  ${t.name}${t.park ? `, ${t.park}` : ''}  ${t.lengthKm} km  ${t.difficulty ?? 'difficulty not known'}`);
}
console.log(`search_trails cost ${dollars(search.usage)}`);

const first = search.data.trails[0];
if (first) {
  const { data, usage } = await call<Profile>('get_trail_profile', { trailId: first.id, samples: 20 });
  console.log(`${data.name}: ${(data.lengthM / 1000).toFixed(1)} km, ${Math.round(data.elevationGainM)} m of climbing, about ${data.estimatedHours} h of walking`);
  console.log(data.attribution.join('\n')); // show these lines wherever you show the data
  console.log(`get_trail_profile cost ${dollars(usage)}`);
}
