import rateLimit from 'express-rate-limit';
import { getRedisClient } from '../config/redis.js';

export const createRateLimiter = (options = {}) => {
  const {
    windowMs = 15 * 60 * 1000, // 15 minutes
    max = 100, // limit each IP to 100 requests per windowMs
    message = 'Too many requests from this IP, please try again later.'
  } = options;

  return rateLimit({
    windowMs,
    max,
    message: { success: false, message },
    standardHeaders: true,
    legacyHeaders: false,
    // Use Redis for distributed rate limiting
    store: getRedisClient() ? undefined : undefined // Can implement Redis store
  });
};

// Specific limiters
export const authLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: 'Too many login attempts, please try again later.'
});

export const apiLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 1000
});

export const strictLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  max: 10
});