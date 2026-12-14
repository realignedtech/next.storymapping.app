// The homepage illustrations and the interactive map follow the same checkout journey.
export const epics = [
	{ key: 'SMD-1', title: 'Find products', color: '#579dff' },
	{ key: 'SMD-2', title: 'Product details', color: '#9f8fef' },
	{ key: 'SMD-3', title: 'Shopping cart', color: '#e2b203' },
	{ key: 'SMD-4', title: 'Checkout', color: '#4bce97' },
	{ key: 'SMD-5', title: 'Order tracking', color: '#f38a78' }
];

export const lanes = {
	sprint: ['Sprint 12', 'Backlog'],
	release: ['Release 1.0', 'Unscheduled']
};

export const issues = [
	{ key: 'SMD-10', title: 'Search by name', epic: 0, sprint: 0, release: 0, points: 3, status: 'Done', owner: 'AM' },
	{ key: 'SMD-11', title: 'Show product photos', epic: 1, sprint: 0, release: 0, points: 2, status: 'Done', owner: 'JS' },
	{ key: 'SMD-12', title: 'Change quantity', epic: 2, sprint: 0, release: 0, points: 2, status: 'In progress', owner: 'NK' },
	{ key: 'SMD-13', title: 'Pay by card', epic: 3, sprint: 0, release: 0, points: 5, status: 'In progress', owner: 'AM' },
	{ key: 'SMD-14', title: 'Send confirmation', epic: 4, sprint: 0, release: 0, points: 3, status: 'To do', owner: 'JS' },
	{ key: 'SMD-15', title: 'Filter by brand', epic: 0, sprint: 1, release: 1, points: 2, status: 'To do', owner: 'NK' },
	{ key: 'SMD-16', title: 'Read reviews', epic: 1, sprint: 1, release: 1, points: 5, status: 'To do', owner: 'AM' },
	{ key: 'SMD-17', title: 'Save cart for later', epic: 2, sprint: 1, release: 1, points: 3, status: 'To do', owner: 'JS' },
	{ key: 'SMD-18', title: 'Apply a coupon', epic: 3, sprint: 1, release: 0, points: 2, status: 'To do', owner: 'NK' },
	{ key: 'SMD-19', title: 'Track delivery', epic: 4, sprint: 1, release: 1, points: 3, status: 'To do', owner: 'AM' }
];
