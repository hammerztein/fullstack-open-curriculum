const SearchInput = ({ onSearch }) => {
	return (
		<div>
			<label htmlFor='country'>Find countries: </label>
			<input
				type='text'
				id='country'
				name='country'
				onChange={onSearch}
				required
			/>
		</div>
	);
};

export default SearchInput;

