
// STAYEASE - SHARED HOTEL DATA

const hotels = [
    {
        id: "mountain-view",
        name: "Mountain View Retreat",
        location: "Madikeri, Coorg",
        address: "Madikeri, Karnataka",
        category: "luxury",
        price: 8500,
        rating: 4.8,
        reviews: 120,
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900",
        gallery: [],
        description: "Enjoy a peaceful luxury stay surrounded by the beautiful hills of Coorg."
    },
    {
        id: "forest-pearl",
        name: "Forest Pearl Resort",
        location: "Madikeri, Coorg",
        address: "Madikeri, Karnataka",
        category: "premium",
        price: 10000,
        rating: 4.9,
        reviews: 95,
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900",
        gallery: [],
        description: "Experience premium comfort and relaxing surroundings in the heart of Coorg."
    },
    {
        id: "green-valley",
        name: "Green Valley Estate",
        location: "Madikeri, Coorg",
        address: "Madikeri, Karnataka",
        category: "nature",
        price: 7000,
        rating: 4.6,
        reviews: 85,
        image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=900",
        gallery: [],
        description: "Relax in a nature-inspired property surrounded by greenery."
    },
    {
        id: "coorg-comfort",
        name: "Coorg Comfort Stay",
        location: "Madikeri, Coorg",
        address: "Madikeri, Karnataka",
        category: "budget",
        price: 3500,
        rating: 4.3,
        reviews: 65,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900",
        gallery: [],
        description: "Enjoy a comfortable and affordable stay while exploring Madikeri."
    },
    {
        id: "royal-hills",
        name: "Royal Hills Resort",
        location: "Madikeri, Coorg",
        address: "Madikeri, Karnataka",
        category: "luxury",
        price: 12000,
        rating: 4.9,
        reviews: 140,
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=900",
        gallery: [],
        description: "Discover an elegant resort experience with beautiful mountain surroundings."
    }
];

function getHotelById(id) {
    return hotels.find(function (hotel) {
        return hotel.id === id;
    });
}
