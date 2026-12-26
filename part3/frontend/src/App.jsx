import { useState, useEffect } from 'react';
import personService from './services/persons';
import Filter from './components/Filter';
import PersonForm from './components/PersonForm';
import Persons from './components/Persons';
import Notification from './components/Notification';

const App = () => {
	const [persons, setPersons] = useState([]);
	const [newPerson, setNewPerson] = useState({ name: '', number: '' });
	const [userFilter, setUserFilter] = useState('');
	const [notificationDetails, setNotificationDetails] = useState(null);

	useEffect(() => {
		personService
			.getAll()
			.then((persons) => {
				setPersons(persons);
			})
			.catch((error) => {
				setNotificationDetails({
					message: `Failed to fetch persons ${error}`,
					type: 'error',
				});
				setTimeout(() => {
					setNotificationDetails(null);
				}, 5000);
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
						setNotificationDetails({
							message: `${updatedNewPerson.name} phone number updated successfully!`,
							type: 'success',
						});
						setTimeout(() => {
							setNotificationDetails(null);
						}, 5000);
						setNewPerson({ name: '', number: '' });
					})
					.catch((error) => {
						setNotificationDetails({
							message: `User ${updatedNewPerson.name} was already deleted from the server! ${error}`,
							type: 'error',
						});
						setPersons((prev) =>
							prev.filter((person) => person.id !== updatedNewPerson.id),
						);
						setTimeout(() => {
							setNotificationDetails(null);
						}, 5000);
					});
			}
		} else if (newPerson.name !== '') {
			personService
				.create(newPerson)
				.then((person) => {
					setPersons((prev) => [...prev, person]);
					setNotificationDetails({
						message: `${person.name} added successfully!`,
						type: 'success',
					});
					setTimeout(() => {
						setNotificationDetails(null);
					}, 5000);
					setNewPerson({ name: '', number: '' });
				})
				.catch((error) => {
					setNotificationDetails({
						message: `Failed to add user to the phonebook ${error}`,
						type: 'error',
					});
					setTimeout(() => {
						setNotificationDetails(null);
					}, 5000);
				});
		}
	};

	const handleDelete = (id) => {
		const userConfirmation = window.confirm(
			'Are you sure you want to delete the person from the phonebook?',
		);
		if (userConfirmation) {
			personService
				.deletePerson(id)
				.then(() => {
					setPersons((prev) => prev.filter((person) => person.id !== id));
				})
				.catch((error) => {
					setNotificationDetails({
						message: `User was already deleted from the phonebook! ${error}`,
						type: 'error',
					});
					setTimeout(() => {
						setNotificationDetails(null);
					}, 5000);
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
			<Notification notificationDetails={notificationDetails} />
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
					onDelete={handleDelete}
				/>
			</section>
		</div>
	);
};

export default App;

