import { useState } from 'react';

const Button = ({ text, onClick }) => {
	return <button onClick={onClick}>{text}</button>;
};

const App = () => {
	const [good, setGood] = useState(0);
	const [neutral, setNeutral] = useState(0);
	const [bad, setBad] = useState(0);

	const handleClick = (e) => {
		const btnStates = {
			good: setGood,
			neutral: setNeutral,
			bad: setBad,
		};
		const buttonName = e.target.textContent;

		btnStates[buttonName]((prev) => prev + 1);
	};

	return (
		<>
			<section>
				<h1>Give feedback</h1>
				<div>
					<Button text={'good'} onClick={handleClick} />
					<Button text={'neutral'} onClick={handleClick} />
					<Button text={'bad'} onClick={handleClick} />
				</div>
			</section>
			<section>
				<h2>Statistics</h2>
				<ul>
					<li>Good: {good}</li>
					<li>Neutral: {neutral}</li>
					<li>Bad: {bad}</li>
				</ul>
			</section>
		</>
	);
};

export default App;

