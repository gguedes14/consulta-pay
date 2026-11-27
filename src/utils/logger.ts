import pino from 'pino';
import { env } from '../config/env'

const dev = env.NODE_ENV === 'development';
const test = env.NODE_ENV === 'test';

export const logger = pino({
  level: env.LOG_LEVEL ?? (test ? 'silent' : dev ? 'debug' : 'info'),

  transport: dev
    ? {
      target: 'pino-pretty',
      options: { colorize: true, translateTime: 'HH:MM:ss', ignore: 'pid,hostname' },
      }
    : undefined,

  redact: {
    paths: [
      'req.headers.authorization',
      'req.headers.cookie',
      'req.headers["x-api-key"]',
      '*.password',
      '*.apiKey',
      '*.token',
    ],
    censor: '[REDACTED]'
  },
});
