import express from 'express';
import morgan from 'morgan';

const app = express();
const PORT = process.env.PORT || 3001;
app.use(express.json());
app.use(express.static('dist'));
app.use;
morgan.token('body', (request, response) => JSON.stringify(request.body));
app.use(
	morgan(':method :url :status :res[content-length] - :response-time ms :body'),
);

const generateId = () => {
	const maxId =
		persons.length > 0
			? Math.max(...persons.map((person) => Number(person.id)))
			: 0;

	return String(maxId + 1);
};

const unknownEndpoint = (request, response, next) => {
	response.status(404).send({ error: 'Unknown endpoint' });
};

let persons = [
	{
		id: '1',
		name: 'Arto Hellas',
		number: '040-123456',
	},
	{
		id: '2',
		name: 'Ada Lovelace',
		number: '39-44-5323523',
	},
	{
		id: '3',
		name: 'Dan Abramov',
		number: '12-43-234345',
	},
	{
		id: '4',
		name: 'Mary Poppendieck',
		number: '39-23-6423122',
	},
];

app.get('/api/persons', (request, response) => {
	response.json(persons);
});

app.get('/info', (request, response) => {
	response.send(`
		<p>Phonebook has info for ${persons.length} people</p>
		<p>${new Date()}</p>	
	`);
});

app.get('/api/persons/:id', (request, response) => {
	const { id } = request.params;
	const person = persons.find((person) => person.id === id);

	if (person) {
		response.json(person);
	} else {
		response
			.status(404)
			.json({
				error: 'No person found!',
			})
			.end();
	}
});

app.delete('/api/persons/:id', (request, response) => {
	const { id } = request.params;
	persons = persons.filter((person) => person.id !== id);

	response.status(204).end();
});

app.post('/api/persons', (request, response) => {
	const { name, number } = request.body;
	const isDuplicate = persons.find((person) => person.name === name);

	if (isDuplicate) {
		return response.json({
			error: 'Name must be unique!',
		});
	}

	if (!name) {
		return response.json({
			error: 'Person name is missing',
		});
	}

	if (!number) {
		return response.json({
			error: 'Person phone number is missing',
		});
	}

	const newPerson = {
		id: generateId(),
		name,
		number,
	};

	persons = [...persons, newPerson];

	response.json(newPerson);
});

app.use(unknownEndpoint);

app.listen(PORT, () => {
	console.log(`Server is running on ${new URL(`http://localhost:${PORT}`)}`);
});
