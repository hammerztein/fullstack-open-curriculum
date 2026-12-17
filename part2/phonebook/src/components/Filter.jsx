const Filter = ({ userFilter, onFilterChange }) => {
	return (
		<div>
			<label htmlFor='filter'>
				Filter shown with:
				<input
					type='text'
					name='filter'
					id='filter'
					value={userFilter}
					onChange={onFilterChange}
				/>
			</label>
		</div>
	);
};

export default Filter;

