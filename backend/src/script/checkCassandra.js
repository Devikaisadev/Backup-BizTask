import 'dotenv/config';
import { closeCassandra, connectCassandra } from '../config/cassandra.js';

try {
  const client = await connectCassandra();
  const result = await client.execute('SELECT keyspace_name FROM system_schema.keyspaces WHERE keyspace_name = ?', [process.env.CASSANDRA_KEYSPACE], { prepare: true });
  if (!result.rowLength) throw new Error('Configured Cassandra keyspace was not found or is not accessible.');
  console.log(`Cassandra connected successfully (keyspace: ${process.env.CASSANDRA_KEYSPACE}).`);
} catch (error) {
  console.error('Cassandra connection check failed:', error.message);
  process.exitCode = 1;
} finally {
  await closeCassandra().catch(() => {});
}
