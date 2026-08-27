import {
  mockDestinations,
  mockHotels,
  mockUsers,
  mockTravelLists,
  mockBookings,
} from '../data/mockData';

// Helper to initialize LocalStorage with mock data
const getStorageItem = (key, fallback) => {
  try {
    const item = localStorage.getItem(`wanderlust_${key}`);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    return fallback;
  }
};

const setStorageItem = (key, value) => {
  try {
    localStorage.setItem(`wanderlust_${key}`, JSON.stringify(value));
  } catch (e) {}
};

// Fisher-Yates array shuffle for dynamic rotating hotel listings on reload
const shuffleArray = (array) => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

// Initialize persistent stores (fresh sync with 100 hotel pool for dynamic 24 rotation on reload)
if (!localStorage.getItem('wanderlust_hotels_v9')) {
  setStorageItem('hotels', mockHotels);
  localStorage.setItem('wanderlust_hotels_v9', 'true');
}
if (!localStorage.getItem('wanderlust_destinations_v9')) {
  setStorageItem('destinations', mockDestinations);
  localStorage.setItem('wanderlust_destinations_v9', 'true');
}
if (!localStorage.getItem('wanderlust_users_v8')) {
  setStorageItem('users', mockUsers);
  localStorage.setItem('wanderlust_users_v8', 'true');
  try {
    const storedUser = JSON.parse(localStorage.getItem('wanderlust_user') || 'null');
    if (storedUser && storedUser.avatar) {
      storedUser.avatar = '';
      localStorage.setItem('wanderlust_user', JSON.stringify(storedUser));
    }
  } catch (e) {}
}
if (!localStorage.getItem('wanderlust_travel_lists')) {
  setStorageItem('travel_lists', mockTravelLists);
}
if (!localStorage.getItem('wanderlust_bookings')) {
  setStorageItem('bookings', mockBookings);
}
if (!localStorage.getItem('wanderlust_wishlist')) {
  setStorageItem('wishlist', [mockHotels[0], mockHotels[1]]);
}

