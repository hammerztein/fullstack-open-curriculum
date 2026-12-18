import { useState, useEffect } from 'react';
import axios from 'axios';
import Filter from './components/Filter';
import PersonForm from './components/PersonForm';
import Persons from './components/Persons';

const App = () => {
	const [persons, setPersons] = useState([]);
	const [newPerson, setNewPerson] = useState({ name: '', number: '' });
	const [userFilter, setUserFilter] = useState('');

	useEffect(() => {
		axios.get('http://localhost:3001/persons').then((response) => {
			setPersons(response.data);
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
			axios
				.post('http://localhost:3001/persons', newPerson)
				.then((response) => {
					setPersons([...persons, response.data]);
					setNewPerson({ name: '', number: '' });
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
				<Persons persons={persons} userFilter={userFilter} />
			</section>
		</div>
	);
};

export default App;

