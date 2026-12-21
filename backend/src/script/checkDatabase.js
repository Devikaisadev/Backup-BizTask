
import 'dotenv/config';
import pg from 'pg';

const client = new pg.Client({
  connectionString: process.env.DATABASE_URL,
});

try {
  await client.connect();

  const result = await client.query(
    "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'users'"
  );

  console.log('Database table check:', result.rows);
} catch (error) {
  console.error('Database check failed:', error.message);
} finally {
  await client.end().catch(() => {});
}
