const Country = ({ country }) => {
	return (
		<>
			<h1>{country.name.common}</h1>
			<p>Capital {country.capital}</p>
			<p>Area {country.area}</p>
			<h2>Languages</h2>
			<ul>
				{Object.values(country.languages).map((language) => (
					<li key={language}>{language}</li>
				))}
			</ul>
			<img
				src={country.flags.png}
				alt={country.flags.alt}
				style={{ border: '1px solid black' }}
			/>
		</>
	);
};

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

