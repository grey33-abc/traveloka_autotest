export const filterData = {
    popularFilter: [
        'Breakfast Included',
        'Affordable Luxury',
        'Good Location',
        'Family/Kid friendly',
        'Mountain view',
        'Top Favourite',
        '8+ Impressive',
        'Homestay',
        'Villa',
        'Hotel',
        'Pay at Hotel',
    ],

    neighborhoods: [
        'Ward 3',
        'Ward 4',
        'Ward 1',
        'Ward 2',
        'Ward 10',
        'Ward 8',
        'Ward 6',
        'Ward 5',
        'Ward 9',
        'Ward 7',
        
    ],

    promoDiscount: [
        'Promo for You',
        'Top Favourite',
        'Family/Kid friendly',
        'Breakfast Included',
        'Good Location',
        'Extra Benefit',
        'Mountain view',
        'Affordable Luxury',
    ],

    starRating: ['1', '2', '3', '4', '5'],
    guestRating: [
        '7+ Convenient',
        '8+ Impressive',
        '9+ Superb',
    ],

    accommodationType: [
        'Villa',
        'Hotel',
        'Ryokan',
        'Apartments',
        'Homestay',
        'Guesthouse',
        'Hostel',
        'Resort',
    ],

    popularFacilities: [
        'Front Desk',
        'Breakfast Available',
        'Early Check-in',
        'Airport Transfer',
        'Late Check Out',
        'Pools',
        '24 Hour Front Desk',
        'Restaurant',
        'Parking',
        'Laundry',
        'Luggage Storage',
        'Smoking Area',
        'Accessibility',
        'Elevator',
        'Room Service',
        'Multitingual Staff',
        'Spa & Wellness',
        'Pets Allowed',
        'Smoke Free',
        'Meeting Facilities',
        'Lockers',
        'Fitness Center',
        'Conference Room',
        'Children Facility',
        'Watersports',
        'Large Vehicle Parking',
        'Children Pool',
        'Beach Access',
        'Warm Water Pool',
    ],
    moreFlexibility: [
        'Free Cancellation',
        'Pay at Hotel',
    ],
    uniqueFacilities: [
        'Shopping Area',
        'Bars & Pub',
        'Entertainment Area',
        'Golf',
        'Indoor Sports',
        'Tennis',
        'Sports Court',
        'Winery',
        'Romantic Package',
        'Cycling',
        'Culinary Experience',
        'Horse Riding',
        'Wellness Class',
        'Theme Park Access',
        'Water Park Access',
        'Safari',
    ],
    roomFacilities: [
        'Hair Dryer',
        'Non Smoking Room',
        'Family Room',
        'Refrigerator',
        'Bathtub',
        'Air Conditioning',
        'Kitchenette',
        'Connecting Room',
        'Heater',
        'Baby Cribs',
    ],

}

export const filterSection =[
    'Popular Filter',
    'Neighborhoods',
    'Promo & Discount',
    'Star Rating',
    'Guest Rating',
    'Accommodation Type',
    'Popular Facilities',
    'More Flexibility',
    'Unique Facilities',
    'Room Facilities'
]

export const priceRangeData = [
    { min: 0, max: 500000},
    { min: 500000, max: 1000000},
    { min: 1000000, max: 1500000},
]

export const sortOptions = [
    'Highest Price',
    'Lowest Price',
    'Review Score',
    'Highest popularity',
]

export const priceDisplayOptions = [
    'Per room per night (incl. taxes & fees)',
    'Per room per night (excl. taxes & fees)',
    'Total price (incl. taxes & fees)',
    'Total price (excl. taxes & fees)',
]

export const searchData = [
    {
        destination: 'Da Lat',
        checkIn: { day: 18, month: 6, year: 2026 },
        checkOut: { day: 21, month: 6, year: 2026 },
        adults: 2,
        children: 0,
        rooms: 1,
    },
    {
        destination: 'Ha Noi',
        checkIn: { day: 20, month: 8, year: 2026 },
        checkOut: { day: 25, month: 8, year: 2026 },
        adults: 3,
        children: 2,
        rooms: 2,
        childrenAges: [5, 8],
    },
    {
        destination: 'Ho Chi Minh',
        checkIn: { day: 1, month: 7, year: 2026 },
        checkOut: { day: 3, month: 7, year: 2026 },
        adults: 2,
        children: 6,
        rooms: 1,
        childrenAges: [1, 3, 5, 7, 9, 11],
    },
];

export const priceRange = [
    { min: 0, max: 500000 },
    { min: 500000, max: 2000000 },
    { min: 2000000, max: 5000000 },
    { min: 5000000, max: 24000000 },
];