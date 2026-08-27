const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config();

const User = require('../models/User');
const Destination = require('../models/Destination');
const Hotel = require('../models/Hotel');
const Booking = require('../models/Booking');
const Review = require('../models/Review');
const Wishlist = require('../models/Wishlist');
const TravelList = require('../models/TravelList');
const connectDB = require('../config/db');

const destinationsData = [
  // HIMACHAL PRADESH
  {
    name: 'Manali',
    state: 'Himachal Pradesh',
    country: 'India',
    description: 'A high-altitude Himalayan resort town known for snow-capped peaks, pine forests, Beas river rapids, and peaceful mountain cafes.',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=1920&q=80',
    startingPrice: 2999,
    rating: 4.8,
    popular: true,
    highlights: [
      { title: 'Snow & Peaks', description: 'Solang Valley & Rohtang Pass adventure hub.', icon: 'Mountain' },
      { title: 'Old Manali Cafes', description: 'Charming wooden cafes, live acoustic music, and bakery goods.', icon: 'Coffee' },
      { title: 'Beas Riverfront', description: 'Pine-flanked river walks and white-water rafting.', icon: 'Compass' },
    ],
    thingsToExplore: [
      { title: 'Solang Valley Adventure', category: 'Adventure', image: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=600&q=80' },
      { title: 'Hadimba Wooden Temple', category: 'Culture', image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=600&q=80' },
      { title: 'Jogini Waterfall Trek', category: 'Nature', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80' },
    ],
    placesToVisit: [
      { name: 'Solang Valley', description: 'Famous for paragliding, skiing and cable car rides.' },
      { name: 'Hadimba Temple', description: 'Historic 16th-century wooden temple set inside cedar deodar forests.' },
      { name: 'Old Manali', description: 'Laid-back vibes with cozy cafes, riverside trails and apple orchards.' },
      { name: 'Rohtang Pass', description: 'Gateway to Lahaul & Spiti with panoramic snowy vistas.' },
    ],
    thingsToDo: [
      { title: 'Trek to Jogini Waterfall', duration: '3 Hours', difficulty: 'Moderate' },
      { title: 'Paragliding in Solang Valley', duration: '1 Hour', difficulty: 'Easy' },
      { title: 'Cafe hopping in Old Manali', duration: 'Evening', difficulty: 'Easy' },
      { title: 'Riverside camping along Beas', duration: 'Overnight', difficulty: 'Moderate' },
    ],
    climate: {
      temperature: '10°C - 22°C (Summer) | -2°C - 8°C (Winter)',
      bestTime: 'March - June (Pleasant) | Oct - Feb (Snow)',
      currency: 'INR (Indian Rupee)',
      language: 'Hindi, Pahari, English',
    },
  },
  {
    name: 'Shimla',
    state: 'Himachal Pradesh',
    country: 'India',
    description: 'The historic summer capital of British India, perched along cedar ridges with colonial architecture, lively Mall Road, and panoramic valley lookouts.',
    image: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1920&q=80',
    startingPrice: 3499,
    rating: 4.7,
    popular: true,
    highlights: [
      { title: 'The Ridge & Mall Road', description: 'Pedestrian promenade with Neo-Gothic Christ Church.', icon: 'Landmark' },
      { title: 'Toy Train Experience', description: 'UNESCO World Heritage Kalka-Shimla mountain railway.', icon: 'Train' },
      { title: 'Jakhu Hilltop', description: 'Panoramic vistas overlooking snow-capped mountain crests.', icon: 'Eye' },
    ],
    thingsToExplore: [
      { title: 'The Ridge Evening Walk', category: 'Sightseeing', image: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=600&q=80' },
      { title: 'Kalka-Shimla Toy Train', category: 'Heritage', image: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=600&q=80' },
      { title: 'Kufri Snow Point', category: 'Adventure', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80' },
    ],
    placesToVisit: [
      { name: 'The Ridge', description: 'Spacious open hub in the center of Shimla with views of the Himalayas.' },
      { name: 'Viceregal Lodge', description: 'Spectacular Jacobethan estate surrounded by manicured English lawns.' },
      { name: 'Kufri', description: 'Scenic hill resort renowned for skiing and Himalayan wild views.' },
    ],
    thingsToDo: [
      { title: 'Ride the Kalka-Shimla Toy Train', duration: '5 Hours', difficulty: 'Easy' },
      { title: 'Walk through Glen Forest Trail', duration: '2 Hours', difficulty: 'Moderate' },
      { title: 'Sunset photography at Scandal Point', duration: '1 Hour', difficulty: 'Easy' },
    ],
    climate: {
      temperature: '15°C - 24°C (Summer) | 0°C - 9°C (Winter)',
      bestTime: 'March to June & November to February',
      currency: 'INR (Indian Rupee)',
      language: 'Hindi, Punjabi, Pahari, English',
    },
  },
  {
    name: 'Dharamshala',
    state: 'Himachal Pradesh',
    country: 'India',
    description: 'Set against the dramatic Dhauladhar mountain range, famous for Tibetan spirituality, tea gardens, and the residence of the Dalai Lama in McLeod Ganj.',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80',
    startingPrice: 2799,
    rating: 4.8,
    popular: true,
    highlights: [
      { title: 'Tibetan Heritage', description: 'Tsuglagkhang Complex & Dalai Lama Temple.', icon: 'Home' },
      { title: 'Triund Trek', description: 'Rewarding alpine trek directly below the snowline.', icon: 'Mountain' },
      { title: 'Kangra Valley Teas', description: 'Organic mountain tea estates with green terraces.', icon: 'Coffee' },
    ],
    thingsToExplore: [
      { title: 'Tsuglagkhang Monastery', category: 'Spiritual', image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80' },
      { title: 'Triund Ridge Day Hike', category: 'Adventure', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80' },
      { title: 'Bhagsunag Waterfall', category: 'Nature', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80' },
    ],
    placesToVisit: [
      { name: 'McLeod Ganj Town', description: 'Little Lhasa with vibrant Tibetan markets and momo stalls.' },
      { name: 'Dalai Lama Main Temple', description: 'Spiritual epicenter with spinning prayer wheels.' },
      { name: 'HPCA Cricket Stadium', description: 'One of the highest international cricket grounds in the world.' },
    ],
    thingsToDo: [
      { title: 'Trek to Triund Ridge', duration: 'Full Day', difficulty: 'Moderate' },
      { title: 'Meditate at Norbulingka Institute', duration: '2 Hours', difficulty: 'Easy' },
      { title: 'Kangra Tea Factory Tour', duration: '2 Hours', difficulty: 'Easy' },
    ],
    climate: {
      temperature: '18°C - 28°C (Summer) | 3°C - 14°C (Winter)',
      bestTime: 'September to June',
      currency: 'INR (Indian Rupee)',
      language: 'Hindi, Tibetan, English',
    },
  },
  {
    name: 'Dalhousie',
    state: 'Himachal Pradesh',
    country: 'India',
    description: 'A tranquil hill station spread across five forested hills, featuring Scottish architecture, quiet pine-shadowed avenues, and Khajjiar meadows.',
    image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80',
    startingPrice: 3299,
    rating: 4.7,
    popular: true,
    highlights: [
      { title: 'Mini Switzerland', description: 'Khajjiar saucer-shaped glade fringed by cedar trees.', icon: 'Trees' },
      { title: 'Dainkund Peak', description: 'The singing hill with 360-degree views of Himalayan peaks.', icon: 'Compass' },
      { title: 'Colonial Mansions', description: 'Quaint stone churches and Raj-era heritage bungalows.', icon: 'Home' },
    ],
    thingsToExplore: [
      { title: 'Khajjiar Lake & Pine Meadow', category: 'Nature', image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=600&q=80' },
      { title: 'Dainkund Peak Hike', category: 'Trekking', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80' },
    ],
    placesToVisit: [
      { name: 'Khajjiar', description: 'Often called the Mini Switzerland of India for its green meadows.' },
      { name: 'Panchpula', description: 'Scenic waterfall surrounded by deodar groves.' },
    ],
    thingsToDo: [
      { title: 'Nature walk on Bakrota Hills', duration: '2 Hours', difficulty: 'Easy' },
      { title: 'Horse riding in Khajjiar', duration: '1 Hour', difficulty: 'Easy' },
    ],
    climate: {
      temperature: '14°C - 24°C (Summer) | 1°C - 10°C (Winter)',
      bestTime: 'March to June & October to February',
      currency: 'INR (Indian Rupee)',
      language: 'Hindi, Punjabi, Pahari, English',
    },
  },
  {
    name: 'Kasol',
    state: 'Himachal Pradesh',
    country: 'India',
    description: 'Tucked away in the scenic Parvati Valley, beloved for riverside campsites, pine-scented trails, Israeli cafes, and trek bases to Kheerganga.',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80',
    startingPrice: 2199,
    rating: 4.8,
    popular: true,
    highlights: [
      { title: 'Parvati River', description: 'Crystal-clear glacier waters and wooden bridges.', icon: 'Anchor' },
      { title: 'Kheerganga Trek', description: 'Natural hot sulphur springs at the mountain peak.', icon: 'Mountain' },
      { title: 'Israeli Cuisine', description: 'Fresh shakshuka, schnitzel, and apple crumbles.', icon: 'Coffee' },
    ],
    thingsToExplore: [
      { title: 'Parvati Riverside Walk', category: 'Relaxation', image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80' },
      { title: 'Manikaran Hot Springs', category: 'Heritage', image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80' },
    ],
    placesToVisit: [
      { name: 'Chalal Village', description: 'Quiet hamlet accessible via a suspension bridge.' },
      { name: 'Manikaran Sahib', description: 'Sacred Gurdwara and natural thermal hot spring.' },
    ],
    thingsToDo: [
      { title: 'Kheerganga Hot Springs Trek', duration: '2 Days', difficulty: 'Moderate' },
      { title: 'Camp beside Parvati River', duration: 'Overnight', difficulty: 'Easy' },
    ],
    climate: {
      temperature: '12°C - 23°C (Summer) | 0°C - 10°C (Winter)',
      bestTime: 'April to June & October to November',
      currency: 'INR (Indian Rupee)',
      language: 'Hindi, Pahari, English',
    },
  },
  {
    name: 'Kasauli',
    state: 'Himachal Pradesh',
    country: 'India',
    description: 'A quiet, colonial hill town nestled amid dense pine and oak forests, offering serene sunset lookouts, nature walks, and historic stone churches.',
    image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1920&q=80',
    startingPrice: 3199,
    rating: 4.6,
    popular: true,
    highlights: [
      { title: 'Gilbert Trail', description: 'Scenic birdwatching trail atop misty cliff ridges.', icon: 'Trees' },
      { title: 'Sunset Point', description: 'Panoramic vistas across the plains of Punjab.', icon: 'Sun' },
    ],
    thingsToExplore: [
      { title: 'Gilbert Trail Morning Walk', category: 'Nature', image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=600&q=80' },
    ],
    placesToVisit: [
      { name: 'Christ Church Kasauli', description: 'Historic 1853 Anglican church with stained glass windows.' },
      { name: 'Monkey Point', description: 'Highest point in Kasauli with valley views.' },
    ],
    thingsToDo: [
      { title: 'Stroll along Gilbert Trail', duration: '1.5 Hours', difficulty: 'Easy' },
    ],
    climate: {
      temperature: '14°C - 25°C',
      bestTime: 'All year round (March to June peak)',
      currency: 'INR (Indian Rupee)',
      language: 'Hindi, Punjabi, English',
    },
  },
  {
    name: 'Bir',
    state: 'Himachal Pradesh',
    country: 'India',
    description: 'The paragliding capital of India, surrounded by tea plantations, peaceful Buddhist monasteries, and world-renowned takeoff sites.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80',
    startingPrice: 2499,
    rating: 4.9,
    popular: true,
    highlights: [
      { title: 'Paragliding World Cup Site', description: 'Tandem flights soaring over Kangra Valley.', icon: 'Compass' },
      { title: 'Chokling Monastery', description: 'Peaceful prayer halls and stupas.', icon: 'Home' },
    ],
    thingsToExplore: [
      { title: 'Bir Billing Paragliding Flight', category: 'Adventure', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80' },
    ],
    placesToVisit: [
      { name: 'Billing Takeoff Site', description: 'Panoramic high-altitude meadow for launch.' },
      { name: 'Bir Tibetan Colony', description: 'Handicrafts, cafes and monasteries.' },
    ],
    thingsToDo: [
      { title: 'Tandem Paragliding at Billing', duration: '30 Mins', difficulty: 'Easy' },
    ],
    climate: {
      temperature: '15°C - 26°C',
      bestTime: 'October to June',
      currency: 'INR',
      language: 'Hindi, Tibetan, English',
    },
  },
  {
    name: 'Spiti Valley',
    state: 'Himachal Pradesh',
    country: 'India',
    description: 'A cold mountain desert valley featuring thousand-year-old cliffside monasteries, lunar landscapes, high mountain passes, and stargazing.',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1920&q=80',
    startingPrice: 3899,
    rating: 4.9,
    popular: true,
    highlights: [
      { title: 'Key Monastery', description: 'Spectacular fortress-like Buddhist monastery.', icon: 'Landmark' },
      { title: 'Chandratal Lake', description: 'The Moon Lake reflecting blue Himalayan skies.', icon: 'Eye' },
    ],
    thingsToExplore: [
      { title: 'Key Gompa Exploration', category: 'Heritage', image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=600&q=80' },
    ],
    placesToVisit: [
      { name: 'Key Monastery', description: 'Iconic monastery dating to 11th century.' },
      { name: 'Kaza Town', description: 'Central hub for high-altitude Spiti expeditions.' },
    ],
    thingsToDo: [
      { title: 'Camp near Chandratal Lake', duration: 'Overnight', difficulty: 'Moderate' },
    ],
    climate: {
      temperature: '5°C - 18°C (Summer) | -20°C (Winter)',
      bestTime: 'June to October',
      currency: 'INR',
      language: 'Hindi, Bhoti, English',
    },
  },

  // PUNJAB
  {
    name: 'Amritsar',
    state: 'Punjab',
    country: 'India',
    description: 'The spiritual and cultural heart of Punjab, home to the sacred Golden Temple, vibrant heritage streets, and world-renowned Punjabi culinary delicacies.',
    image: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1588096344356-9b433ce105d1?auto=format&fit=crop&w=1920&q=80',
    startingPrice: 2699,
    rating: 4.9,
    popular: true,
    highlights: [
      { title: 'Sri Harmandir Sahib', description: 'The Golden Temple, a glowing beacon of peace and community langar.', icon: 'Sun' },
      { title: 'Wagah Border Ceremony', description: 'Electrifying daily flag-lowering military parade.', icon: 'Shield' },
      { title: 'Legendary Food Trail', description: 'Crisp Amritsari Kulcha, creamy lassi, and rich daal makhani.', icon: 'Utensils' },
    ],
    thingsToExplore: [
      { title: 'Golden Temple Night Darshan', category: 'Spiritual', image: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=600&q=80' },
      { title: 'Wagah Border Beating Retreat', category: 'Patriotism', image: 'https://images.unsplash.com/photo-1588096344356-9b433ce105d1?auto=format&fit=crop&w=600&q=80' },
      { title: 'Heritage Street Food Walk', category: 'Food & Culture', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80' },
    ],
    placesToVisit: [
      { name: 'Golden Temple (Harmandir Sahib)', description: 'Central Sikh shrine covered in pure gold leaf.' },
      { name: 'Jallianwala Bagh', description: 'Historic memorial park and eternal flame.' },
      { name: 'Wagah Border', description: 'International border post hosting the Beating Retreat ceremony.' },
      { name: 'Partition Museum', description: 'Deeply moving archives housed inside the Town Hall.' },
    ],
    thingsToDo: [
      { title: 'Volunteer in the Langar Kitchen', duration: '2 Hours', difficulty: 'Easy' },
      { title: 'Taste authentic Amritsari Kulcha at Kulcha Land', duration: '1 Hour', difficulty: 'Easy' },
      { title: 'Attend Wagah Border Ceremony', duration: '3 Hours', difficulty: 'Easy' },
    ],
    climate: {
      temperature: '18°C - 34°C (Oct - Apr) | 35°C - 42°C (May - Jul)',
      bestTime: 'October to March',
      currency: 'INR (Indian Rupee)',
      language: 'Punjabi, Hindi, English',
    },
  },
  {
    name: 'Chandigarh',
    state: 'Punjab',
    country: 'India',
    description: 'India’s first planned modern city designed by Le Corbusier, famous for Sukhna Lake, the eccentric Rock Garden, and tree-lined boulevards.',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1920&q=80',
    startingPrice: 3299,
    rating: 4.6,
    popular: true,
    highlights: [
      { title: 'Sukhna Lake', description: 'Picturesque 3-sq-km lake backed by Shivalik mountain foothills.', icon: 'Anchor' },
      { title: 'Nek Chand Rock Garden', description: 'Sculptures constructed entirely from industrial & household waste.', icon: 'Palette' },
      { title: 'Zakir Hussain Rose Garden', description: 'Asia’s largest rose garden spanning 30 landscaped acres.', icon: 'Flower' },
    ],
    thingsToExplore: [
      { title: 'Sunset Boating on Sukhna Lake', category: 'Lakeside', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80' },
      { title: 'Rock Garden Sculpture Maze', category: 'Art & Design', image: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=600&q=80' },
    ],
    placesToVisit: [
      { name: 'Sukhna Lake Promenade', description: 'Favorite morning jog and sunset spot.' },
      { name: 'Rock Garden', description: 'Masterpiece of recycled ceramic and stone art.' },
      { name: 'Sector 17 Plaza', description: 'Iconic open-air shopping and cultural center.' },
    ],
    thingsToDo: [
      { title: 'Shivalik View Boating at Sukhna', duration: '1 Hour', difficulty: 'Easy' },
      { title: 'Architectural tour of Le Corbusier Capitol Complex', duration: '2 Hours', difficulty: 'Easy' },
    ],
    climate: {
      temperature: '14°C - 30°C',
      bestTime: 'September to March',
      currency: 'INR (Indian Rupee)',
      language: 'Punjabi, Hindi, English',
    },
  },
  {
    name: 'Patiala',
    state: 'Punjab',
    country: 'India',
    description: 'The royal city of Punjab renowned for Qila Mubarak palace, grand royal havelis, Patiala Shahi turbans, handicrafts, and phulkari embroidery.',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1920&q=80',
    startingPrice: 2399,
    rating: 4.5,
    popular: false,
    highlights: [
      { title: 'Qila Mubarak', description: 'Ancient fortress complex with Sikh-Mughal architecture.', icon: 'Landmark' },
      { title: 'Sheesh Mahal', description: 'Palace of mirrors surrounded by ornamental water bodies.', icon: 'Home' },
    ],
    thingsToExplore: [
      { title: 'Qila Mubarak Royal Tour', category: 'Heritage', image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80' },
    ],
    placesToVisit: [
      { name: 'Sheesh Mahal', description: 'Built by Maharaja Narinder Singh with fresco art.' },
      { name: 'Baradari Gardens', description: 'Royal botanical garden with colonial pavilions.' },
    ],
    thingsToDo: [
      { title: 'Shop for Phulkari dupattas at Adalat Bazaar', duration: '2 Hours', difficulty: 'Easy' },
    ],
    climate: {
      temperature: '16°C - 32°C',
      bestTime: 'October to March',
      currency: 'INR',
      language: 'Punjabi, Hindi, English',
    },
  },
  {
    name: 'Ludhiana',
    state: 'Punjab',
    country: 'India',
    description: 'Punjab’s dynamic commercial hub, known for textile heritage, Maharaja Ranjit Singh War Museum, and hearty authentic Punjabi culinary dining.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80',
    startingPrice: 2299,
    rating: 4.4,
    popular: false,
    highlights: [
      { title: 'Punjab Agricultural Heritage', description: 'Rural life museums and farm experiences.', icon: 'Trees' },
    ],
    thingsToExplore: [
      { title: 'PAU Rural Museum Walk', category: 'Culture', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80' },
    ],
    placesToVisit: [
      { name: 'Ranjit Singh War Museum', description: 'Tributes to Punjab’s brave armed forces.' },
      { name: 'Hardy’s World', description: 'Water theme park.' },
    ],
    thingsToDo: [
      { title: 'Authentic Sarson da Saag food trial', duration: '1 Hour', difficulty: 'Easy' },
    ],
    climate: {
      temperature: '15°C - 32°C',
      bestTime: 'October to March',
      currency: 'INR',
      language: 'Punjabi, Hindi, English',
    },
  },

  // MORE INDIA
  {
    name: 'Kashmir',
    state: 'Jammu & Kashmir',
    country: 'India',
    description: 'Paradise on Earth, featuring snow-capped Himalayan peaks, pristine Dal Lake houseboats, saffron valleys, and Gulmarg ski slopes.',
    image: 'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1920&q=80',
    startingPrice: 3999,
    rating: 4.9,
    popular: true,
    highlights: [
      { title: 'Dal Lake Shikaras', description: 'Carved cedar wood houseboats with royal hospitality.', icon: 'Anchor' },
      { title: 'Gulmarg Gondola', description: 'One of the highest cable cars in the world.', icon: 'Mountain' },
    ],
    thingsToExplore: [
      { title: 'Shikara Ride on Dal Lake', category: 'Scenic', image: 'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=600&q=80' },
    ],
    placesToVisit: [
      { name: 'Gulmarg Meadow', description: 'Prime snow skiing and alpine meadows.' },
      { name: 'Pahalgam Valley', description: 'Lidder river and pine valley trails.' },
    ],
    thingsToDo: [
      { title: 'Gondola ride to Phase 2', duration: '3 Hours', difficulty: 'Easy' },
    ],
    climate: {
      temperature: '10°C - 24°C (Summer) | -4°C - 6°C (Winter)',
      bestTime: 'March to October',
      currency: 'INR',
      language: 'Kashmiri, Hindi, Urdu, English',
    },
  },
  {
    name: 'Rishikesh',
    state: 'Uttarakhand',
    country: 'India',
    description: 'The Yoga Capital of the World along the emerald waters of the holy Ganga, known for river rafting, evening Ganga Aarti, and Himalayan ashrams.',
    image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1920&q=80',
    startingPrice: 2199,
    rating: 4.8,
    popular: true,
    highlights: [
      { title: 'Ganga White Water Rafting', description: 'Thrilling rapids on the sacred river.', icon: 'Compass' },
      { title: 'Triveni Ghat Aarti', description: 'Mesmerizing evening prayer with floating lamps.', icon: 'Sun' },
    ],
    thingsToExplore: [
      { title: 'Ganga White Water Rafting', category: 'Adventure', image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=600&q=80' },
    ],
    placesToVisit: [
      { name: 'Ram Jhula & Laxman Jhula', description: 'Suspension bridges connecting temples.' },
      { name: 'Beatles Ashram', description: 'Historic ashram where The Beatles composed the White Album.' },
    ],
    thingsToDo: [
      { title: '16km River Rafting from Shivpuri', duration: '3 Hours', difficulty: 'Moderate' },
    ],
    climate: {
      temperature: '18°C - 32°C',
      bestTime: 'September to May',
      currency: 'INR',
      language: 'Hindi, Garhwali, English',
    },
  },
  {
    name: 'Jaipur',
    state: 'Rajasthan',
    country: 'India',
    description: 'The legendary Pink City of Rajasthan, adorned with magnificent hilltop forts, royal palaces, ornate courtyards, and colorful bazaars.',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1920&q=80',
    startingPrice: 2899,
    rating: 4.8,
    popular: true,
    highlights: [
      { title: 'Amer Fort', description: 'Majestic fortress overlooking Maota Lake.', icon: 'Shield' },
      { title: 'Hawa Mahal', description: 'Palace of Winds with 953 honeycombed jharokhas.', icon: 'Landmark' },
    ],
    thingsToExplore: [
      { title: 'Amer Fort Heritage Tour', category: 'Heritage', image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=600&q=80' },
    ],
    placesToVisit: [
      { name: 'Amer Palace', description: 'Sheesh Mahal mirror palace inside the fort.' },
      { name: 'City Palace', description: 'Royal residence with museum.' },
    ],
    thingsToDo: [
      { title: 'Sunrise view of Jal Mahal', duration: '1 Hour', difficulty: 'Easy' },
    ],
    climate: {
      temperature: '15°C - 30°C (Winter)',
      bestTime: 'October to March',
      currency: 'INR',
      language: 'Hindi, Rajasthani, English',
    },
  },
];

const hotelsData = [
  // 1. Snow Valley Resort - Manali
  {
    name: 'Snow Valley Resort',
    destination: 'Manali',
    state: 'Himachal Pradesh',
    location: 'Manali, Himachal Pradesh',
    address: 'Log Hut Area, Manali, Himachal Pradesh 175131',
    description: 'Surrounded by pine forests and apple orchards, Snow Valley Resort offers wooden interior rooms with panoramic Himalayan views, multi-cuisine dining, a scenic garden terrace, and peaceful access to Old Manali trails.',
    price: 4999,
    originalPrice: 6200,
    rating: 4.8,
    reviewCount: 126,
    starRating: 4,
    propertyType: 'Resort',
    amenities: ['Free Wi-Fi', 'Parking', 'Breakfast Included', 'Mountain View', 'Restaurant', 'Room Service', 'Air Conditioning', 'Heating'],
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 32.2475, lng: 77.1852 },
    featured: true,
    topRated: true,
    badges: ['Top Choice', 'Mountain View', 'Family Friendly'],
  },

  // 2. Cedar View Hotel - Shimla
  {
    name: 'Cedar View Hotel',
    destination: 'Shimla',
    state: 'Himachal Pradesh',
    location: 'Shimla, Himachal Pradesh',
    address: 'Near The Mall, Circular Road, Shimla, Himachal Pradesh 171001',
    description: 'Perched along a peaceful ridge just a short stroll from Shimla Mall Road. Features cedarwood furnished rooms, private balconies gazing across Shivalik valleys, cozy fireplaces, and traditional Himachali food.',
    price: 3899,
    originalPrice: 4800,
    rating: 4.7,
    reviewCount: 98,
    starRating: 4,
    propertyType: 'Hotel',
    amenities: ['Free Wi-Fi', 'Parking', 'Breakfast Included', 'Mountain View', 'Restaurant', 'Room Service'],
    images: [
      'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 31.1048, lng: 77.1734 },
    featured: true,
    topRated: true,
    badges: ['Near Mall Road', 'Valley View'],
  },

  // 3. Himalayan Heights - Dharamshala
  {
    name: 'Himalayan Heights',
    destination: 'Dharamshala',
    state: 'Himachal Pradesh',
    location: 'Dharamshala, Himachal Pradesh',
    address: 'Bhagsunag Road, McLeod Ganj, Dharamshala, Himachal Pradesh 176219',
    description: 'Set directly below the snowline of the Dhauladhar range. Offers sunlit terrace balconies, yoga pavilions, Tibetan herbal tea service, and easy walking access to the Dalai Lama Main Temple.',
    price: 3499,
    originalPrice: 4200,
    rating: 4.8,
    reviewCount: 114,
    starRating: 4,
    propertyType: 'Resort',
    amenities: ['Free Wi-Fi', 'Breakfast Included', 'Mountain View', 'Spa', 'Restaurant', 'Yoga Deck'],
    images: [
      'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 32.2396, lng: 76.3242 },
    featured: true,
    topRated: true,
    badges: ['Dhauladhar View', 'Peaceful Stay'],
  },

  // 4. Heritage Stay Amritsar - Amritsar
  {
    name: 'Heritage Stay Amritsar',
    destination: 'Amritsar',
    state: 'Punjab',
    location: 'Amritsar, Punjab',
    address: 'Near Golden Temple, Heritage Street, Amritsar, Punjab 143001',
    description: 'Authentic Punjabi heritage boutique stay located just 400 meters from Sri Harmandir Sahib. Features hand-carved jharokhas, Phulkari textile accents, Punjabi breakfast with tandoori parathas, and warm hospitality.',
    price: 2999,
    originalPrice: 3800,
    rating: 4.6,
    reviewCount: 152,
    starRating: 4,
    propertyType: 'Hotel',
    amenities: ['Free Wi-Fi', 'Breakfast Included', 'Air Conditioning', 'Room Service', '24/7 Front Desk'],
    images: [
      'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 31.6200, lng: 74.8765 },
    featured: true,
    topRated: true,
    badges: ['Walk to Golden Temple', 'Heritage Property'],
  },

  // 5. Pine Crest Retreat - Dalhousie
  {
    name: 'Pine Crest Retreat',
    destination: 'Dalhousie',
    state: 'Himachal Pradesh',
    location: 'Dalhousie, Himachal Pradesh',
    address: 'Bakrota Hills, Dalhousie, Himachal Pradesh 176304',
    description: 'Nestled among dense deodar trees in the serene Bakrota Hills, offering panoramic views of the Pir Panjal ranges, crackling fireplaces, and homemade bakery spreads.',
    price: 4499,
    originalPrice: 5600,
    rating: 4.9,
    reviewCount: 88,
    starRating: 5,
    propertyType: 'Resort',
    amenities: ['Free Wi-Fi', 'Parking', 'Breakfast Included', 'Mountain View', 'Restaurant', 'Spa'],
    images: [
      'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 32.5387, lng: 75.9710 },
    featured: true,
    topRated: true,
    badges: ['Pine Forest View', 'Top Rated'],
  },

  // 6. The Lake View Stay - Chandigarh
  {
    name: 'The Lake View Stay',
    destination: 'Chandigarh',
    state: 'Punjab',
    location: 'Chandigarh, Punjab',
    address: 'Sector 5, Near Sukhna Lake, Chandigarh 160005',
    description: 'Modern luxury boutique hotel overlooking the lush green corridors of Sukhna Lake. Designed with minimalist aesthetics, rooftop terrace garden, and fine dining.',
    price: 3299,
    originalPrice: 4100,
    rating: 4.6,
    reviewCount: 92,
    starRating: 4,
    propertyType: 'Hotel',
    amenities: ['Free Wi-Fi', 'Parking', 'Breakfast Included', 'Air Conditioning', 'Restaurant', 'Gym'],
    images: [
      'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 30.7424, lng: 76.8188 },
    featured: true,
    topRated: true,
    badges: ['Lake Proximity', 'Modern Comfort'],
  },

  // 7. Mountain View Inn - Shimla
  {
    name: 'Mountain View Inn',
    destination: 'Shimla',
    state: 'Himachal Pradesh',
    location: 'Shimla, Himachal Pradesh',
    address: 'Chotta Shimla, Shimla, Himachal Pradesh 171002',
    description: 'Charming colonial cottage hotel overlooking green valley slopes, offering home-cooked Himachali meals, quiet gardens, and cozy wooden attics.',
    price: 2899,
    originalPrice: 3600,
    rating: 4.5,
    reviewCount: 64,
    starRating: 3,
    propertyType: 'Cottage',
    amenities: ['Free Wi-Fi', 'Parking', 'Breakfast Included', 'Mountain View', 'Room Service'],
    images: [
      'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 31.0924, lng: 77.1852 },
    featured: false,
    topRated: false,
    badges: ['Budget Friendly', 'Valley View'],
  },

  // 8. Beas River Retreat - Manali
  {
    name: 'Beas River Retreat',
    destination: 'Manali',
    state: 'Himachal Pradesh',
    location: 'Manali, Himachal Pradesh',
    address: 'Naggar Road, Aleo, Manali, Himachal Pradesh 175131',
    description: 'Located right along the murmuring banks of the Beas River, with private balconies overlooking rushing crystal waters, apple orchards, and pine forests.',
    price: 4199,
    originalPrice: 5200,
    rating: 4.8,
    reviewCount: 82,
    starRating: 4,
    propertyType: 'Resort',
    amenities: ['Free Wi-Fi', 'Parking', 'Breakfast Included', 'Mountain View', 'Restaurant', 'Bonfire'],
    images: [
      'https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 32.2350, lng: 77.1910 },
    featured: true,
    topRated: false,
    badges: ['Riverside', 'Bonfire Nights'],
  },

  // 9. Valley View Stay - Kasol
  {
    name: 'Valley View Stay',
    destination: 'Kasol',
    state: 'Himachal Pradesh',
    location: 'Kasol, Himachal Pradesh',
    address: 'Old Kasol Road, Parvati Valley, Himachal Pradesh 175105',
    description: 'Rustic wooden stay surrounded by towering cedar trees and the sounds of the Parvati River, offering campfire evenings and authentic cafe menus.',
    price: 2499,
    originalPrice: 3100,
    rating: 4.7,
    reviewCount: 76,
    starRating: 3,
    propertyType: 'Homestay',
    amenities: ['Free Wi-Fi', 'Mountain View', 'Pet Friendly', 'Restaurant', 'Bonfire'],
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 32.0102, lng: 77.3150 },
    featured: true,
    topRated: false,
    badges: ['Backpacker Favorite', 'Riverside'],
  },

  // 10. Golden Temple Residency - Amritsar
  {
    name: 'Golden Temple Residency',
    destination: 'Amritsar',
    state: 'Punjab',
    location: 'Amritsar, Punjab',
    address: 'Bazar Mai Sewan, Amritsar, Punjab 143006',
    description: 'Comfortable air-conditioned hotel steps from the Golden Temple gate, offering clean family rooms, elevator access, and 24-hour travel desk assistance.',
    price: 2199,
    originalPrice: 2800,
    rating: 4.6,
    reviewCount: 140,
    starRating: 3,
    propertyType: 'Hotel',
    amenities: ['Free Wi-Fi', 'Air Conditioning', 'Breakfast Included', 'Room Service'],
    images: [
      'https://images.unsplash.com/photo-1588096344356-9b433ce105d1?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 31.6215, lng: 74.8750 },
    featured: false,
    topRated: false,
    badges: ['Near Temple Gate', 'Value Stay'],
  },

  // 11. Cedar Grove Hotel - Kasauli
  {
    name: 'Cedar Grove Hotel',
    destination: 'Kasauli',
    state: 'Himachal Pradesh',
    location: 'Kasauli, Himachal Pradesh',
    address: 'Upper Mall Road, Kasauli, Himachal Pradesh 173204',
    description: 'Quiet heritage hotel surrounded by tall pine trees, offering garden sit-outs, panoramic sunset views, and easy access to Gilbert Trail.',
    price: 3699,
    originalPrice: 4500,
    rating: 4.7,
    reviewCount: 58,
    starRating: 4,
    propertyType: 'Hotel',
    amenities: ['Free Wi-Fi', 'Parking', 'Breakfast Included', 'Mountain View', 'Restaurant'],
    images: [
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 30.9013, lng: 76.9649 },
    featured: false,
    topRated: true,
    badges: ['Peaceful Hills', 'Sunset View'],
  },

  // 12. The Ridge Hotel - Shimla
  {
    name: 'The Ridge Hotel',
    destination: 'Shimla',
    state: 'Himachal Pradesh',
    location: 'Shimla, Himachal Pradesh',
    address: 'Near Christ Church, The Ridge, Shimla, Himachal Pradesh 171001',
    description: 'Centrally located boutique hotel with immediate views of the Christ Church and Ridge promenade, offering heated rooms and multi-cuisine restaurant.',
    price: 4599,
    originalPrice: 5800,
    rating: 4.8,
    reviewCount: 110,
    starRating: 4,
    propertyType: 'Hotel',
    amenities: ['Free Wi-Fi', 'Breakfast Included', 'Mountain View', 'Restaurant', 'Room Service'],
    images: [
      'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 31.1042, lng: 77.1750 },
    featured: false,
    topRated: true,
    badges: ['Ridge View', 'Prime Location'],
  },

  // 13. Patiala Heritage Haveli - Patiala
  {
    name: 'Patiala Heritage Haveli',
    destination: 'Patiala',
    state: 'Punjab',
    location: 'Patiala, Punjab',
    address: 'Near Baradari Gardens, Patiala, Punjab 147001',
    description: 'Royal haveli converted into a boutique hotel, featuring high archways, courtyard lawns, traditional Punjabi cuisine, and royal memorabilia.',
    price: 2799,
    originalPrice: 3500,
    rating: 4.6,
    reviewCount: 48,
    starRating: 4,
    propertyType: 'Villa',
    amenities: ['Free Wi-Fi', 'Parking', 'Breakfast Included', 'Air Conditioning', 'Restaurant'],
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 30.3398, lng: 76.3869 },
    featured: false,
    topRated: false,
    badges: ['Royal Architecture', 'Courtyard'],
  },

  // 14. Sukhna View Hotel - Chandigarh
  {
    name: 'Sukhna View Hotel',
    destination: 'Chandigarh',
    state: 'Punjab',
    location: 'Chandigarh, Punjab',
    address: 'Sector 7, Madhya Marg, Chandigarh 160019',
    description: 'Contemporary business and leisure hotel located along Madhya Marg with easy access to Sukhna Lake, Rock Garden, and vibrant sector markets.',
    price: 2999,
    originalPrice: 3800,
    rating: 4.5,
    reviewCount: 70,
    starRating: 3,
    propertyType: 'Hotel',
    amenities: ['Free Wi-Fi', 'Parking', 'Breakfast Included', 'Air Conditioning', 'Restaurant'],
    images: [
      'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 30.7333, lng: 76.7794 },
    featured: false,
    topRated: false,
    badges: ['City Center', 'Comfort Stay'],
  },

  // 15. Bir Billing Paragliding Camp & Resort - Bir
  {
    name: 'Bir Billing Paragliding Camp & Resort',
    destination: 'Bir',
    state: 'Himachal Pradesh',
    location: 'Bir, Himachal Pradesh',
    address: 'Billing Road, Bir Colony, Himachal Pradesh 176077',
    description: 'Eco-luxury mountain resort and adventure camp offering clear views of paragliders landing, organic garden meals, bonfire evenings, and guided treks.',
    price: 2699,
    originalPrice: 3400,
    rating: 4.9,
    reviewCount: 95,
    starRating: 4,
    propertyType: 'Resort',
    amenities: ['Free Wi-Fi', 'Parking', 'Breakfast Included', 'Mountain View', 'Bonfire', 'Pet Friendly'],
    images: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 32.0456, lng: 76.7212 },
    featured: true,
    topRated: true,
    badges: ['Paragliding Hub', 'Eco Resort'],
  },

  // 16. Spiti Valley Eco Lodge - Spiti Valley
  {
    name: 'Spiti Valley Eco Lodge',
    destination: 'Spiti Valley',
    state: 'Himachal Pradesh',
    location: 'Spiti Valley, Himachal Pradesh',
    address: 'Main Market Road, Kaza, Spiti Valley, Himachal Pradesh 172114',
    description: 'Sustainable solar-heated mud brick lodge offering warm traditional hospitality, homemade butter tea, local barley meals, and breathtaking views of Key Monastery.',
    price: 3899,
    originalPrice: 4900,
    rating: 4.9,
    reviewCount: 60,
    starRating: 4,
    propertyType: 'Homestay',
    amenities: ['Free Wi-Fi', 'Breakfast Included', 'Mountain View', 'Heating', 'Restaurant'],
    images: [
      'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 32.2276, lng: 78.0710 },
    featured: false,
    topRated: true,
    badges: ['High Altitude', 'Eco Lodge'],
  },

  // 17. McLeod Ganj Mountain Cottage - Dharamshala
  {
    name: 'McLeod Ganj Mountain Cottage',
    destination: 'Dharamshala',
    state: 'Himachal Pradesh',
    location: 'Dharamshala, Himachal Pradesh',
    address: 'Dharamkot Road, McLeod Ganj, Himachal Pradesh 176219',
    description: 'Peacefully set in Dharamkot village with sweeping views of the Kangra Valley, offering vegan cafes, quiet workspaces, and meditation spots.',
    price: 2399,
    originalPrice: 3000,
    rating: 4.7,
    reviewCount: 88,
    starRating: 3,
    propertyType: 'Cottage',
    amenities: ['Free Wi-Fi', 'Mountain View', 'Breakfast Included', 'Pet Friendly'],
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 32.2450, lng: 76.3270 },
    featured: false,
    topRated: false,
    badges: ['Dharamkot Stay', 'Workation Ready'],
  },

  // 18. Punjab Heritage Inn - Amritsar
  {
    name: 'Punjab Heritage Inn',
    destination: 'Amritsar',
    state: 'Punjab',
    location: 'Amritsar, Punjab',
    address: 'Mall Road, Civil Lines, Amritsar, Punjab 143001',
    description: 'Spacious hotel with grand banquets, lush gardens, traditional tandoor restaurants, and convenient connectivity to the airport and railway station.',
    price: 3499,
    originalPrice: 4400,
    rating: 4.6,
    reviewCount: 94,
    starRating: 4,
    propertyType: 'Hotel',
    amenities: ['Free Wi-Fi', 'Parking', 'Breakfast Included', 'Air Conditioning', 'Restaurant', 'Swimming Pool'],
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 31.6420, lng: 74.8690 },
    featured: false,
    topRated: false,
    badges: ['Swimming Pool', 'Civil Lines'],
  },

  // 19. Ludhiana Royal Grand - Ludhiana
  {
    name: 'Ludhiana Royal Grand',
    destination: 'Ludhiana',
    state: 'Punjab',
    location: 'Ludhiana, Punjab',
    address: 'Ferozepur Road, Ludhiana, Punjab 141012',
    description: 'Premium modern business hotel on Ferozepur Road featuring spacious suites, health club, multi-cuisine dining, and rooftop lounge.',
    price: 3199,
    originalPrice: 4000,
    rating: 4.5,
    reviewCount: 52,
    starRating: 4,
    propertyType: 'Hotel',
    amenities: ['Free Wi-Fi', 'Parking', 'Breakfast Included', 'Air Conditioning', 'Gym', 'Restaurant'],
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 30.8987, lng: 75.8213 },
    featured: false,
    topRated: false,
    badges: ['Business Hotel', 'Fine Dining'],
  },

  // 20. Khajjiar Alpine Meadows Resort - Dalhousie
  {
    name: 'Khajjiar Alpine Meadows Resort',
    destination: 'Dalhousie',
    state: 'Himachal Pradesh',
    location: 'Dalhousie, Himachal Pradesh',
    address: 'Khajjiar Ground, District Chamba, Himachal Pradesh 176314',
    description: 'Charming wooden chalet right by the famous Khajjiar lake, surrounded by dense deodar pine trees and horse-riding meadows.',
    price: 3799,
    originalPrice: 4700,
    rating: 4.8,
    reviewCount: 68,
    starRating: 4,
    propertyType: 'Resort',
    amenities: ['Free Wi-Fi', 'Parking', 'Breakfast Included', 'Mountain View', 'Restaurant', 'Horse Riding'],
    images: [
      'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 32.5552, lng: 76.0656 },
    featured: false,
    topRated: true,
    badges: ['Khajjiar View', 'Alpine Chalet'],
  },

  // 21. Kashmir Royal Houseboat - Kashmir
  {
    name: 'Kashmir Royal Houseboat',
    destination: 'Kashmir',
    state: 'Jammu & Kashmir',
    location: 'Kashmir, India',
    address: 'Ghat 7, Boulevard Road, Dal Lake, Srinagar, Kashmir 190001',
    description: 'Regal carved cedar wood houseboat on Dal Lake with chandelier sitting rooms, sun decks with lotus pond views, and personalized Shikara rides.',
    price: 5499,
    originalPrice: 7000,
    rating: 4.9,
    reviewCount: 138,
    starRating: 5,
    propertyType: 'Homestay',
    amenities: ['Free Wi-Fi', 'Breakfast Included', 'Lake View', 'Room Service', 'Shikara Ride'],
    images: [
      'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 34.0837, lng: 74.8370 },
    featured: true,
    topRated: true,
    badges: ['Dal Lake Houseboat', 'Heritage'],
  },

  // 22. Ganga Riverside Haven - Rishikesh
  {
    name: 'Ganga Riverside Haven',
    destination: 'Rishikesh',
    state: 'Uttarakhand',
    location: 'Rishikesh, Uttarakhand',
    address: 'Tapovan, Laxman Jhula, Rishikesh, Uttarakhand 249192',
    description: 'Peaceful yoga retreat directly overlooking the rushing turquoise waters of the holy Ganga, offering morning yoga, organic Ayurvedic food, and river access.',
    price: 3299,
    originalPrice: 4200,
    rating: 4.8,
    reviewCount: 112,
    starRating: 4,
    propertyType: 'Resort',
    amenities: ['Free Wi-Fi', 'Breakfast Included', 'River View', 'Spa', 'Yoga Deck', 'Restaurant'],
    images: [
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 30.1332, lng: 78.3245 },
    featured: true,
    topRated: false,
    badges: ['Ganga View', 'Yoga Sanctuary'],
  },

  // 23. Jaipur Royal Palace Haveli - Jaipur
  {
    name: 'Jaipur Royal Palace Haveli',
    destination: 'Jaipur',
    state: 'Rajasthan',
    location: 'Jaipur, Rajasthan',
    address: 'Amer Road, Near Jal Mahal, Jaipur, Rajasthan 302002',
    description: 'Majestic Rajput-style haveli with jharokha balconies, traditional folk music evenings in the central courtyard, and views of the Aravalli hills.',
    price: 4699,
    originalPrice: 6000,
    rating: 4.8,
    reviewCount: 120,
    starRating: 4,
    propertyType: 'Villa',
    amenities: ['Free Wi-Fi', 'Parking', 'Breakfast Included', 'Swimming Pool', 'Air Conditioning', 'Restaurant'],
    images: [
      'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 26.9650, lng: 75.8500 },
    featured: false,
    topRated: true,
    badges: ['Heritage Haveli', 'Swimming Pool'],
  },

  // 24. Kullu Riverside Apple Cottage - Kullu
  {
    name: 'Kullu Riverside Apple Cottage',
    destination: 'Manali',
    state: 'Himachal Pradesh',
    location: 'Kullu, Himachal Pradesh',
    address: 'Bajaura Road, Kullu Valley, Himachal Pradesh 175125',
    description: 'Secluded wooden cottage nestled in an organic apple orchard next to the river, offering home-cooked trout, cider tastings, and valley views.',
    price: 2999,
    originalPrice: 3800,
    rating: 4.7,
    reviewCount: 44,
    starRating: 3,
    propertyType: 'Cottage',
    amenities: ['Free Wi-Fi', 'Parking', 'Breakfast Included', 'Mountain View', 'Pet Friendly'],
    images: [
      'https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 31.9579, lng: 77.1095 },
    featured: false,
    topRated: false,
    badges: ['Apple Orchard', 'Pet Friendly'],
  },

  // 25. Chail Mountain Pine Villa - Shimla
  {
    name: 'Chail Mountain Pine Villa',
    destination: 'Shimla',
    state: 'Himachal Pradesh',
    location: 'Chail / Shimla, Himachal Pradesh',
    address: 'Kandaghat-Chail-Kufri Road, Chail, Himachal Pradesh 173217',
    description: 'Pristine mountain villa overlooking the world’s highest cricket ground and deep pine valleys, ideal for peaceful weekend family getaways.',
    price: 4299,
    originalPrice: 5400,
    rating: 4.8,
    reviewCount: 56,
    starRating: 4,
    propertyType: 'Villa',
    amenities: ['Free Wi-Fi', 'Parking', 'Breakfast Included', 'Mountain View', 'Bonfire', 'Balcony'],
    images: [
      'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80',
    ],
    coordinates: { lat: 30.9686, lng: 77.1890 },
    featured: false,
    topRated: false,
    badges: ['Pine Hills', 'Quiet Escape'],
  },
];

const usersData = [
  {
    name: 'WanderLust Admin',
    email: 'admin@wanderlust.com',
    password: 'Admin@12345',
    phone: '+91 98765 43210',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    bio: 'Lead Travel Curator & Platform Administrator at WanderLust.',
  },
  {
    name: 'Nandini Sharma',
    email: 'demo@wanderlust.com',
    password: 'Demo@12345',
    phone: '+91 98112 34567',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    bio: 'Passionate mountain trekker, heritage explorer, and photographer based in Chandigarh.',
  },
  {
    name: 'Harpreet Singh',
    email: 'harpreet.singh@example.com',
    password: 'User@12345',
    phone: '+91 98721 23456',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Simran Kaur',
    email: 'simran.kaur@example.com',
    password: 'User@12345',
    phone: '+91 98144 87654',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Aarav Verma',
    email: 'aarav.verma@example.com',
    password: 'User@12345',
    phone: '+91 98223 45678',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Pooja Thakur',
    email: 'pooja.thakur@example.com',
    password: 'User@12345',
    phone: '+91 98334 56789',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Rohan Mehta',
    email: 'rohan.mehta@example.com',
    password: 'User@12345',
    phone: '+91 98445 67890',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Ananya Deshmukh',
    email: 'ananya.d@example.com',
    password: 'User@12345',
    phone: '+91 98556 78901',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Vikram Malhotra',
    email: 'vikram.m@example.com',
    password: 'User@12345',
    phone: '+91 98667 89012',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Meera Kapoor',
    email: 'meera.k@example.com',
    password: 'User@12345',
    phone: '+91 98778 90123',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Gurpreet Singh',
    email: 'gurpreet.s@example.com',
    password: 'User@12345',
    phone: '+91 98889 01234',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Neha Rana',
    email: 'neha.rana@example.com',
    password: 'User@12345',
    phone: '+91 98990 12345',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Kabir Batra',
    email: 'kabir.b@example.com',
    password: 'User@12345',
    phone: '+91 98111 22334',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Divya Joshi',
    email: 'divya.j@example.com',
    password: 'User@12345',
    phone: '+91 98222 33445',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Aditya Gill',
    email: 'aditya.gill@example.com',
    password: 'User@12345',
    phone: '+91 98333 44556',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80',
  },
];

const seedDatabase = async () => {
  try {
    console.log('[Seed] Starting database cleanup and seeding process...');

    // Clear existing data
    await User.deleteMany({});
    await Destination.deleteMany({});
    await Hotel.deleteMany({});
    await Booking.deleteMany({});
    await Review.deleteMany({});
    await Wishlist.deleteMany({});
    await TravelList.deleteMany({});

    console.log('[Seed] Cleared existing collections.');

    // 1. Insert Destinations
    const createdDestinations = await Destination.insertMany(destinationsData);
    console.log(`[Seed] Inserted ${createdDestinations.length} destinations.`);

    // Map destination names to created destination IDs
    const destinationMap = {};
    createdDestinations.forEach((dest) => {
      destinationMap[dest.name] = dest._id;
    });

    // 2. Insert Hotels with linked destination IDs
    const hotelsWithLinks = hotelsData.map((h) => {
      const destId = destinationMap[h.destination] || createdDestinations[0]._id;
      return {
        ...h,
        destinationId: destId,
        rooms: [
          {
            name: `${h.name} - Deluxe Valley Room`,
            type: 'Deluxe',
            price: h.price,
            capacity: 2,
            bedType: '1 King Bed',
            size: '35 sq.m',
            image: h.images[1] || h.images[0],
            amenities: ['Mountain View', 'Balcony', 'King Bed', 'Free Wi-Fi'],
          },
          {
            name: `${h.name} - Executive Suite`,
            type: 'Suite',
            price: Math.round(h.price * 1.45),
            capacity: 3,
            bedType: '1 King Bed + 1 Single',
            size: '50 sq.m',
            image: h.images[2] || h.images[0],
            amenities: ['Panoramic View', 'Fireplace', 'Living Area', 'Free Wi-Fi'],
          },
        ],
      };
    });

    const createdHotels = await Hotel.insertMany(hotelsWithLinks);
    console.log(`[Seed] Inserted ${createdHotels.length} hotels.`);

    // Update destination hotel counts
    for (const dest of createdDestinations) {
      const count = await Hotel.countDocuments({
        $or: [{ destinationId: dest._id }, { destination: dest.name }],
      });
      await Destination.findByIdAndUpdate(dest._id, { hotelCount: count });
    }

    // 3. Hash passwords and insert Users
    const hashedUsers = await Promise.all(
      usersData.map(async (u) => {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(u.password, salt);
        return {
          ...u,
          password: hashedPassword,
        };
      })
    );

    const createdUsers = await User.insertMany(hashedUsers);
    console.log(`[Seed] Inserted ${createdUsers.length} users.`);

    const demoUser = createdUsers.find((u) => u.email === 'demo@wanderlust.com') || createdUsers[1];

    // 4. Create 30+ Realistic Reviews
    const reviewComments = [
      'The mountain view from the balcony in the morning was breathtaking! Clean rooms, crisp sheets, and the staff brought hot ginger tea promptly.',
      'Stayed here during our family trip to Himachal. The food was delicious and authentic. Very peaceful surroundings.',
      'Incredible hospitality! Walking distance to the Golden Temple. Clean rooms and very courteous staff.',
      'Loved the wooden interior and bonfire evening. The sounds of the river made sleeping so relaxing.',
      'A true gem in Himachal. Cedar trees all around, fresh air, and lovely hosts.',
      'Super comfortable beds and great Wi-Fi. Perfect for remote workation in the mountains.',
      'The morning sunrise view of the snow-capped mountains was unforgettable.',
      'The Punjabi parathas and hot chai in the breakfast buffet were extraordinary!',
      'Peaceful, quiet, and spotless. Will definitely stay here again on our next winter getaway.',
      'Great location right on the main promenade. Very convenient for shopping and exploring.',
    ];

    const reviews = [];
    for (let i = 0; i < 35; i++) {
      const user = createdUsers[i % createdUsers.length];
      const hotel = createdHotels[i % createdHotels.length];
      const rating = 4 + (i % 2 === 0 ? 1 : 0.8) - (i % 5 === 0 ? 0.5 : 0);
      reviews.push({
        user: user._id,
        hotel: hotel._id,
        rating: Math.min(5, Math.max(3.5, rating)),
        title: ['Wonderful Experience', 'Memorable Mountain Stay', 'Top Quality Hospitality', 'Loved the Location', 'Great Value for Money'][i % 5],
        comment: reviewComments[i % reviewComments.length],
        helpfulVotes: Math.floor(Math.random() * 18) + 2,
        createdAt: new Date(Date.now() - (i * 3 + 2) * 86400000),
      });
    }

    await Review.insertMany(reviews);
    console.log(`[Seed] Inserted ${reviews.length} reviews.`);

    // 5. Create 20+ Bookings
    const bookings = [];
    for (let i = 0; i < 22; i++) {
      const user = i < 6 ? demoUser : createdUsers[i % createdUsers.length];
      const hotel = createdHotels[i % createdHotels.length];
      const nights = (i % 3) + 2;
      const guests = (i % 3) + 1;
      const nightlyPrice = hotel.price;
      const basePrice = nightlyPrice * nights;
      const taxes = Math.round(basePrice * 0.12);
      const serviceFee = 400;
      const totalPrice = basePrice + taxes + serviceFee;

      let status = 'confirmed';
      let checkIn = new Date(Date.now() + (i * 4 + 3) * 86400000);
      let checkOut = new Date(checkIn.getTime() + nights * 86400000);

      if (i % 4 === 2) {
        status = 'completed';
        checkIn = new Date(Date.now() - (i * 6 + 10) * 86400000);
        checkOut = new Date(checkIn.getTime() + nights * 86400000);
      } else if (i % 5 === 4) {
        status = 'cancelled';
        checkIn = new Date(Date.now() + (i * 3 + 5) * 86400000);
        checkOut = new Date(checkIn.getTime() + nights * 86400000);
      }

      bookings.push({
        bookingId: `WNDR-${Math.floor(100000 + Math.random() * 900000)}`,
        user: user._id,
        hotel: hotel._id,
        checkIn,
        checkOut,
        nights,
        guests,
        rooms: 1,
        selectedRoom: {
          name: `${hotel.name} - Deluxe Room`,
          type: 'Deluxe',
          price: hotel.price,
        },
        guestInfo: {
          fullName: user.name,
          email: user.email,
          phone: user.phone || '+91 98765 43210',
          specialRequests: i % 2 === 0 ? 'High floor room with mountain view please' : '',
        },
        pricing: {
          nightlyPrice,
          basePrice,
          taxes,
          serviceFee,
          discount: 0,
          totalPrice,
        },
        paymentMethod: 'UPI / Credit Card',
        paymentStatus: status === 'cancelled' ? 'refunded' : 'paid',
        status,
        cancellationReason: status === 'cancelled' ? 'Change of travel dates' : '',
        createdAt: new Date(Date.now() - (i * 2 + 1) * 86400000),
      });
    }

    await Booking.insertMany(bookings);
    console.log(`[Seed] Inserted ${bookings.length} bookings.`);

    // 6. Create 20+ Wishlist Entries
    const wishlistDocs = [];
    for (let i = 0; i < createdHotels.length; i++) {
      const user = i % 2 === 0 ? demoUser : createdUsers[i % createdUsers.length];
      const hotel = createdHotels[i];
      wishlistDocs.push({
        user: user._id,
        hotel: hotel._id,
        createdAt: new Date(Date.now() - i * 86400000),
      });
    }

    await Wishlist.insertMany(wishlistDocs);
    console.log(`[Seed] Inserted ${wishlistDocs.length} wishlist entries.`);

    // 7. Create 10 Personal Travel Lists with categories and items
    const travelListsData = [
      {
        user: demoUser._id,
        name: 'Himachal Winter Trip',
        description: 'Cozy wooden stays, snow viewpoints, and pine forest trails in Manali & Shimla.',
        coverPhoto: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
        isPublic: true,
        items: [
          {
            itemType: 'destination',
            title: 'Manali — Solang Valley Snow Point',
            location: 'Manali, Himachal Pradesh',
            image: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=600&q=80',
            destinationId: destinationMap['Manali'],
            category: 'Favourite Places',
            note: 'Visit early morning for fresh snow and paragliding.',
            dateAdded: new Date(Date.now() - 3 * 86400000),
          },
          {
            itemType: 'hotel',
            title: 'Snow Valley Resort',
            location: 'Manali, Himachal Pradesh',
            image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
            hotelId: createdHotels[0]._id,
            category: 'Favourite Hotels',
            note: 'Book the balcony room with direct valley views.',
            dateAdded: new Date(Date.now() - 2 * 86400000),
          },
          {
            itemType: 'place',
            title: 'Old Manali Cafe Trail',
            location: 'Old Manali',
            image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80',
            category: 'Favourite Places',
            note: 'Try the woodfired pizza and hot apple cider.',
            dateAdded: new Date(Date.now() - 1 * 86400000),
          },
        ],
      },
      {
        user: demoUser._id,
        name: 'Punjab Weekend Heritage',
        description: 'Golden Temple darshan, Amritsari kulcha food walk, and Sukhna Lake sunset in Chandigarh.',
        coverPhoto: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1200&q=80',
        isPublic: true,
        items: [
          {
            itemType: 'destination',
            title: 'Amritsar — Golden Temple',
            location: 'Amritsar, Punjab',
            image: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=600&q=80',
            destinationId: destinationMap['Amritsar'],
            category: 'Favourite Places',
            note: 'Visit during early evening Palki Sahib ceremony.',
            dateAdded: new Date(Date.now() - 4 * 86400000),
          },
          {
            itemType: 'hotel',
            title: 'Heritage Stay Amritsar',
            location: 'Amritsar, Punjab',
            image: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=600&q=80',
            hotelId: createdHotels[3]._id,
            category: 'Favourite Hotels',
            note: '5 minutes walk from Harmandir Sahib gate.',
            dateAdded: new Date(Date.now() - 3 * 86400000),
          },
          {
            itemType: 'hotel',
            title: 'The Lake View Stay',
            location: 'Chandigarh, Punjab',
            image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
            hotelId: createdHotels[5]._id,
            category: 'Favourite Hotels',
            note: 'Near Sukhna Lake promenade.',
            dateAdded: new Date(Date.now() - 2 * 86400000),
          },
        ],
      },
      {
        user: demoUser._id,
        name: 'Places to Visit in 2027',
        description: 'Dream high-altitude bucket list across Spiti Valley and Parvati River.',
        coverPhoto: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80',
        isPublic: false,
        items: [
          {
            itemType: 'destination',
            title: 'Spiti Valley — Key Monastery',
            location: 'Spiti Valley, Himachal Pradesh',
            image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=600&q=80',
            destinationId: destinationMap['Spiti Valley'],
            category: 'Favourite Places',
            note: 'Plan trip during July-September when Rohtang and Kunzum pass are open.',
            dateAdded: new Date(),
          },
          {
            itemType: 'hotel',
            title: 'Spiti Valley Eco Lodge',
            location: 'Kaza, Spiti Valley',
            image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=600&q=80',
            hotelId: createdHotels[15]._id,
            category: 'Favourite Hotels',
            note: 'Traditional mud brick warmth and star gazing.',
            dateAdded: new Date(),
          },
        ],
      },
      {
        user: createdUsers[2]._id,
        name: 'Dharamshala & McLeod Ganj Retreat',
        description: 'Monasteries, Triund trek and organic tea gardens.',
        coverPhoto: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1200&q=80',
        isPublic: true,
        items: [
          {
            itemType: 'destination',
            title: 'Dharamshala',
            location: 'Himachal Pradesh',
            image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80',
            destinationId: destinationMap['Dharamshala'],
            category: 'Favourite Places',
            note: 'Trek up to Triund summit.',
            dateAdded: new Date(),
          },
        ],
      },
      {
        user: createdUsers[3]._id,
        name: 'Dream Himalayan Stays',
        description: 'Luxury cottages and mountain resorts with balcony views.',
        coverPhoto: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1200&q=80',
        isPublic: true,
        items: [
          {
            itemType: 'hotel',
            title: 'Pine Crest Retreat',
            location: 'Dalhousie, Himachal Pradesh',
            image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=600&q=80',
            hotelId: createdHotels[4]._id,
            category: 'Favourite Hotels',
            note: 'Surrounded by pine trees.',
            dateAdded: new Date(),
          },
        ],
      },
      {
        user: createdUsers[4]._id,
        name: 'Parvati Valley Backpacking',
        description: 'Kasol, Tosh, Chalal and Kheerganga hot springs.',
        coverPhoto: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
        isPublic: true,
        items: [
          {
            itemType: 'destination',
            title: 'Kasol',
            location: 'Parvati Valley, Himachal Pradesh',
            image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80',
            destinationId: destinationMap['Kasol'],
            category: 'Favourite Places',
            note: 'Riverside camping.',
            dateAdded: new Date(),
          },
        ],
      },
      {
        user: createdUsers[5]._id,
        name: 'Royal Heritage Escapes',
        description: 'Patiala palaces, Amer havelis and Amritsar heritage streets.',
        coverPhoto: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
        isPublic: true,
        items: [
          {
            itemType: 'destination',
            title: 'Patiala',
            location: 'Punjab',
            image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80',
            destinationId: destinationMap['Patiala'],
            category: 'Favourite Places',
            note: 'Explore Qila Mubarak.',
            dateAdded: new Date(),
          },
        ],
      },
      {
        user: createdUsers[6]._id,
        name: 'Paragliding & Adventure Tour',
        description: 'Bir Billing takeoff sites, campsites, and riverside rafting in Rishikesh.',
        coverPhoto: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
        isPublic: true,
        items: [
          {
            itemType: 'destination',
            title: 'Bir Billing',
            location: 'Himachal Pradesh',
            image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
            destinationId: destinationMap['Bir'],
            category: 'Favourite Places',
            note: 'Book tandem flight.',
            dateAdded: new Date(),
          },
        ],
      },
      {
        user: createdUsers[7]._id,
        name: 'Dalhousie & Khajjiar Weekend',
        description: 'Mini Switzerland of India and Bakrota nature walks.',
        coverPhoto: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80',
        isPublic: true,
        items: [
          {
            itemType: 'destination',
            title: 'Dalhousie',
            location: 'Himachal Pradesh',
            image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=600&q=80',
            destinationId: destinationMap['Dalhousie'],
            category: 'Favourite Places',
            note: 'Khajjiar meadow horse ride.',
            dateAdded: new Date(),
          },
        ],
      },
      {
        user: createdUsers[8]._id,
        name: 'Kasauli Pine Trail Escape',
        description: 'Quick weekend road trip from Chandigarh or Delhi into the misty Shivaliks.',
        coverPhoto: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1200&q=80',
        isPublic: true,
        items: [
          {
            itemType: 'destination',
            title: 'Kasauli',
            location: 'Himachal Pradesh',
            image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=600&q=80',
            destinationId: destinationMap['Kasauli'],
            category: 'Favourite Places',
            note: 'Gilbert Trail walk at sunrise.',
            dateAdded: new Date(),
          },
        ],
      },
    ];

    await TravelList.insertMany(travelListsData);
    console.log(`[Seed] Inserted ${travelListsData.length} personal travel lists.`);

    console.log('====================================================');
    console.log('✅ WanderLust Database successfully seeded with authentic India/Himachal/Punjab travel data!');
    console.log('👤 Admin User: admin@wanderlust.com / Admin@12345');
    console.log('👤 Demo User:  demo@wanderlust.com  / Demo@12345 (Nandini Sharma)');
    console.log('====================================================');
  } catch (error) {
    console.error('[Seed Error] Database seeding failed:', error.message);
    throw error;
  }
};

// If run directly via `node seed/seedData.js`
if (require.main === module) {
  connectDB().then(async () => {
    await seedDatabase();
    process.exit(0);
  });
}

module.exports = seedDatabase;
