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
	name: String,
	number: String,
});

personSchema.set('toJSON', {
	transform: (document, returnedObject) => {
		returnedObject.id = returnedObject._id.toString();
		delete returnedObject._id;
		delete returnedObject.__v;
	},
});

export default mongoose.model('Person', personSchema);

