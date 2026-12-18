import axios from 'axios';

const URL = 'http://localhost:3001/persons';

const getAll = () => {
	const request = axios.get(URL);
	return request.then((response) => response.data);
};

const create = (personObj) => {
	const request = axios.post(URL, personObj);
	return request.then((response) => response.data);
};

const deletePerson = (id) => {
	const request = axios.delete(`${URL}/${id}`);
	return request.then((response) => response.data);
};

const updatePhoneNumber = (id, personObj) => {
	const request = axios.put(`${URL}/${id}`, personObj);
	return request.then((response) => response.data);
};

export default {
	getAll,
	create,
	deletePerson,
	updatePhoneNumber,
};