export const mockApiHandler = async (config) => {
  const url = config.url.replace(/^\/api/, '');
  const method = (config.method || 'get').toLowerCase();
  const body = config.data ? (typeof config.data === 'string' ? JSON.parse(config.data) : config.data) : {};

  // Short artificial delay for smooth UX
  await new Promise((r) => setTimeout(r, 60));

  const hotels = getStorageItem('hotels', mockHotels);
  const destinations = getStorageItem('destinations', mockDestinations);
  const travelLists = getStorageItem('travel_lists', mockTravelLists);
  const bookings = getStorageItem('bookings', mockBookings);
  const wishlist = getStorageItem('wishlist', []);

  // 1. AUTH
  if (url.startsWith('/auth/login') && method === 'post') {
    const { email, password } = body;
    const users = getStorageItem('users', mockUsers);
    const user = users.find((u) => u.email?.toLowerCase() === email?.toLowerCase());

    if (!user) {
      const err = new Error('No account found with this email address.');
      err.response = { data: { success: false, message: 'No account found with this email address.' } };
      throw err;
    }

    if (user.password && user.password !== password) {
      const err = new Error('Incorrect password. Please verify your credentials.');
      err.response = { data: { success: false, message: 'Incorrect password. Please verify your credentials.' } };
      throw err;
    }

    const token = 'mock_jwt_token_' + user._id;
    return { data: { success: true, token, data: { token, ...user } } };
  }

  if (url.startsWith('/auth/register') && method === 'post') {
    const users = getStorageItem('users', mockUsers);
    const existing = users.find((u) => u.email?.toLowerCase() === body.email?.toLowerCase());

    if (existing) {
      const err = new Error('An account with this email address already exists.');
      err.response = { data: { success: false, message: 'An account with this email address already exists.' } };
      throw err;
    }

    const newUser = {
      _id: 'user-' + Date.now(),
      name: body.name || 'Traveler',
      email: body.email,
      password: body.password || 'Password@123',
      role: 'user',
      phone: body.phone || '+91 98765 43210',
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    setStorageItem('users', users);

    const token = 'mock_jwt_token_' + newUser._id;
    return { data: { success: true, token, data: { token, ...newUser } } };
  }

  if (url.startsWith('/auth/me')) {
    const currentUser = JSON.parse(localStorage.getItem('wanderlust_user') || 'null') || mockUsers[0];
    return {
      data: {
        success: true,
        data: {
          ...currentUser,
          stats: {
            bookingsCount: bookings.length,
            wishlistCount: wishlist.length,
            reviewsCount: 3,
          },
        },
      },
    };
  }

  // 2. DESTINATIONS
  if (url === '/destinations' || url.startsWith('/destinations?')) {
    return { data: { success: true, total: destinations.length, data: destinations } };
  }

  if (url.match(/^\/destinations\/([a-zA-Z0-9_-]+)$/) && method === 'get') {
    const id = url.split('/')[2];
    const dest = destinations.find((d) => d._id === id || d.name.toLowerCase() === id.toLowerCase()) || destinations[0];
    const destHotels = hotels.filter((h) => h.destination?.toLowerCase() === dest.name?.toLowerCase());
    return { data: { success: true, data: { ...dest, hotels: destHotels } } };
  }

  // 3. HOTELS
  if (url === '/hotels/featured') {
    // 24 rotating featured heritage & luxury hotels, dynamically reshuffled on each reload
    const shuffled = shuffleArray(hotels);
    return { data: { success: true, data: shuffled.slice(0, 24) } };
  }

  if (url === '/hotels' || url.startsWith('/hotels?')) {
    const params = new URLSearchParams(url.includes('?') ? url.split('?')[1] : '');
    const q = params.get('q')?.toLowerCase();
    const destination = params.get('destination')?.toLowerCase();
    const state = params.get('state')?.toLowerCase();
    const region = params.get('region')?.toLowerCase();
    const maxPrice = Number(params.get('maxPrice') || 999999);
    const starRating = params.get('starRating');
    const propertyType = params.get('propertyType');
    const amenities = params.get('amenities');
    const sort = params.get('sort') || 'recommended';

    let filtered = hotels.filter((h) => {
      // Search by City, State, Destination, or Hotel Name
      if (q) {
        const matchesQuery =
          h.name.toLowerCase().includes(q) ||
          h.location?.toLowerCase().includes(q) ||
          h.destination?.toLowerCase().includes(q) ||
          h.city?.toLowerCase().includes(q) ||
          h.state?.toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }

      if (destination) {
        const matchDest =
          h.destination?.toLowerCase() === destination ||
          h.city?.toLowerCase() === destination ||
          h.location?.toLowerCase().includes(destination);
        if (!matchDest) return false;
      }

      if (state) {
        const matchState =
          h.state?.toLowerCase() === state ||
          h.location?.toLowerCase().includes(state);
        if (!matchState) return false;
      }

      if (region && h.region?.toLowerCase() !== region) return false;
      if (h.price > maxPrice) return false;
      if (starRating && !starRating.split(',').map(Number).includes(h.starRating)) return false;
      if (propertyType && !propertyType.split(',').includes(h.propertyType)) return false;
      if (amenities) {
        const required = amenities.split(',');
        if (!required.every((a) => h.amenities?.includes(a))) return false;
      }
      return true;
    });

    // Dynamically shuffle listings when sort is 'recommended' and no specific text query is searched, so it changes on each reload
    if (sort === 'recommended' && !q) {
      filtered = shuffleArray(filtered);
    }

    if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    if (sort === 'rating-desc') filtered.sort((a, b) => b.rating - a.rating);
    if (sort === 'reviews-desc') filtered.sort((a, b) => b.reviewCount - a.reviewCount);

    // Limit initial catalog listing to 24 rotating stays unless filtering by a specific destination
    const displayHotels = destination ? filtered : filtered.slice(0, 24);

    return {
      data: {
        success: true,
        total: displayHotels.length,
        currentPage: 1,
        totalPages: 1,
        data: displayHotels,
      },
    };
  }

  if (url.match(/^\/hotels\/([a-zA-Z0-9_-]+)\/related$/)) {
    return { data: { success: true, data: hotels.slice(1, 5) } };
  }

  if (url.match(/^\/hotels\/([a-zA-Z0-9_-]+)$/) && method === 'get') {
    const id = url.split('/')[2];
    const hotel = hotels.find((h) => h._id === id) || hotels[0];
    return { data: { success: true, data: hotel } };
  }

  // 4. TRAVEL LISTS
  if (url === '/travel-lists' && method === 'get') {
    return { data: { success: true, data: travelLists } };
  }

  if (url === '/travel-lists' && method === 'post') {
    const newList = {
      _id: 'list-' + Date.now(),
      name: body.name,
      description: body.description || '',
      coverPhoto: body.coverPhoto || 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
      isPublic: body.isPublic !== undefined ? body.isPublic : true,
      items: [],
      createdAt: new Date().toISOString(),
    };
    travelLists.unshift(newList);
    setStorageItem('travel_lists', travelLists);
    return { data: { success: true, data: newList } };
  }

  if (url.match(/^\/travel-lists\/([a-zA-Z0-9_-]+)$/) && method === 'get') {
    const id = url.split('/')[2];
    const list = travelLists.find((l) => l._id === id) || travelLists[0];
    return { data: { success: true, data: list } };
  }

  if (url.match(/^\/travel-lists\/([a-zA-Z0-9_-]+)$/) && method === 'put') {
    const id = url.split('/')[2];
    const listIdx = travelLists.findIndex((l) => l._id === id);
    if (listIdx > -1) {
      travelLists[listIdx] = { ...travelLists[listIdx], ...body };
      setStorageItem('travel_lists', travelLists);
      return { data: { success: true, data: travelLists[listIdx] } };
    }
  }

  if (url.match(/^\/travel-lists\/([a-zA-Z0-9_-]+)$/) && method === 'delete') {
    const id = url.split('/')[2];
    const updated = travelLists.filter((l) => l._id !== id);
    setStorageItem('travel_lists', updated);
    return { data: { success: true, message: 'Deleted' } };
  }

  if (url.match(/^\/travel-lists\/([a-zA-Z0-9_-]+)\/items$/) && method === 'post') {
    const id = url.split('/')[2];
    const list = travelLists.find((l) => l._id === id);
    if (list) {
      const newItem = {
        _id: 'item-' + Date.now(),
        ...body,
        dateAdded: new Date().toISOString(),
      };
      list.items = list.items || [];
      list.items.push(newItem);
      setStorageItem('travel_lists', travelLists);
      return { data: { success: true, data: list } };
    }
  }

  if (url.match(/^\/travel-lists\/([a-zA-Z0-9_-]+)\/items\/([a-zA-Z0-9_-]+)$/) && method === 'delete') {
    const [, , listId, , itemId] = url.split('/');
    const list = travelLists.find((l) => l._id === listId);
    if (list) {
      list.items = (list.items || []).filter((i) => i._id !== itemId);
      setStorageItem('travel_lists', travelLists);
      return { data: { success: true, data: list } };
    }
  }

  // 5. WISHLIST
  if (url === '/wishlist' && method === 'get') {
    return { data: { success: true, data: wishlist.map((h) => ({ _id: 'w-' + h._id, hotel: h })) } };
  }

  if (url.match(/^\/wishlist\/([a-zA-Z0-9_-]+)$/) && method === 'post') {
    const hotelId = url.split('/')[2];
    const hotel = hotels.find((h) => h._id === hotelId);
    if (hotel && !wishlist.some((w) => w._id === hotel._id)) {
      wishlist.push(hotel);
      setStorageItem('wishlist', wishlist);
    }
    return { data: { success: true, inWishlist: true } };
  }

  if (url.match(/^\/wishlist\/([a-zA-Z0-9_-]+)$/) && method === 'delete') {
    const hotelId = url.split('/')[2];
    const updated = wishlist.filter((w) => w._id !== hotelId);
    setStorageItem('wishlist', updated);
    return { data: { success: true, inWishlist: false } };
  }

  if (url === '/wishlist' && method === 'delete') {
    setStorageItem('wishlist', []);
    return { data: { success: true, message: 'Wishlist cleared' } };
  }

  // 6. BOOKINGS
  if (url === '/bookings' && method === 'get') {
    return { data: { success: true, data: bookings } };
  }

  if (url === '/bookings' && method === 'post') {
    const hotel = hotels.find((h) => h._id === body.hotelId) || hotels[0];
    const newBooking = {
      _id: 'bk-' + Date.now(),
      bookingId: 'WL-' + Math.floor(10000 + Math.random() * 90000),
      hotel,
      checkIn: body.checkIn,
      checkOut: body.checkOut,
      guests: body.guests || 2,
      rooms: body.rooms || 1,
      selectedRoom: body.selectedRoom || { name: 'Deluxe Suite', price: hotel.price },
      guestInfo: body.guestInfo,
      totalPrice: (body.selectedRoom?.price || hotel.price) * 2 + 500,
      pricing: {
        nightlyPrice: hotel.price,
        basePrice: hotel.price * 2,
        taxes: Math.round(hotel.price * 2 * 0.12),
        serviceFee: 500,
        totalPrice: hotel.price * 2 + Math.round(hotel.price * 2 * 0.12) + 500,
      },
      status: 'confirmed',
      paymentStatus: 'paid',
      paymentMethod: body.paymentMethod || 'UPI / Net Banking',
      createdAt: new Date().toISOString(),
    };
    bookings.unshift(newBooking);
    setStorageItem('bookings', bookings);
    return { data: { success: true, data: newBooking } };
  }

  if (url.match(/^\/bookings\/([a-zA-Z0-9_-]+)$/) && method === 'get') {
    const id = url.split('/')[2];
    const b = bookings.find((bk) => bk._id === id || bk.bookingId === id) || bookings[0];
    return { data: { success: true, data: b } };
  }

  if (url.match(/^\/bookings\/([a-zA-Z0-9_-]+)\/cancel$/) && method === 'put') {
    const id = url.split('/')[2];
    const b = bookings.find((bk) => bk._id === id);
    if (b) {
      b.status = 'cancelled';
      setStorageItem('bookings', bookings);
      return { data: { success: true, data: b } };
    }
  }

  // 7. REVIEWS
  if (url.match(/^\/reviews\/hotel\/([a-zA-Z0-9_-]+)$/)) {
    return {
      data: {
        success: true,
        total: 12,
        percentages: { 5: 75, 4: 20, 3: 5, 2: 0, 1: 0 },
        data: [
          {
            _id: 'rev-1',
            user: { name: 'Aarav Mehta' },
            rating: 5,
            title: 'Scenic mountain retreat and exceptional service',
            comment: 'Waking up to the cedar forest views was absolutely magical. The staff was courteous and food was delicious.',
            createdAt: '2026-06-15',
          },
          {
            _id: 'rev-2',
            user: { name: 'Priya Verma' },
            rating: 4,
            title: 'Very comfortable family vacation',
            comment: 'Clean rooms, comfortable beds, and prompt room service. Perfect spot for a weekend escape.',
            createdAt: '2026-05-20',
          },
        ],
      },
    };
  }

  if (url === '/reviews/my') {
    return {
      data: {
        success: true,
        data: [
          {
            _id: 'rev-my-1',
            hotel: hotels[0],
            rating: 5,
            title: 'Unforgettable Pan-India Stays',
            comment: 'Everything from the hospitality to the scenic surroundings was 10/10.',
            createdAt: '2026-06-10',
          },
        ],
      },
    };
  }

  // 8. ADMIN
  if (url === '/admin/stats') {
    return {
      data: {
        success: true,
        data: {
          kpis: {
            totalHotels: { value: hotels.length, growth: '+12% this month' },
            totalBookings: { value: bookings.length + 24, growth: '+25% this month' },
            totalUsers: { value: 15, growth: '+18% this month' },
            totalRevenue: { value: 485000, growth: '+20% this month' },
          },
          recentBookings: bookings.slice(0, 5),
          recentReviews: [
            { _id: 'r1', user: { name: 'Nandini Sharma' }, hotel: hotels[0], rating: 5, comment: 'Incredible hospitality and luxury rooms!' },
          ],
          revenueChartData: [
            { month: 'Jan', revenue: 45000 },
            { month: 'Feb', revenue: 62000 },
            { month: 'Mar', revenue: 85000 },
            { month: 'Apr', revenue: 110000 },
            { month: 'May', revenue: 145000 },
            { month: 'Jun', revenue: 180000 },
          ],
        },
      },
    };
  }

  if (url === '/admin/travel-lists') {
    return {
      data: {
        success: true,
        data: travelLists.map((l) => ({ ...l, user: { name: 'Nandini Sharma', email: 'demo@wanderlust.com' } })),
      },
    };
  }

  // Default Fallback
  return { data: { success: true, data: [] } };
};
