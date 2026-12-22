import axios from 'axios';

const WEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather?';
const API_KEY = import.meta.env.VITE_WEATHER_KEY;

const getWeatherData = (lat, lon) => {
	const queryParams = `lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
	return axios
		.get(`${WEATHER_URL}${queryParams}`)
		.then((response) => response.data);
};

export default {
	getWeatherData,
};

