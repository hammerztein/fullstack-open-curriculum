import express from 'express';
import morgan from 'morgan';
import 'dotenv/config';
import Person from './models/person.js';

const app = express();
const PORT = process.env.PORT;
app.use(express.json());
app.use(express.static('dist'));
app.use;
morgan.token('body', (request, response) => JSON.stringify(request.body));
app.use(
	morgan(':method :url :status :res[content-length] - :response-time ms :body'),
);

const unknownEndpoint = (request, response, next) => {
	response.status(404).send({ error: 'Unknown endpoint' });
};

app.get('/api/persons', (request, response) => {
	Person.find({}).then((persons) => response.json(persons));
});

app.get('/info', (request, response) => {
	Person.find({}).then((persons) =>
		response.send(`
		<p>Phonebook has info for ${persons.length} people</p>
		<p>${new Date()}</p>
	`),
	);
});

app.get('/api/persons/:id', (request, response) => {
	const { id } = request.params;
	Person.findById(id)
		.then((person) => response.json(person))
		.catch((error) => response.json({ message: 'No person found' }).end());
});

app.delete('/api/persons/:id', (request, response) => {
	const { id } = request.params;
	persons = persons.filter((person) => person.id !== id);

	response.status(204).end();
});

app.post('/api/persons', (request, response) => {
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
			response.json({ message: 'Failed to save a person!' });
		});
});

app.use(unknownEndpoint);

app.listen(PORT, () => {
	console.log(`Server is running on ${new URL(`http://localhost:${PORT}`)}`);
});
