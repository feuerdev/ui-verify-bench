import { PGlite } from "@electric-sql/pglite";

const db = new PGlite(process.argv[2]);
const { rows } = await db.query(`
  select r.status, r.state->'wins' as wins, r.state->'losses' as losses, r.state->'points' as points,
    coalesce((
      select json_agg(json_build_object(
        'round', b.round,
        'status', b.status,
        'won', (b.summary->'result'->>'winner')::int = 0,
        'phase', b.summary->'result'->>'phase',
        'opponent', b.sides->1->>'name',
        'squads', (select json_agg(s->>'id') from json_array_elements((b.summary->'squads')::json) s where (s->>'army')::int = 0)
      ) order by b.created_at)
      from battles b where b.run_id = r.id), '[]') as battles
  from arena_runs r order by r.created_at`);
console.log(JSON.stringify(rows, null, 2));
await db.close();
