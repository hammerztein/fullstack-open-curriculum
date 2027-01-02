import express from 'express';
import logger from './utils/logger.js';
import config from './utils/config.js';
import middleware from './utils/middleware.js';
import blogsRouter from './controllers/blogs.js';

const app = express();

logger.info('Connecting to', config.MONGODB_URI);

app.use(express.json());
app.use(middleware.requestLogger);
app.use(middleware.unknownEndpoint);
app.use(middleware.errorHandler);

app.use('/api/blogs', blogsRouter);

export default app;
