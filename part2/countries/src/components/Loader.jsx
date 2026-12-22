const Loader = ({ isLoading }) => {
	if (!isLoading) return;

	return <p>Loading countries data...</p>;
};

export default Loader;

