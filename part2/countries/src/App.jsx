import { useEffect, useState } from 'react';
import countryService from './services/countries';
import SearchInput from './components/SearchInput';
import CountryList from './components/CountryList';

const App = () => {
	const [countries, setCountries] = useState([]);
	const [selectedCountry, setSelectedCountry] = useState(null);
	const [filter, setFilter] = useState('');

	useEffect(() => {
		countryService.getAll().then((countries) => {
			setCountries(countries);
		});
	}, []);

	const handleSearch = (e) => {
		setSelectedCountry(null);
		const { value } = e.target;
		setFilter(value);
	};

	const handleCountrySelection = (country) => {
		setSelectedCountry(country);
	};

	const filteredCountries = countries.filter((country) =>
		country.name.common.toLowerCase().includes(filter.toLowerCase()),
	);

	return (
		<section>
			<SearchInput onSearch={handleSearch} />
			<CountryList
				countries={filteredCountries}
				selectedCountry={selectedCountry}
				onSelectCountry={handleCountrySelection}
			/>
		</section>
	);
};

export default App;

