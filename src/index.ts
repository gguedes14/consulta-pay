import 'express-async-errors';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { pinoHttp } from 'pino-http';

import { env } from './config/env';
import { logger } from './utils/logger';
import { router } from './routes/http/routes';

const app = express();

app.use(helmet());
app.use(cors());
app.use(pinoHttp({ logger }));
app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.use(router);

app.listen(env.PORT, () => {
  logger.info(`Server running on port ${env.PORT}`);
});
