import mongoose from 'mongoose';

mongoose.set('strictQuery', false);

const URL = process.env.MONGODB_URI;
console.log('Connecting to', URL);
mongoose
	.connect(URL, { family: 4 })
	.then((response) => {
		console.log('Successfully connected to MongoDB');
	})
	.catch((error) => {
		console.log('Failed to connected to MongoDB: ', error.message);
	});

const personSchema = new mongoose.Schema({
	name: {
		type: String,
		minLength: [3, 'Name must be at least 3 characters long.'],
		required: true,
	},
	number: {
		type: String,
		minLength: [8, 'Number must be at least 8 chacters long.'],
		required: true,
		validate: {
			validator: (number) => /^\d{2,3}-\d+$/.test(number),
			message: 'Phone number must have the format XX-XXXXXX or XXX-XXXXXX.',
		},
	},
});

personSchema.set('toJSON', {
	transform: (document, returnedObject) => {
		returnedObject.id = returnedObject._id.toString();
		delete returnedObject._id;
		delete returnedObject.__v;
	},
});

export default mongoose.model('Person', personSchema);

