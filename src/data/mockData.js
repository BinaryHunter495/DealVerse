
export const currentUser = {
  id: "u1",
  name: "Ahmad Nadeem",
  email: "ahmad@example.com",
  phone: "0300-1234567",
};

export const users = [
  currentUser,
  { id: "u2", name: "Ali Raza", email: "ali@example.com", phone: "0301-2223334" },
  { id: "u3", name: "Sara Khan", email: "sara@example.com", phone: "0302-5556667" },
  { id: "u4", name: "Hamza Malik", email: "hamza@example.com", phone: "0303-8889990" },
];

export const listings = [
  { id: "l1", type: "sell", title: "Data Structures Book", description: "Good condition, no markings.", category: "Books", price: 1200, ownerId: "u2", ownerName: "Ali Raza" },
  { id: "l2", type: "sell", title: "Study Table", description: "Wooden table with one drawer.", category: "Furniture", price: 6500, ownerId: "u3", ownerName: "Sara Khan" },

  { id: "l3", type: "auction", title: "Canon DSLR Camera", description: "18-55mm lens, one battery.", category: "Electronics", startingPrice: 35000, endsAt: "2026-12-30T18:00:00", ownerId: "u2", ownerName: "Ali Raza" },
  { id: "l4", type: "auction", title: "Mountain Bike", description: "21 gears, recently serviced.", category: "Sports", startingPrice: 15000, endsAt: "2026-12-01T18:00:00", ownerId: "u4", ownerName: "Hamza Malik" },

  { id: "l5", type: "exchange", title: "Guitar (Acoustic)", description: "Good sound, comes with a bag.", category: "Music", wantedItem: "Keyboard or Ukulele", ownerId: "u3", ownerName: "Sara Khan" },
  { id: "l6", type: "exchange", title: "Gaming Mouse", description: "RGB, works perfectly.", category: "Electronics", wantedItem: "Mechanical Keyboard", ownerId: "u4", ownerName: "Hamza Malik" },

  { id: "l7", type: "rent", title: "Party Speaker", description: "Loud speaker with mic.", category: "Events", pricePerDay: 1500, deposit: 3000, ownerId: "u2", ownerName: "Ali Raza" },
  { id: "l8", type: "rent", title: "Power Drill Set", description: "Drill with bits.", category: "Tools", pricePerDay: 500, deposit: 1000, ownerId: "u3", ownerName: "Sara Khan" },

  { id: "l9", type: "sell", title: "Scientific Calculator", description: "Casio fx-991.", category: "Electronics", price: 2500, ownerId: "u1", ownerName: "Ahmad Nadeem" },
  { id: "l10", type: "rent", title: "Camping Tent", description: "4 person tent, easy to set up.", category: "Sports", pricePerDay: 800, deposit: 2000, ownerId: "u1", ownerName: "Ahmad Nadeem" },
  { id: "l11", type: "exchange", title: "Old Smartphone", description: "Works fine, small scratches.", category: "Electronics", wantedItem: "Bluetooth Speaker", ownerId: "u1", ownerName: "Ahmad Nadeem" },
];

export const bids = [
  { id: "b1", listingId: "l3", userId: "u3", userName: "Sara Khan", amount: 36000 },
  { id: "b2", listingId: "l3", userId: "u4", userName: "Hamza Malik", amount: 38500 },
  { id: "b3", listingId: "l4", userId: "u1", userName: "Ahmad Nadeem", amount: 16500 },
];

export const offers = [
  { id: "o1", listingId: "l5", offeredListingId: "l9", fromUserId: "u1", status: "pending" },
  { id: "o2", listingId: "l11", offeredListingId: "l6", fromUserId: "u4", status: "pending" },
];

export const rentals = [
  { id: "r1", listingId: "l7", renterId: "u1", startDate: "2026-12-20", endDate: "2026-12-22", totalPrice: 4500, status: "pending" },
  { id: "r2", listingId: "l10", renterId: "u3", startDate: "2026-12-15", endDate: "2026-12-17", totalPrice: 2400, status: "pending" },
  { id: "r3", listingId: "l8", renterId: "u1", startDate: "2026-12-10", endDate: "2026-12-11", totalPrice: 1000, status: "approved" },
];
