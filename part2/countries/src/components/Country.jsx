import { useEffect, useState } from 'react';
import weatherService from '../services/weather';
import Loader from './Loader';

const Country = ({ country }) => {
	const [weatherData, setWeatherData] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [errorMsg, setErrorMsg] = useState('');

	useEffect(() => {
		let cancelFetch = false;
		if (!country) return;

		weatherService
			.getWeatherData(country.latlng[0], country.latlng[1])
			.then((data) => {
				if (!cancelFetch) {
					setWeatherData(data);
				}
			})
			.catch((error) => {
				if (!cancelFetch) {
					setErrorMsg(`Failed to fetch weather data ${error?.message}`);
				}
			})
			.finally(() => {
				if (!cancelFetch) {
					setIsLoading(false);
				}
			});

		return () => {
			cancelFetch = true;
		};
	}, [country]);

	const languages = Object.values(country.languages || {});
	return (
		<>
			<h1>{country.name.common}</h1>
			<p>Capital {country.capital[0]}</p>
			<p>Area {country.area}</p>
			<h2>Languages</h2>
			<ul>
				{languages.map((language) => (
					<li key={language}>{language}</li>
				))}
			</ul>
			<img
				src={country.flags.png}
				alt={country.flags.alt}
				style={{ border: '1px solid black' }}
			/>

			{isLoading ? (
				<Loader />
			) : errorMsg !== '' ? (
				<p>{errorMsg}</p>
			) : (
				<>
					<h2>Weather in {country.capital}</h2>
					<p>Temperature {weatherData.main.temp}°C</p>
					<p>Wind {weatherData.wind.speed} m/s</p>
					<img
						src={`https://openweathermap.org/payload/api/media/file/${weatherData.weather[0].icon}.png`}
						alt={weatherData.weather[0].description}
					/>
				</>
			)}
		</>
	);
};

export default Country;

