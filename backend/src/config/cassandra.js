import cassandra from 'cassandra-driver';
import dns from 'node:dns';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const { Client } = cassandra;
const keyspace = process.env.CASSANDRA_KEYSPACE;
const secureBundle = process.env.CASSANDRA_SECURE_BUNDLE;
const clientId = process.env.CASSANDRA_CLIENT_ID;
const clientSecret = process.env.CASSANDRA_CLIENT_SECRET;
const dnsServers = (process.env.CASSANDRA_DNS_SERVERS || '')
  .split(',')
  .map((server) => server.trim())
  .filter(Boolean);
const moduleDirectory = path.dirname(fileURLToPath(import.meta.url));

const resolveSecureBundle = () => {
  if (!secureBundle) return undefined;
  if (path.isAbsolute(secureBundle) && existsSync(secureBundle)) return secureBundle;
  const fromWorkingDirectory = path.resolve(process.cwd(), secureBundle);
  if (existsSync(fromWorkingDirectory)) return fromWorkingDirectory;
  const bundledPath = path.join(moduleDirectory, path.basename(secureBundle));
  return existsSync(bundledPath) ? bundledPath : fromWorkingDirectory;
};

let client;
let connecting;

const hasCredentials = Boolean(keyspace && secureBundle && clientId && clientSecret);

export const isCassandraConfigured = () => hasCredentials;

export const connectCassandra = async () => {
  if (!hasCredentials) throw new Error('Cassandra configuration is incomplete. Set CASSANDRA_KEYSPACE, CASSANDRA_SECURE_BUNDLE, CASSANDRA_CLIENT_ID, and CASSANDRA_CLIENT_SECRET.');
  if (dnsServers.length) dns.setServers(dnsServers);
  if (client?.connected) return client;
  if (connecting) return connecting;

  connecting = (async () => {
    const nextClient = new Client({
      cloud: { secureConnectBundle: resolveSecureBundle() },
      credentials: { username: clientId, password: clientSecret },
      keyspace,
      queryOptions: { consistency: cassandra.types.consistencies.localQuorum },
    });
    try {
      await nextClient.connect();
      await nextClient.execute('SELECT keyspace_name FROM system_schema.keyspaces WHERE keyspace_name = ?', [keyspace], { prepare: true });
      client = nextClient;
      return client;
    } catch (error) {
      await nextClient.shutdown().catch(() => {});
      throw error;
    }
  })();

  try {
    return await connecting;
  } finally {
    connecting = undefined;
  }
};

export const getCassandraClient = () => client;

export const closeCassandra = async () => {
  if (!client) return;
  const activeClient = client;
  client = undefined;
  await activeClient.shutdown();
};
