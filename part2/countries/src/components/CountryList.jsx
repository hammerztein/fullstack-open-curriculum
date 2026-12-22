import Country from './Country';

const CountryItem = ({ country }) => {
	return <li>{country.name.common}</li>;
};

const CountryList = ({ countries }) => {
	const renderOuput = () => {
		if (countries.length > 10) {
			return <p>Too many matches, specify another filter</p>;
		}

		if (countries.length === 1) {
			return <Country country={countries[0]} />;
		}

		if (countries.length === 0) {
			return <p>No countries found!</p>;
		}

		return (
			<ul>
				{countries.map((country) => (
					<CountryItem key={country.cca3} country={country} />
				))}
			</ul>
		);
	};

	return <article>{renderOuput()}</article>;
};

export default CountryList;
