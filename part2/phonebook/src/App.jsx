import { useState } from 'react';

const App = () => {
	const [persons, setPersons] = useState([
		{ id: 1, name: 'Arto Hellas', number: '040-1234567' },
	]);
	const [newPerson, setNewPerson] = useState({ name: '', number: '' });

	const handleFormSubmit = (e) => {
		e.preventDefault();
		const isDuplicate = persons.find(
			(person) => person.name === newPerson.name,
		);

		if (isDuplicate) {
			alert(`${newPerson.name} is already added to phonebook`);
			return;
		}

		if (newPerson.name !== '') {
			const personWithId = {
				id: persons.length + 1,
				...newPerson,
			};
			setPersons([...persons, personWithId]);
			setNewPerson({ name: '', number: '' });
		}
	};

	const handleInputChange = (e) => {
		const { id, value } = e.target;

		setNewPerson({ ...newPerson, [id]: value });
	};

	const phonebookNumbers = persons.map((person) => (
		<p key={person.id}>
			{person.name} {person.number}
		</p>
	));

	return (
		<div>
			<h2>Phonebook</h2>
			<form onSubmit={handleFormSubmit}>
				<div>
					<label htmlFor='name'>Name:</label>
					<input
						type='text'
						name='name'
						id='name'
						value={newPerson.name}
						onChange={handleInputChange}
						required
					/>
				</div>
				<div>
					<label htmlFor='number'>Number:</label>
					<input
						type='tel'
						name='number'
						id='number'
						value={newPerson.number}
						onChange={handleInputChange}
						required
					/>
				</div>
				<div>
					<button type='submit'>Add Person</button>
				</div>
			</form>
			<section>
				<h2>Numbers</h2>
				{phonebookNumbers}
			</section>
		</div>
	);
};

export default App;

