import { createClient } from 'redis';

let redisClient;

export const connectRedis = async () => {
  try {
    redisClient = createClient({
      url: process.env.REDIS_URL || 'redis://redis:6379',
      socket: {
        reconnectStrategy: (retries) => Math.min(retries * 50, 1000)
      }
    });

    redisClient.on('error', (err) => console.error('Redis Error:', err));
    redisClient.on('connect', () => console.log('✅ Redis Connected'));
    
    await redisClient.connect();
    return redisClient;
  } catch (error) {
    console.error('❌ Redis Connection Error:', error);
    return null;
  }
};

export const getRedisClient = () => redisClient;