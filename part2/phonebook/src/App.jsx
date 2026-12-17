import { useState } from 'react';

const App = () => {
	const [persons, setPersons] = useState([
		{ id: 1, name: 'Arto Hellas', number: '040-1234567' },
	]);
	const [newPerson, setNewPerson] = useState({ name: '', number: '' });
	const [userFilter, setUserFilter] = useState('');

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

	const handleUserSearch = (e) => {
		setUserFilter(e.target.value);
	};

	const filteredUsers = () => {
		const foundPersons = persons.filter((person) =>
			person.name.toLowerCase().includes(userFilter.toLowerCase()),
		);

		if (foundPersons.length === 0) {
			return <p>No persons found!</p>;
		}

		return foundPersons.map((person) => (
			<p key={person.id}>
				{person.name} {person.number}
			</p>
		));
	};

	const phonebookNumbers = persons.map((person) => (
		<p key={person.id}>
			{person.name} {person.number}
		</p>
	));

	return (
		<div>
			<h2>Phonebook</h2>
			<div>
				<label htmlFor='search'>
					Filter shown with:
					<input
						type='text'
						name='search'
						id='search'
						value={userFilter}
						onChange={handleUserSearch}
					/>
				</label>
			</div>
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
				{userFilter !== '' ? filteredUsers() : phonebookNumbers}
			</section>
		</div>
	);
};

export default App;

