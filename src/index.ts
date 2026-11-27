import express from 'express';
import pinoHttp from 'pino-http';

import { env } from './config/env';
import { logger } from './utils/logger';

const app = express();

app.use(express.json());
app.use(pinoHttp({ logger }));

app.listen(env.PORT, () => {
  logger.info(`Server running on port ${env.PORT}`);
});
