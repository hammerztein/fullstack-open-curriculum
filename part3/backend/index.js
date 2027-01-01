import express from 'express';
import morgan from 'morgan';
import 'dotenv/config';
import Person from './models/person.js';

const app = express();
const PORT = process.env.PORT;
app.use(express.json());
app.use(express.static('dist'));
morgan.token('body', (request, response) => JSON.stringify(request.body));
app.use(
	morgan(':method :url :status :res[content-length] - :response-time ms :body'),
);

const unknownEndpoint = (request, response, next) => {
	response.status(404).send({ error: 'Unknown endpoint' });
};

const errorHandler = (error, request, response, next) => {
	console.error(error.message);

	if (error.name === 'CastError') {
		return response.status(400).send({ error: 'Malformatted id' });
	}

	if (error.name === 'ValidationError') {
		return response.status(400).send({ error: error.message });
	}

	next(error);
};

app.get('/api/persons', (request, response, next) => {
	Person.find({})
		.then((persons) => response.json(persons))
		.catch((error) => {
			next(error);
		});
});

app.get('/info', (request, response, next) => {
	Person.find({})
		.then((persons) =>
			response.send(`
		<p>Phonebook has info for ${persons.length} people</p>
		<p>${new Date()}</p>
	`),
		)
		.catch((error) => {
			next(error);
		});
});

app.get('/api/persons/:id', (request, response, next) => {
	const { id } = request.params;
	Person.findById(id)
		.then((person) => {
			if (person) {
				response.json(person);
			} else {
				response.status(404).json({ message: 'No person found' }).end();
			}
		})
		.catch((error) => next(error));
});

app.delete('/api/persons/:id', (request, response, next) => {
	const { id } = request.params;

	Person.findByIdAndDelete(id)
		.then((result) => {
			response.status(204).end();
		})
		.catch((error) => next(error));
});

app.put('/api/persons/:id', (request, response, next) => {
	const { name, number } = request.body;
	const { id } = request.params;

	Person.findById(id)
		.then((person) => {
			if (!person) {
				return response.status(404).json({ message: 'No person found' }).end();
			}

			person.name = name;
			person.number = number;

			return person
				.save()
				.then((updatedPerson) => {
					response.json(updatedPerson);
				})
				.catch((error) => next(error));
		})
		.catch((error) => next(error));
});

app.post('/api/persons', (request, response, next) => {
	const { name, number } = request.body;

	const person = new Person({
		name,
		number,
	});

	person
		.save()
		.then((savedPerson) => {
			response.json(savedPerson);
		})
		.catch((error) => {
			next(error);
		});
});

app.use(unknownEndpoint);
app.use(errorHandler);

app.listen(PORT, () => {
	console.log(`Server is running on ${new URL(`http://localhost:${PORT}`)}`);
});
