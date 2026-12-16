const Header = ({ courseTitle }) => {
	return <h1>{courseTitle}</h1>;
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

const Course = ({ course }) => {
	return (
		<>
			<Header courseTitle={course.name} />
			<Content parts={course.parts} />
		</>
	);
};

export default Course;

