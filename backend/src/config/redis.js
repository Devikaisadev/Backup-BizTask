import { createClient } from 'redis';

const redisClient = createClient({
    username: process.env.REDIS_USERNAME,
    password: process.env.REDIS_PASSWORD,
    socket: {
        host: process.env.REDIS_HOST,
        port: Number(process.env.REDIS_PORT),
        tls: process.env.REDIS_TLS?.toLowerCase() !== 'false',
        reconnectStrategy(retries) {
            if (retries > 5) return new Error('Redis reconnect limit reached.');
            return Math.min(retries * 500, 3000);
        },
    }
});

redisClient.on('error', (err) => {
    console.error('Redis Client Error:', err);
});

export const connectRedis = async () => {
    if (!redisClient.isOpen) {
        await redisClient.connect();
    }

    console.log('Redis Connected Successfully!');
    return true;
};

export const isRedisReady = () => redisClient.isReady;

export default redisClient;
