const PersonForm = ({ name, number, onInputChange, onFormSubmit }) => {
	return (
		<form onSubmit={onFormSubmit}>
			<div>
				<label htmlFor='name'>Name:</label>
				<input
					type='text'
					name='name'
					id='name'
					value={name}
					onChange={onInputChange}
					required
				/>
			</div>
			<div>
				<label htmlFor='number'>Number:</label>
				<input
					type='tel'
					name='number'
					id='number'
					value={number}
					onChange={onInputChange}
					required
				/>
			</div>
			<div>
				<button type='submit'>Add Person</button>
			</div>
		</form>
	);
};

export default PersonForm;

