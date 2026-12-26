const Person = ({ person, onDelete }) => {
	return (
		<>
			<p>
				{person.name} {person.number}{' '}
				<button type='button' onClick={() => onDelete(person.id)}>
					Delete
				</button>
			</p>
		</>
	);
};

const Persons = ({ persons, userFilter, onDelete }) => {
	const personsToShow =
		userFilter !== ''
			? persons.filter((person) =>
					person.name.toLowerCase().includes(userFilter.toLowerCase()),
				)
			: persons;

	if (personsToShow.length === 0) return <p>No persons found!</p>;

	return personsToShow.map((person) => (
		<Person key={person.id} person={person} onDelete={onDelete} />
	));
};

export default Persons;

