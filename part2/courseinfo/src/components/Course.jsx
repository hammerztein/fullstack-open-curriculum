const Header = ({ courseTitle }) => {
	return <h2>{courseTitle}</h2>;
};

const Part = ({ name, exercises }) => {
	return (
		<p>
			{name} {exercises}
		</p>
	);
};

const Content = ({ parts }) => {
	const courseParts = parts.map((part) => {
		return <Part key={part.id} name={part.name} exercises={part.exercises} />;
	});
	return <div>{courseParts}</div>;
};

const Total = ({ exerciseCount }) => {
	return (
		<p>
			<strong>Total of {exerciseCount} exercises</strong>
		</p>
	);
};

const Course = ({ course }) => {
	const exerciseCount = course.parts.reduce(
		(sum, current) => sum + current.exercises,
		0,
	);
	return (
		<article>
			<Header courseTitle={course.name} />
			<Content parts={course.parts} />
			<Total exerciseCount={exerciseCount} />
		</article>
	);
};

export default Course;

