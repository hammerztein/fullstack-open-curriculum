import { useState } from 'react';
import Filter from './components/Filter';
import PersonForm from './components/PersonForm';
import Persons from './components/Persons';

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

	const handleFilterChange = (e) => {
		setUserFilter(e.target.value);
	};

	return (
		<div>
			<h2>Phonebook</h2>
			<Filter userFilter={userFilter} onFilterChange={handleFilterChange} />
			<PersonForm
				name={newPerson.name}
				number={newPerson.number}
				onInputChange={handleInputChange}
				onFormSubmit={handleFormSubmit}
			/>
			<section>
				<h2>Numbers</h2>
				<Persons persons={persons} userFilter={userFilter} />
			</section>
		</div>
	);
};

export default App;

