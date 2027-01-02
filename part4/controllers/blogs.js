import { Router } from 'express';

const blogsRouter = Router();

blogsRouter.get('/', (request, response) => {
	response.send('Hello');
});

export default blogsRouter;
