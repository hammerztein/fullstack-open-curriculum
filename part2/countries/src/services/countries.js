import axios from 'axios';

const ALL_COUNTRIES_URL =
	'https://studies.cs.helsinki.fi/restcountries/api/all';

const getAll = () => {
	return axios.get(ALL_COUNTRIES_URL).then((response) => response.data);
};

export default {
	getAll,
};

