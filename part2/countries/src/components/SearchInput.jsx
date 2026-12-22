const SearchInput = ({ onSearch, filter }) => {
	return (
		<div>
			<label htmlFor='country'>Find countries: </label>
			<input
				type='text'
				id='country'
				name='country'
				value={filter}
				onChange={onSearch}
				required
			/>
		</div>
	);
};

export default SearchInput;

