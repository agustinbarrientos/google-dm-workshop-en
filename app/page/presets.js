// The buildings that "Fill it for me" offers.
// Each one fills the floors between the entrance and the terrace, bottom first.
// A description says what is on the floor and then what people say when they go there.
// `icon` is the name of the building's icon in view.js.
export const PRESETS = [
	{
		name: 'Hospital',
		icon: 'hospital',
		floors: [
			{
				name: 'Emergency room',
				description: 'Urgent care at any hour. I had an accident, I cut myself, I feel very sick, I need a doctor now.',
			},
			{
				name: 'Laboratory',
				description: 'Blood and urine tests. I came to have blood drawn, to leave a sample, to pick up my results.',
			},
			{
				name: 'Pediatrics',
				description: 'Doctors for children and babies. My son has a fever, the baby has a checkup, vaccines for kids.',
			},
			{
				name: 'Orthopedics',
				description: 'Bones, muscles and injuries. I twisted my ankle, my knee hurts, I think I broke my arm.',
			},
			{
				name: 'Cardiology',
				description: 'Heart doctors. My chest hurts, I have high blood pressure, I came for an electrocardiogram.',
			},
			{
				name: 'Maternity',
				description: 'Pregnancy and births. My wife is giving birth, I came for an ultrasound, I came to visit a newborn.',
			},
		],
	},
	{
		name: 'Mall',
		icon: 'mall',
		floors: [
			{
				name: 'Supermarket',
				description: 'Food and things for the house. I have to buy milk, bread, fruit, detergent, the groceries for the week.',
			},
			{
				name: 'Clothes and shoes',
				description: 'Clothing and shoe stores. I want a shirt, I need sneakers, I want to try on some pants.',
			},
			{
				name: 'Electronics',
				description: 'Phones, computers and TVs. My phone broke, I need a charger, I want a laptop.',
			},
			{
				name: 'Toy store',
				description: 'Toys and games for children. I need a gift for my nephew, a doll, a board game.',
			},
			{
				name: 'Food court',
				description: 'Restaurants and fast food. I am hungry, I want to have lunch, we came for a burger or a pizza.',
			},
			{
				name: 'Movie theater',
				description: 'Movie screens. I came to see a movie, I have tickets for the evening show.',
			},
		],
	},
	{
		name: 'Offices',
		icon: 'offices',
		floors: [
			{
				name: 'Dentist',
				description: 'Dental office. I have an appointment with the dentist, I have a toothache, I came for a teeth cleaning.',
			},
			{
				name: 'Accounting firm',
				description: 'Accountants. I came to see my accountant, I have to pay taxes, I have the invoices of my business.',
			},
			{
				name: 'Gym',
				description: 'Machines, weights and classes. I came to train, to work out, I have a yoga class.',
			},
			{
				name: 'Language school',
				description: 'Spanish, Portuguese and French classes. I have a Spanish class, I want to learn another language.',
			},
			{
				name: 'Vet',
				description: 'Checkups and vaccines for dogs and cats. My cat is sick, my dog needs a vaccine.',
			},
			{
				name: 'Design agency',
				description: 'Logo and website design. I have a meeting with the designers, I came for the logo of my brand.',
			},
		],
	},
];
