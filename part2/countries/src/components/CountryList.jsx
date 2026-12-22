import Country from './Country';

const CountryItem = ({ country, onShow }) => {
	return (
		<li>
			<span style={{ marginInlineEnd: '4px' }}>{country.name.common}</span>
			<button onClick={() => onShow(country)} type='button'>
				Show
			</button>
		</li>
	);
};

const CountryList = ({ countries, selectedCountry, onSelectCountry }) => {
	const renderOuput = () => {
		if (selectedCountry) {
			return <Country key={selectedCountry.cca3} country={selectedCountry} />;
		}
		if (countries.length > 10) {
			return <p>Too many matches, specify another filter</p>;
		}

		if (countries.length === 1) {
			return <Country key={countries[0].cca3} country={countries[0]} />;
		}

		if (countries.length === 0) {
			return <p>No countries found!</p>;
		}

		return (
			<ul>
				{countries.map((country) => (
					<CountryItem
						key={country.cca3}
						country={country}
						onShow={onSelectCountry}
					/>
				))}
			</ul>
		);
	};

	return <article>{renderOuput()}</article>;
};

export default CountryList;
