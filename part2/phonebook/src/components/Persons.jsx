const Person = ({ person }) => {
	return (
		<p>
			{person.name} {person.number}
		</p>
	);
};

const Persons = ({ persons, userFilter }) => {
	const personsToShow =
		userFilter !== ''
			? persons.filter((person) =>
					person.name.toLowerCase().includes(userFilter.toLowerCase()),
				)
			: persons;

	if (personsToShow.length === 0) return <p>No persons found!</p>;

	return personsToShow.map((person) => (
		<Person key={person.id} person={person} />
	));
};

export default Persons;

