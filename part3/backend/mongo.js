import mongoose from 'mongoose';

if (process.argv.length < 3) {
	console.log('Give password as an argument');
	process.exit(1);
}

const password = process.argv[2];
const url = `mongodb+srv://fullstack:${password}@cluster0.talhaoj.mongodb.net/phonebook?retryWrites=true&w=majority&appName=Cluster0`;

mongoose.set('strictQuery', false);
mongoose.connect(url, { family: 4 });

const personSchema = new mongoose.Schema({
	id: String,
	name: String,
	number: String,
});

const Person = mongoose.model('Person', personSchema);

if (process.argv.length === 5) {
	const name = process.argv[3];
	const number = process.argv[4];
	const person = new Person({
		name,
		number,
	});

	person.save().then((result) => {
		console.log(`Added ${result.name} number ${result.number} to phonebook`);
		mongoose.connection.close();
	});
} else if (process.argv.length === 3) {
	Person.find({}).then((persons) => {
		if (persons.length === 0) {
			console.log('Phonebook is empty, add new persons first!');
		} else {
			console.log('Phonebook:');
			persons.forEach((person) => {
				console.log(person.name, person.number);
			});
		}
		mongoose.connection.close();
	});
} else {
	console.error(
		'Please provide either a password only or a password and new person details.',
	);
	process.exit(1);
}

