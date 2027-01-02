import express from 'express';
import mongoose from 'mongoose';
import logger from './utils/logger.js';
import config from './utils/config.js';
import middleware from './utils/middleware.js';
import blogsRouter from './controllers/blogs.js';

const app = express();

logger.info('Connecting to', config.MONGODB_URI);

mongoose
	.connect(config.MONGODB_URI)
	.then(() => {
		console.log('Successfully connected to MongoDB');
	})
	.catch((error) => {
		console.log('Failed to connected to MongoDB: ', error.message);
	});

app.use(express.json());
app.use(middleware.requestLogger);

app.use('/api/blogs', blogsRouter);

app.use(middleware.unknownEndpoint);
app.use(middleware.errorHandler);

export default app;
