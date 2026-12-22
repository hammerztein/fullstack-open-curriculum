import { useState } from 'react';
import countryService from './services/countries';
import SearchInput from './components/SearchInput';
import Countries from './components/Countries';

const App = () => {
	const [countries, setCountries] = useState([]);

	const handleSearch = (e) => {
		const { value } = e.target;
		countryService.getAll().then((countries) => {
			setCountries(() => {
				return countries.filter((country) => {
					return country.name.common
						.toLowerCase()
						.includes(value.toLowerCase());
				});
			});
		});
	};

	return (
		<section>
			<SearchInput onSearch={handleSearch} />
			<Countries countries={countries} />
		</section>
	);
};

export default App;

