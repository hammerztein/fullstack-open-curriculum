const Notification = ({ notificationDetails }) => {
	if (notificationDetails === null) return null;

	return (
		<div className={`notification ${notificationDetails.type}`}>
			{notificationDetails.message}
		</div>
	);
};

export default Notification;

