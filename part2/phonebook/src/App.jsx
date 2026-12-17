import { useState } from 'react';

const App = () => {
	const [persons, setPersons] = useState([{ id: 1, name: 'Arto Hellas' }]);
	const [newName, setNewName] = useState('');

	const addUser = (e) => {
		e.preventDefault();
		const isDuplicate = persons.find((person) => person.name === newName);

		if (isDuplicate) {
			alert(`${newName} is already added to phonebook`);
			return;
		}

		if (newName !== '') {
			const newPerson = {
				id: persons.length + 1,
				name: newName,
			};

			setPersons([...persons, newPerson]);
			setNewName('');
		}
	};

	const phonebookNumbers = persons.map((person) => (
		<p key={person.id}>{person.name}</p>
	));

	return (
		<div>
			<h2>Phonebook</h2>
			<form onSubmit={addUser}>
				<div>
					<label htmlFor='name'>Name:</label>
					<input
						type='text'
						name='name'
						id='name'
						value={newName}
						onChange={(e) => setNewName(e.target.value)}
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

