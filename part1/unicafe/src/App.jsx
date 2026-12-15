import { useState } from 'react';

const Button = ({ text, onClick }) => {
	return <button onClick={onClick}>{text}</button>;
};

const StatisticsLine = ({ text, value }) => {
	return (
		<tr>
			<td>{text}</td>
			<td>{value}</td>
		</tr>
	);
};

const Statistics = ({ good, neutral, bad, allVotes, average, positive }) => {
	if (allVotes === 0) {
		return (
			<>
				<p>No feedback</p>
			</>
		);
	}

	return (
		<>
			<h2>Statistics</h2>
			<table>
				<tbody>
					<StatisticsLine text={'Good'} value={good} />
					<StatisticsLine text={'Neutral'} value={neutral} />
					<StatisticsLine text={'Bad'} value={bad} />
					<StatisticsLine text={'All Votes'} value={allVotes} />
					<StatisticsLine text={'Average'} value={average.toFixed(2)} />
					<StatisticsLine text={'Positive'} value={`${positive.toFixed(2)}%`} />
				</tbody>
			</table>
		</>
	);
};

const App = () => {
	const [good, setGood] = useState(0);
	const [neutral, setNeutral] = useState(0);
	const [bad, setBad] = useState(0);
	const allVotes = good + neutral + bad;
	const average = allVotes === 0 ? 0 : (good - bad) / allVotes;
	const positive = (good / allVotes) * 100 || 0;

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
				<Statistics
					good={good}
					bad={bad}
					neutral={neutral}
					allVotes={allVotes}
					average={average}
					positive={positive}
				/>
			</section>
		</>
	);
};

export default App;

