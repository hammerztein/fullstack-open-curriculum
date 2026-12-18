import { useState, useEffect } from 'react';
import personService from './services/persons';
import Filter from './components/Filter';
import PersonForm from './components/PersonForm';
import Persons from './components/Persons';

const App = () => {
	const [persons, setPersons] = useState([]);
	const [newPerson, setNewPerson] = useState({ name: '', number: '' });
	const [userFilter, setUserFilter] = useState('');

	useEffect(() => {
		personService.getAll().then((persons) => {
			setPersons(persons);
		});
	}, []);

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
			personService.create(newPerson).then((person) => {
				setPersons([...persons, person]);
				setNewPerson({ name: '', number: '' });
			});
		}
	};

	const handleDelte = (id) => {
		if (window.confirm('Are you sure you want to the person?')) {
			personService.deletePerson(id).then(() => {
				setPersons((prev) => prev.filter((person) => person.id !== id));
			});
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
				<Persons
					persons={persons}
					userFilter={userFilter}
					onDelete={handleDelte}
				/>
			</section>
		</div>
	);
};

export default App;

