const formatter = new Intl.DateTimeFormat('en-GB', {
	day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
});

export function formatDate(timestamp) {
	return timestamp ? formatter.format(new Date(timestamp)) : '';
}
