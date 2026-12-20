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
		personService
			.getAll()
			.then((persons) => {
				setPersons(persons);
			})
			.catch((error) => {
				console.error('Failed to fetch persons', error);
			});
	}, []);

	const handleFormSubmit = (e) => {
		e.preventDefault();
		const duplicatePerson = persons.find(
			(person) => person.name === newPerson.name,
		);

		if (duplicatePerson) {
			const userConfirmation = window.confirm(
				'Person is already in the phonebook, do you wish to update the phone number?',
			);

			if (userConfirmation) {
				const updatedNewPerson = {
					...duplicatePerson,
					number: newPerson.number,
				};
				personService
					.updatePhoneNumber(duplicatePerson.id, updatedNewPerson)
					.then((updatedPerson) => {
						setPersons((prev) => {
							return prev.map((person) => {
								return person.id === updatedPerson.id ? updatedPerson : person;
							});
						});
						setNewPerson({ name: '', number: '' });
					})
					.catch((error) => {
						console.error('Failed to updated user phone number', error);
					});
			}
		} else if (newPerson.name !== '') {
			personService
				.create(newPerson)
				.then((person) => {
					setPersons((prev) => [...prev, person]);
					setNewPerson({ name: '', number: '' });
				})
				.catch((error) => {
					console.error('Failed to add user to the phonebook', error);
				});
		}
	};

	const handleDelte = (id) => {
		const userConfirmation = window.confirm(
			'Are you sure you want to the person?',
		);
		if (userConfirmation) {
			personService
				.deletePerson(id)
				.then(() => {
					setPersons((prev) => prev.filter((person) => person.id !== id));
				})
				.catch((error) => {
					console.error('Failed to delete a person', error);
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

