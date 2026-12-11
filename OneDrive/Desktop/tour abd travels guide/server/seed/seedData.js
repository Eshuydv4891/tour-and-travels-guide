const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config({ path: __dirname + '/../.env' });

const User = require('../models/User');
const Destination = require('../models/Destination');
const Package = require('../models/Package');
const Hotel = require('../models/Hotel');
const Blog = require('../models/Blog');
const Category = require('../models/Category');
const Review = require('../models/Review');
const Booking = require('../models/Booking');

const categoriesData = [
  { name: 'Historical', slug: 'historical', description: 'Explore ancient monuments, forts, and UNESCO world heritage sites.', image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=800' },
  { name: 'Hill Stations', slug: 'hill-stations', description: 'Scenic mountain peaks, mist-covered valleys, and soothing climate.', image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80&w=800' },
  { name: 'Beaches', slug: 'beaches', description: 'Golden sands, azure ocean waters, palm trees, and vibrant nightlife.', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&q=80&w=800' },
  { name: 'Religious', slug: 'religious', description: 'Sacred temples, holy rivers, spiritual retreats, and ancient rituals.', image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&q=80&w=800' },
  { name: 'Wildlife', slug: 'wildlife', description: 'National parks, tiger reserves, lush flora, and diverse fauna.', image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&q=80&w=800' },
  { name: 'Adventure', slug: 'adventure', description: 'River rafting, trekking trails, skiing, and adrenaline experiences.', image: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&q=80&w=800' }
];

const destinationsData = [
  {
    name: 'Agra',
    country: 'India',
    state: 'Uttar Pradesh',
    city: 'Agra',
    category: 'Historical',
    description: 'Home to the iconic Taj Mahal, Agra is a magical city steeped in Mughal heritage, grand architectural wonders, marble craftsmanship, and vibrant traditional bazaars.',
    shortDescription: 'The city of the Taj Mahal and sublime Mughal architectural masterpieces.',
    images: [
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Taj Mahal', 'Agra Fort', 'Mehtab Bagh', 'Fatehpur Sikri', 'Itimad-ud-Daulah'],
    thingsToDo: ['Sunrise Taj Mahal photography', 'Mughlai food tasting tour', 'Marble inlay workshop visit', 'Sunset boat ride on Yamuna river'],
    bestTimeToVisit: 'October to March',
    recommendedDuration: '2 Days / 1 Night',
    averageBudget: 7500,
    transportation: 'Express trains (Gatimaan/Shatabdi), Yamuna Expressway bus, taxi',
    localFood: ['Agra Petha', 'Bedai & Jalebi', 'Mughlai Chicken & Kebabs', 'Mughlai Paratha'],
    shopping: ['Sadar Bazaar', 'Kinari Bazaar', 'Marble souvenirs', 'Leather items'],
    travelTips: ['Book Taj Mahal tickets online in advance to skip long queues', 'Taj Mahal remains closed on Fridays', 'Early morning sunrise offers the best crowd-free views'],
    safetyTips: ['Beware of unauthorized guides outside gates', 'Agree on auto-rickshaw fares beforehand'],
    latitude: 27.1751,
    longitude: 78.0421,
    rating: 4.9,
    featured: true
  },
  {
    name: 'Jaipur',
    country: 'India',
    state: 'Rajasthan',
    city: 'Jaipur',
    category: 'Historical',
    description: 'Known as the Pink City, Jaipur features majestic hilltop forts, opulent royal palaces, colourful textile markets, and rich Rajput hospitality.',
    shortDescription: 'The royal Pink City famed for Amber Fort, Hawa Mahal and regal grandeur.',
    images: [
      'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Amber Fort', 'Hawa Mahal', 'City Palace', 'Jantar Mantar', 'Nahargarh Fort'],
    thingsToDo: ['Elephant or Jeep ride at Amber Fort', 'Hot air balloon ride', 'Traditional Rajasthani thali dining', 'Jewelry & block print shopping'],
    bestTimeToVisit: 'November to February',
    recommendedDuration: '3 Days / 2 Nights',
    averageBudget: 12000,
    transportation: 'Jaipur International Airport, Vande Bharat Express, luxury buses',
    localFood: ['Dal Baati Churma', 'Ghevar', 'Laal Maas', 'Pyaaz Kachori'],
    shopping: ['Johari Bazaar', 'Bapu Bazaar', 'Block printed fabrics', 'Blue Pottery'],
    travelTips: ['Buy a composite entry ticket to save on fort admission fees', 'Enjoy sunset views over Jaipur from Nahargarh Fort'],
    safetyTips: ['Drink bottled water', 'Negotiate firmly with local street vendors'],
    latitude: 26.9124,
    longitude: 75.7873,
    rating: 4.8,
    featured: true
  },
  {
    name: 'Delhi',
    country: 'India',
    state: 'Delhi',
    city: 'New Delhi',
    category: 'Historical',
    description: 'India’s bustling capital seamlessly blends centuries of Mughal & British history with modern skyscrapers, famous street food, and vibrant markets.',
    shortDescription: 'The vibrant historic capital showcasing Red Fort, Qutub Minar & food havens.',
    images: [
      'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1592639296346-560c37a0f711?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Red Fort', 'Qutub Minar', 'India Gate', 'Lotus Temple', 'Humayun’s Tomb', 'Akshardham'],
    thingsToDo: ['Chandni Chowk food walk', 'Heritage rickshaw ride in Old Delhi', 'Stroll through Lodhi Garden art district'],
    bestTimeToVisit: 'October to March',
    recommendedDuration: '3 Days / 2 Nights',
    averageBudget: 10000,
    transportation: 'Delhi Metro, Indira Gandhi International Airport, cabs',
    localFood: ['Chole Bhature', 'Butter Chicken', 'Parathas of Paranthe Wali Gali', 'Dahi Bhalla'],
    shopping: ['Connaught Place', 'Sarojini Nagar', 'Chandni Chowk', 'Dilli Haat'],
    travelTips: ['Use Delhi Metro for fast and comfortable city travel', 'Keep small bills for street vendors'],
    safetyTips: ['Keep valuables secure in crowded markets'],
    latitude: 28.6139,
    longitude: 77.2090,
    rating: 4.7,
    featured: true
  },
  {
    name: 'Varanasi',
    country: 'India',
    state: 'Uttar Pradesh',
    city: 'Varanasi',
    category: 'Religious',
    description: 'One of the world’s oldest continuously inhabited cities, Varanasi is the spiritual heart of India, famous for sacred Ganga ghats, evening Ganga Aarti, and ancient temples.',
    shortDescription: 'Spiritual capital of India famous for holy Ganga Aarti & ancient ghats.',
    images: [
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Dashashwamedh Ghat', 'Kashi Vishwanath Temple', 'Assi Ghat', 'Sarnath', 'Manikarnika Ghat'],
    thingsToDo: ['Sunrise Ganges boat ride', 'Experience evening Ganga Aarti', 'Sarnath Buddhist site tour', 'Banarasi silk saree shopping'],
    bestTimeToVisit: 'October to March',
    recommendedDuration: '2 Days / 2 Nights',
    averageBudget: 8000,
    transportation: 'Lal Bahadur Shastri Airport, Varanasi Junction railway, autos',
    localFood: ['Banarasi Paan', 'Kachori Sabzi', 'Malaiyyo', 'Tamatar Chaat'],
    shopping: ['Godowlia Market', 'Banarasi Silk Sarees', 'Brassware'],
    travelTips: ['Reach Dashashwamedh Ghat by 5:30 PM for a prime seat at Ganga Aarti', 'Respect local religious customs at cremation ghats'],
    safetyTips: ['Mind local sadhus asking for photo fees'],
    latitude: 25.3176,
    longitude: 82.9739,
    rating: 4.9,
    featured: true
  },
  {
    name: 'Mathura',
    country: 'India',
    state: 'Uttar Pradesh',
    city: 'Mathura',
    category: 'Religious',
    description: 'The sacred birthplace of Lord Krishna, Mathura features revered temples, holy Yamuna ghats, and joyous festive traditions.',
    shortDescription: 'Sacred birthplace of Lord Krishna surrounded by ancient temples.',
    images: [
      'https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Shri Krishna Janmabhoomi', 'Dwarkadhish Temple', 'Vishram Ghat', 'Gita Mandir'],
    thingsToDo: ['Attend Yamuna Aarti at Vishram Ghat', 'Taste legendary Mathura Peda', 'Explore heritage temples'],
    bestTimeToVisit: 'October to March (Special during Holi & Janmashtami)',
    recommendedDuration: '2 Days / 1 Night',
    averageBudget: 6000,
    transportation: 'Mathura Junction railway, taxis from Delhi/Agra',
    localFood: ['Mathura Peda', 'Kachori Jalebi', 'Makhan Mishri', 'Lassi'],
    shopping: ['Chatta Bazaar', 'Brass idols', 'Pedas & Sweets'],
    travelTips: ['Visit during Janmashtami or Lathmar Holi for unforgettable cultural immersion'],
    safetyTips: ['Keep sunglasses and food items safe from curious monkeys near temples'],
    latitude: 27.4924,
    longitude: 77.6737,
    rating: 4.6,
    featured: false
  },
  {
    name: 'Vrindavan',
    country: 'India',
    state: 'Uttar Pradesh',
    city: 'Vrindavan',
    category: 'Religious',
    description: 'A holy town near Mathura where Lord Krishna spent his childhood, filled with thousands of vibrant temples including Banke Bihari and ISKCON.',
    shortDescription: 'Divine town of Krishna’s childhood, Banke Bihari & Prem Mandir.',
    images: [
      'https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Banke Bihari Temple', 'Prem Mandir', 'ISKCON Temple', 'Radha Raman Temple', 'Nidhivan'],
    thingsToDo: ['Watch Prem Mandir evening light show', 'Chant kirtan at ISKCON', 'Explore Nidhivan spirituality'],
    bestTimeToVisit: 'October to March',
    recommendedDuration: '2 Days / 1 Night',
    averageBudget: 6000,
    transportation: 'Auto-rickshaws, e-rickshaws, taxi from Mathura',
    localFood: ['Rabri', 'Lassi', 'Kachori', 'Malpua'],
    shopping: ['Loi Bazaar', 'Deity dresses', 'Tulsi beads'],
    travelTips: ['Prem Mandir light show starts around 7:00 PM', 'Keep belongings secure'],
    safetyTips: ['Beware of temple monkeys'],
    latitude: 27.5706,
    longitude: 77.7006,
    rating: 4.8,
    featured: false
  },
  {
    name: 'Ayodhya',
    country: 'India',
    state: 'Uttar Pradesh',
    city: 'Ayodhya',
    category: 'Religious',
    description: 'The historic birth city of Lord Rama situated on the banks of Saryu River, home to the newly constructed magnificent Shri Ram Janmabhoomi Temple.',
    shortDescription: 'Birthplace of Lord Ram showcasing Ram Mandir & divine Saryu ghats.',
    images: [
      'https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Shri Ram Janmabhoomi Mandir', 'Hanuman Garhi', 'Kanak Bhawan', 'Saryu River Ghats', 'Lata Mangeshkar Chowk'],
    thingsToDo: ['Take holy dip in Saryu River', 'Attend evening Saryu Aarti', 'Visit Hanuman Garhi blessings'],
    bestTimeToVisit: 'October to March (Diwali & Ram Navami peak)',
    recommendedDuration: '2 Days / 1 Night',
    averageBudget: 7000,
    transportation: 'Ayodhya Maharishi Valmiki Airport, Ayodhya Dham railway station',
    localFood: ['Laddoo Prashad', 'Rabri Jalebi', 'Pure Vegetarian Thali'],
    shopping: ['Ram Path Market', 'Religious Souvenirs', 'Brass idols'],
    travelTips: ['Electronic devices and leather goods are restricted inside Ram Mandir'],
    safetyTips: ['Follow queue management guidelines inside major temple complexes'],
    latitude: 26.7922,
    longitude: 82.1998,
    rating: 4.9,
    featured: true
  },
  {
    name: 'Haridwar',
    country: 'India',
    state: 'Uttarakhand',
    city: 'Haridwar',
    category: 'Religious',
    description: 'Gateway to the Char Dham, Haridwar is a holy sanctuary where the river Ganges enters the Indo-Gangetic plains, renowned for Har Ki Pauri Ganga Aarti.',
    shortDescription: 'Sacred Gateway to Char Dham featuring Har Ki Pauri & Ganga Aarti.',
    images: [
      'https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Har Ki Pauri', 'Mansa Devi Temple', 'Chandi Devi Temple', 'Bharat Mata Mandir'],
    thingsToDo: ['Ropeway ride to Mansa Devi', 'Witness sunset Ganga Aarti at Har Ki Pauri', 'Holy Ganga dip'],
    bestTimeToVisit: 'September to April',
    recommendedDuration: '2 Days / 1 Night',
    averageBudget: 6500,
    transportation: 'Haridwar Junction railway, Jolly Grant Airport Dehradun (35 km)',
    localFood: ['Aloo Puri at Mohan Ji Puri Wale', 'Kachori', 'Jalebi', 'Kulhad Milk'],
    shopping: ['Bara Bazaar', 'Moti Bazaar', 'Rudraksha Mala', 'Ayurvedic herbs'],
    travelTips: ['Carry extra dry clothes if taking a holy Ganga bath'],
    safetyTips: ['Hold onto safety chains while taking dip in fast Ganga currents'],
    latitude: 29.9457,
    longitude: 78.1642,
    rating: 4.7,
    featured: false
  },
  {
    name: 'Rishikesh',
    country: 'India',
    state: 'Uttarakhand',
    city: 'Rishikesh',
    category: 'Adventure',
    description: 'The Yoga Capital of the World and adventure hub nestled in the Himalayan foothills along the crystal-clear Ganges river.',
    shortDescription: 'Yoga capital of the world and white-water river rafting hub.',
    images: [
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Laxman Jhula', 'Ram Jhula', 'Triveni Ghat', 'Beatles Ashram', 'Shivpuri'],
    thingsToDo: ['White-water river rafting', 'Bungee jumping', 'Yoga & meditation retreats', 'Ganga Aarti at Triveni Ghat'],
    bestTimeToVisit: 'September to May',
    recommendedDuration: '3 Days / 2 Nights',
    averageBudget: 9500,
    transportation: 'Jolly Grant Airport Dehradun, Rishikesh Railway Station, buses',
    localFood: ['Organic Cafe Bowls', 'Ayurvedic Teas', 'Nutritious Thalis', 'German Bakery Pastries'],
    shopping: ['Tapovan Markets', 'Yoga mats', 'Handmade jewellery', 'Spiritual books'],
    travelTips: ['Rafting peak season runs from March to June and September to November'],
    safetyTips: ['Always wear safety vests during water activities'],
    latitude: 30.0869,
    longitude: 78.2676,
    rating: 4.9,
    featured: true
  },
  {
    name: 'Manali',
    country: 'India',
    state: 'Himachal Pradesh',
    city: 'Manali',
    category: 'Hill Stations',
    description: 'A paradise in the Beas River valley surrounded by snow-capped peaks, pine forests, adventure valleys, and charming wooden Himachal architecture.',
    shortDescription: 'Snowy paradise in the Himalayas famed for Solang Valley & Rohtang Pass.',
    images: [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1593181629936-11c609b8db9b?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Solang Valley', 'Rohtang Pass', 'Hadimba Temple', 'Old Manali', 'Jogini Waterfall', 'Atal Tunnel'],
    thingsToDo: ['Skiing & paragliding in Solang', 'Drive through Atal Tunnel to Lahaul', 'Cafe hopping in Old Manali', 'Soak in Vashisht hot springs'],
    bestTimeToVisit: 'October to June (Snow in Dec-Feb)',
    recommendedDuration: '4 Days / 3 Nights',
    averageBudget: 15000,
    transportation: 'Kullu Manali Airport (Bhuntar 50 km), Volvo AC Buses from Delhi/Chandigarh',
    localFood: ['Siddu', 'Trout Fish', 'Thukpa', 'Himachali Dham'],
    shopping: ['Mall Road', 'Old Manali Bazaar', 'Woolen shawls', 'Wooden handicrafts'],
    travelTips: ['Obtain Rohtang Pass permits online in advance', 'Pack heavy thermals for winter travel'],
    safetyTips: ['Drive cautiously on mountain switchbacks during heavy rain or snow'],
    latitude: 32.2432,
    longitude: 77.1892,
    rating: 4.9,
    featured: true
  },
  {
    name: 'Shimla',
    country: 'India',
    state: 'Himachal Pradesh',
    city: 'Shimla',
    category: 'Hill Stations',
    description: 'The former summer capital of British India, Shimla delights travelers with colonial architecture, the Mall Road promenade, and scenic Toy Train rides.',
    shortDescription: 'Colonial hill capital with Mall Road, Jakhoo Temple and Kalka Toy Train.',
    images: [
      'https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['The Mall Road', 'The Ridge & Christ Church', 'Jakhoo Temple', 'Kufri', 'Viceregal Lodge'],
    thingsToDo: ['UNESCO Kalka-Shimla Toy Train ride', 'Horse riding in Kufri', 'Colonial heritage walk'],
    bestTimeToVisit: 'March to June & November to February',
    recommendedDuration: '3 Days / 2 Nights',
    averageBudget: 12500,
    transportation: 'Kalka-Shimla Toy Train, Chandigarh Airport (120 km), luxury buses',
    localFood: ['Chana Madra', 'Siddu', 'Fruit Wines', 'Hot Chocolate at Mall Road'],
    shopping: ['Mall Road', 'Lakkar Bazaar', 'Wooden toys', 'Himachali caps'],
    travelTips: ['Vehicles are banned on Mall Road, so wear comfortable walking shoes'],
    safetyTips: ['Mind Jakhoo temple monkeys when carrying prasad or spectacles'],
    latitude: 31.1048,
    longitude: 77.1734,
    rating: 4.7,
    featured: false
  },
  {
    name: 'Mussoorie',
    country: 'India',
    state: 'Uttarakhand',
    city: 'Mussoorie',
    category: 'Hill Stations',
    description: 'Known as the Queen of the Hills, Mussoorie offers misty mountain vistas, cascading waterfalls, and colonial charm overlooking the Doon Valley.',
    shortDescription: 'Queen of the Hills featuring Kempty Falls, Gun Hill & Mall Road.',
    images: [
      'https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Kempty Falls', 'Gun Hill', 'Camel’s Back Road', 'Lal Tibba', 'Company Garden'],
    thingsToDo: ['Ropeway to Gun Hill', 'View panoramic sunset from Lal Tibba', 'Trek along Camel’s Back Road'],
    bestTimeToVisit: 'March to June & September to November',
    recommendedDuration: '3 Days / 2 Nights',
    averageBudget: 11000,
    transportation: 'Dehradun Railway Station (34 km), Jolly Grant Airport (60 km), taxis',
    localFood: ['Momos', 'Omelettes at Char Dukan', 'Tibetan Thukpa', 'Hot Fudge Sundae'],
    shopping: ['Mall Road', 'Tibetan Market', 'Woolens', 'Brassware'],
    travelTips: ['Char Dukan in Landour is a must-visit for breakfast and tea'],
    safetyTips: ['Drive slow during foggy mountain conditions'],
    latitude: 30.4598,
    longitude: 78.0644,
    rating: 4.6,
    featured: false
  },
  {
    name: 'Nainital',
    country: 'India',
    state: 'Uttarakhand',
    city: 'Nainital',
    category: 'Hill Stations',
    description: 'A charming lake town set in a steep valley around the eye-shaped Naini Lake, surrounded by green hills, temples, and viewpoints.',
    shortDescription: 'Picturesque lake town featuring Naini Lake boating & Snow View point.',
    images: [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Naini Lake', 'Naina Devi Temple', 'Snow View Point', 'Tiffin Top', 'Eco Cave Gardens'],
    thingsToDo: ['Boating in Naini Lake', 'Aerial ropeway to Snow View', 'Horse riding up to Tiffin Top'],
    bestTimeToVisit: 'March to June & October to February',
    recommendedDuration: '3 Days / 2 Nights',
    averageBudget: 10500,
    transportation: 'Kathgodam Railway Station (34 km), Pantnagar Airport (70 km), buses',
    localFood: ['Baal Mithai', 'Aloo ke Gutke', 'Ras Sweets', 'Local Trout'],
    shopping: ['Mall Road', 'Bhotia Market', 'Handmade decorative candles'],
    travelTips: ['Try colorful handmade candles which are Nainital’s specialty'],
    safetyTips: ['Follow boating safety instructions and wear life jackets'],
    latitude: 29.3919,
    longitude: 79.4542,
    rating: 4.7,
    featured: false
  },
  {
    name: 'Goa',
    country: 'India',
    state: 'Goa',
    city: 'Panaji',
    category: 'Beaches',
    description: 'India’s beach capital blending Portuguese heritage, golden beaches, vibrant shacks, thrilling water sports, and electrifying nightlife.',
    shortDescription: 'India’s ultimate sun, sand, sea, spice plantations & nightlife haven.',
    images: [
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Baga Beach', 'Calangute Beach', 'Fort Aguada', 'Dudsagar Waterfalls', 'Basilica of Bom Jesus'],
    thingsToDo: ['Scuba diving & parasailing', 'Mandovi river sunset cruise', 'Explore UNESCO Portuguese churches', 'Party at beach shacks'],
    bestTimeToVisit: 'November to February',
    recommendedDuration: '4 Days / 3 Nights',
    averageBudget: 18000,
    transportation: 'Dabolim Airport / MOPA Airport, Madgaon / Thivim Railway, rented scooters',
    localFood: ['Goan Fish Curry Rice', 'Bebinca', 'Pork Vindaloo', 'Prawn Balchao', 'Feni'],
    shopping: ['Anjuna Flea Market', 'Panjim Market', 'Cashews', 'Spices', 'Handmade artifacts'],
    travelTips: ['Rent a scooter or car for convenient internal beach hopping'],
    safetyTips: ['Do not swim in designated high-tide red flag zones'],
    latitude: 15.2993,
    longitude: 74.1240,
    rating: 4.9,
    featured: true
  },
  {
    name: 'Mumbai',
    country: 'India',
    state: 'Maharashtra',
    city: 'Mumbai',
    category: 'Historical',
    description: 'The City of Dreams, financial capital, home to Bollywood, grand Victorian architecture, Marine Drive skyline, and coastal sea breeze.',
    shortDescription: 'The City of Dreams featuring Gateway of India, Marine Drive & Bollywood.',
    images: [
      'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Gateway of India', 'Marine Drive', 'Elephanta Caves', 'Chhatrapati Shivaji Terminus', 'Juhu Beach'],
    thingsToDo: ['Evening stroll along Marine Drive (Queen’s Necklace)', 'Ferry to Elephanta Caves', 'Street food tour at Chowpatty'],
    bestTimeToVisit: 'November to February',
    recommendedDuration: '3 Days / 2 Nights',
    averageBudget: 16000,
    transportation: 'Chhatrapati Shivaji Maharaj International Airport, Mumbai Local Trains, Cabs',
    localFood: ['Vada Pav', 'Pav Bhaji', 'Bombay Sandwich', 'Bhel Puri', 'Bombil Fry'],
    shopping: ['Colaba Causeway', 'Linking Road', 'Crawford Market'],
    travelTips: ['Travel local trains outside rush hours (8-11 AM & 5-8 PM)'],
    safetyTips: ['Be cautious during heavy monsoon sea swells'],
    latitude: 18.9220,
    longitude: 72.8347,
    rating: 4.8,
    featured: false
  },
  {
    name: 'Udaipur',
    country: 'India',
    state: 'Rajasthan',
    city: 'Udaipur',
    category: 'Historical',
    description: 'The City of Lakes and Venice of the East, famed for romantic marble palaces overlooking Lake Pichola, royal gardens, and heritage havelis.',
    shortDescription: 'The romantic City of Lakes featuring majestic City Palace & Pichola boat rides.',
    images: [
      'https://images.unsplash.com/photo-1615836245337-f5b9b2303f1c?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['City Palace', 'Lake Pichola', 'Jag Mandir', 'Saheliyon-ki-Bari', 'Monsoon Palace (Sajjangarh)'],
    thingsToDo: ['Sunset boat cruise on Lake Pichola', 'Dharohar folk dance show at Bagore Ki Haveli', 'Heritage rooftop dining'],
    bestTimeToVisit: 'October to March',
    recommendedDuration: '3 Days / 2 Nights',
    averageBudget: 14000,
    transportation: 'Maharana Pratap Airport, Udaipur City Railway Station, taxis',
    localFood: ['Dal Baati Churma', 'Gatte Ki Sabzi', 'Kachori', 'Kulhad Coffee'],
    shopping: ['Hathi Pol Market', 'Bada Bazaar', 'Miniature paintings', 'Leather bags'],
    travelTips: ['Book Bagore Ki Haveli folk show tickets early in the afternoon'],
    safetyTips: ['Verify taxi fares beforehand'],
    latitude: 24.5854,
    longitude: 73.7125,
    rating: 4.9,
    featured: true
  },
  {
    name: 'Jaisalmer',
    country: 'India',
    state: 'Rajasthan',
    city: 'Jaisalmer',
    category: 'Historical',
    description: 'The Golden City rising out of the Thar Desert, distinguished by its yellow sandstone living fort, intricate carved havelis, and desert glamping.',
    shortDescription: 'The Golden City of Thar Desert, living fort & starry desert camping.',
    images: [
      'https://images.unsplash.com/photo-1576487248805-cf45f6bcc67f?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Jaisalmer Fort', 'Patwon Ki Haveli', 'Sam Sand Dunes', 'Gadisar Lake', 'Bada Bagh'],
    thingsToDo: ['Camel safari in Sam Sand Dunes', 'Overnight luxury desert tent camping', 'Rajasthani Kalbelia dance performance'],
    bestTimeToVisit: 'October to March',
    recommendedDuration: '3 Days / 2 Nights',
    averageBudget: 13000,
    transportation: 'Jaisalmer Airport, Jaisalmer Railway Station, desert taxis',
    localFood: ['Ker Sangri', 'Laal Maas', 'Ghevar', 'Makhaniya Lassi'],
    shopping: ['Sadari Bazaar', 'Leather crafts', 'Sandstone souvenirs', 'Mirrored textiles'],
    travelTips: ['Stay overnight at a desert camp to enjoy folk music & stargazing'],
    safetyTips: ['Stay hydrated while on desert safaris'],
    latitude: 26.9157,
    longitude: 70.9083,
    rating: 4.8,
    featured: false
  },
  {
    name: 'Jodhpur',
    country: 'India',
    state: 'Rajasthan',
    city: 'Jodhpur',
    category: 'Historical',
    description: 'The Blue City dominated by the imposing Mehrangarh Fort towering over a maze of vibrant blue houses, royal cenotaphs, and bazaars.',
    shortDescription: 'The Blue City featuring mighty Mehrangarh Fort & Umaid Bhawan Palace.',
    images: [
      'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Mehrangarh Fort', 'Jaswant Thada', 'Umaid Bhawan Palace', 'Clock Tower & Sardar Market'],
    thingsToDo: ['Zip-lining (Flying Fox) at Mehrangarh Fort', 'Blue city heritage alley walk', 'Taste Makhaniya Lassi'],
    bestTimeToVisit: 'October to March',
    recommendedDuration: '2 Days / 2 Nights',
    averageBudget: 11000,
    transportation: 'Jodhpur Airport, Jodhpur Junction railway, buses',
    localFood: ['Mirchi Bada', 'Mawa Kachori', 'Pyaaz Kachori', 'Dal Baati'],
    shopping: ['Clock Tower Market', 'Handicrafts', 'Spices', 'Mojris (shoes)'],
    travelTips: ['Use audio guides at Mehrangarh Fort for rich historical insights'],
    safetyTips: ['Watch your footing on steep fort cobblestones'],
    latitude: 26.2389,
    longitude: 73.0243,
    rating: 4.7,
    featured: false
  },
  {
    name: 'Amritsar',
    country: 'India',
    state: 'Punjab',
    city: 'Amritsar',
    category: 'Religious',
    description: 'Spiritual and cultural center of Sikhism, world famous for the glittering Golden Temple, Langar community kitchen, and Wagah Border ceremony.',
    shortDescription: 'Spiritual Sikh center featuring Golden Temple & Wagah Border patriotic ceremony.',
    images: [
      'https://images.unsplash.com/photo-1588096344316-f71c89074957?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Golden Temple (Sri Harmandir Sahib)', 'Wagah Border', 'Jallianwala Bagh', 'Partition Museum'],
    thingsToDo: ['Volunteer or dine at Golden Temple Langar', 'Witness Wagah Border Beating Retreat', 'Eat authentic Amritsari Kulcha'],
    bestTimeToVisit: 'October to March',
    recommendedDuration: '2 Days / 1 Night',
    averageBudget: 8500,
    transportation: 'Sri Guru Ram Dass Jee International Airport, Amritsar Junction, auto rickshaws',
    localFood: ['Amritsari Kulcha with Chole', 'Lassi', 'Butter Chicken at Beera', 'Pinni'],
    shopping: ['Hall Bazaar', 'Guru Bazaar', 'Phulkari dupattas', 'Punjabi Juttis'],
    travelTips: ['Cover your head and remove shoes before entering the Golden Temple complex'],
    safetyTips: ['Reach Wagah Border by 3:30 PM to secure stadium seating'],
    latitude: 31.6200,
    longitude: 74.8765,
    rating: 4.9,
    featured: true
  },
  {
    name: 'Srinagar',
    country: 'India',
    state: 'Jammu & Kashmir',
    city: 'Srinagar',
    category: 'Hill Stations',
    description: 'Paradise on Earth set around romantic Dal Lake with wooden houseboats, vibrant Shikara rides, Mughal gardens, and snow-topped mountain peaks.',
    shortDescription: 'Paradise on Earth featuring Dal Lake Shikaras, houseboats & Mughal Gardens.',
    images: [
      'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Dal Lake', 'Shalimar Bagh', 'Nishat Bagh', 'Shankaracharya Temple', 'Tulip Garden'],
    thingsToDo: ['Stay in a traditional carved wooden houseboat', 'Shikara ride to floating vegetable market', 'Taste authentic Kashmiri Kahwa'],
    bestTimeToVisit: 'April to October (Tulip season in April, Snow in Dec-Feb)',
    recommendedDuration: '4 Days / 3 Nights',
    averageBudget: 20000,
    transportation: 'Sheikh ul-Alam International Airport Srinagar, prepaid taxis',
    localFood: ['Wazwan', 'Rogan Josh', 'Kashmiri Kahwa tea', 'Modur Pulav'],
    shopping: ['Lal Chowk', 'Pashmina shawls', 'Hand-knotted carpets', 'Walnut wood carvings'],
    travelTips: ['Negotiate Shikara rates according to official tourism department board rates'],
    safetyTips: ['Follow local authority advisory guidelines'],
    latitude: 34.0837,
    longitude: 74.7973,
    rating: 4.9,
    featured: true
  },
  {
    name: 'Leh',
    country: 'India',
    state: 'Ladakh',
    city: 'Leh',
    category: 'Adventure',
    description: 'Land of High Passes featuring stark mountain landscapes, turquoise high-altitude lakes like Pangong Tso, Buddhist monasteries, and biking tracks.',
    shortDescription: 'Land of High Passes featuring Pangong Tso, Nubra Valley & Magnetic Hill.',
    images: [
      'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Pangong Tso Lake', 'Nubra Valley', 'Magnetic Hill', 'Thiksey Monastery', 'Khardung La Pass'],
    thingsToDo: ['Double-humped camel ride in Hunder sand dunes', 'Biking across Khardung La', 'Stargazing in Hanle'],
    bestTimeToVisit: 'May to September',
    recommendedDuration: '6 Days / 5 Nights',
    averageBudget: 28000,
    transportation: 'Kushok Bakula Rimpochee Airport Leh, Manali-Leh / Srinagar-Leh Highway',
    localFood: ['Thukpa', 'Momos', 'Butter Tea (Gur Gur Chai)', 'Skyu'],
    shopping: ['Leh Main Bazaar', 'Prayer wheels', 'Silver jewelry', 'Ladakhi handicrafts'],
    travelTips: ['Mandatory 24-48 hours acclimatization upon landing in Leh to prevent altitude sickness'],
    safetyTips: ['Carry oxygen cylinders on high passes like Khardung La & Pangong'],
    latitude: 34.1526,
    longitude: 77.5771,
    rating: 4.9,
    featured: true
  },
  {
    name: 'Darjeeling',
    country: 'India',
    state: 'West Bengal',
    city: 'Darjeeling',
    category: 'Hill Stations',
    description: 'Queen of the Hills in North East India, famous for lush green tea estates, majestic views of Mt. Kanchenjunga, and the heritage Toy Train.',
    shortDescription: 'Tea garden capital boasting Kanchenjunga sunrise views & Himalayan Toy Train.',
    images: [
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Tiger Hill', 'Batasia Loop', 'Darjeeling Himalayan Railway', 'Happy Valley Tea Estate', 'Peace Pagoda'],
    thingsToDo: ['Watch golden sunrise over Mt. Kanchenjunga at Tiger Hill', 'Sip fresh first-flush Darjeeling tea', 'Joyride on UNESCO Toy Train'],
    bestTimeToVisit: 'March to May & October to December',
    recommendedDuration: '3 Days / 2 Nights',
    averageBudget: 13500,
    transportation: 'Bagdogra Airport (70 km), New Jalpaiguri Railway Station (NJP 75 km), shared jeeps',
    localFood: ['Momos', 'Thukpa', 'Churpee', 'Darjeeling Tea'],
    shopping: ['Chowrasta Mall', 'Pashmicas', 'Handmade tea packs', 'Tibetan masks'],
    travelTips: ['Leave hotel by 3:30 AM to catch the sunrise at Tiger Hill'],
    safetyTips: ['Roads can be winding and slippery during monsoon rains'],
    latitude: 27.0410,
    longitude: 88.2663,
    rating: 4.8,
    featured: false
  },
  {
    name: 'Ooty',
    country: 'India',
    state: 'Tamil Nadu',
    city: 'Ooty',
    category: 'Hill Stations',
    description: 'The Queen of Nilgiris featuring rolling tea plantations, eucalyptus forests, botanical gardens, and the Nilgiri Mountain Railway.',
    shortDescription: 'Queen of Nilgiris with misty tea estates, botanical garden & Toy Train.',
    images: [
      'https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Ooty Lake', 'Botanical Gardens', 'Doddabetta Peak', 'Rose Garden', 'Nilgiri Toy Train'],
    thingsToDo: ['Boating in Ooty Lake', 'Ride the Nilgiri Mountain Railway to Coonoor', 'Taste homemade chocolates'],
    bestTimeToVisit: 'October to June',
    recommendedDuration: '3 Days / 2 Nights',
    averageBudget: 12000,
    transportation: 'Coimbatore International Airport (88 km), Mettupalayam Railway Station, buses',
    localFood: ['Homemade Chocolates', 'Nilgiri Tea', 'South Indian Meals', 'Fresh Bakery Cakes'],
    shopping: ['Commercial Road', 'Homemade chocolates', 'Eucalyptus oil', 'Spices'],
    travelTips: ['Nilgiri Toy Train seats get sold out weeks ahead, book on IRCTC in advance'],
    safetyTips: ['Drive carefully along the 36 hairpin bends from Masinagudi'],
    latitude: 11.4102,
    longitude: 76.6950,
    rating: 4.7,
    featured: false
  },
  {
    name: 'Munnar',
    country: 'India',
    state: 'Kerala',
    city: 'Munnar',
    category: 'Hill Stations',
    description: 'An idyllic hill station in God’s Own Country, famed for sprawling emerald tea gardens, misty hills, waterfalls, and endangered Nilgiri Tahr.',
    shortDescription: 'Kerala’s emerald tea garden paradise with misty valleys & waterfalls.',
    images: [
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Tea Museum', 'Eravikulam National Park', 'Mattupetty Dam', 'Anamudi Peak', 'Top Station'],
    thingsToDo: ['Tea plantation walking tour', 'Spot Nilgiri Tahr at Rajamalai', 'Boating at Mattupetty lake', 'Elephant safari'],
    bestTimeToVisit: 'September to May',
    recommendedDuration: '3 Days / 2 Nights',
    averageBudget: 14000,
    transportation: 'Cochin International Airport (110 km), Aluva Railway Station (110 km), taxis',
    localFood: ['Kerala Sadhya', 'Appam with Stew', 'Malabar Parotta', 'Cardamom Tea'],
    shopping: ['Munnar Town Market', 'Fresh Tea Leaves', 'Spices (Cardamom, Cloves)', 'Essential Oils'],
    travelTips: ['Eravikulam National Park is closed during Nilgiri Tahr calving season (Feb-March)'],
    safetyTips: ['Beware of fog reduce visibility during afternoon mountain drives'],
    latitude: 10.0889,
    longitude: 77.0595,
    rating: 4.9,
    featured: true
  },
  {
    name: 'Kochi',
    country: 'India',
    state: 'Kerala',
    city: 'Kochi',
    category: 'Historical',
    description: 'A vibrant port city blending Chinese net fishing heritage, Portuguese colonial bungalows, Jewish synagogues, and Kerala backwater gateways.',
    shortDescription: 'Queen of the Arabian Sea featuring Chinese fishing nets & Fort Kochi art.',
    images: [
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Chinese Fishing Nets', 'Fort Kochi', 'Mattancherry Palace', 'Paradesi Synagogue', 'Kathakali Centre'],
    thingsToDo: ['Watch Kathakali dance performance', 'Heritage walk in Fort Kochi', 'Backwater day cruise'],
    bestTimeToVisit: 'October to March',
    recommendedDuration: '2 Days / 2 Nights',
    averageBudget: 11000,
    transportation: 'Cochin International Airport, Ernakulam Junction, Water Metro',
    localFood: ['Kerala Fish Curry', 'Karimeen Pollichathu', 'Banana Fritters (Pazham Pori)'],
    shopping: ['Jew Town', 'Antiques', 'Spices', 'Handloom Sarees'],
    travelTips: ['Experience Kochi Water Metro for scenic, cheap harbor transport'],
    safetyTips: ['Carry sunscreen and sun hats during humid daytime heritage walks'],
    latitude: 9.9312,
    longitude: 76.2673,
    rating: 4.7,
    featured: false
  },
  {
    name: 'Andaman',
    country: 'India',
    state: 'Andaman & Nicobar Islands',
    city: 'Port Blair',
    category: 'Beaches',
    description: 'Tropical island paradise with powder-white beaches, pristine turquoise coral reefs, historical Cellular Jail, and world-class scuba diving.',
    shortDescription: 'Tropical paradise featuring Radhanagar Beach, Cellular Jail & scuba diving.',
    images: [
      'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Radhanagar Beach (Havelock)', 'Cellular Jail', 'Elephant Beach', 'Neil Island', 'Baratang Lime Caves'],
    thingsToDo: ['Scuba diving & sea walking in Havelock', 'Cellular Jail light & sound show', 'Sunset at Chidiyatapu'],
    bestTimeToVisit: 'October to May',
    recommendedDuration: '5 Days / 4 Nights',
    averageBudget: 32000,
    transportation: 'Veer Savarkar International Airport Port Blair, inter-island catamarans (Makruzz/Green Ocean)',
    localFood: ['Fresh Seafood Platter', 'Lobster Fry', 'Coconut Water', 'South Indian Thali'],
    shopping: ['Aberdeen Bazaar', 'Pearl jewelry', 'Shell handicrafts', 'Wooden artifacts'],
    travelTips: ['Book inter-island ferry tickets to Havelock & Neil well in advance'],
    safetyTips: ['Do not touch coral reefs while snorkeling to protect marine ecosystem'],
    latitude: 11.6233,
    longitude: 92.7265,
    rating: 4.9,
    featured: true
  },
  {
    name: 'Pondicherry',
    country: 'India',
    state: 'Puducherry',
    city: 'Pondicherry',
    category: 'Beaches',
    description: 'French Riviera of the East, famed for mustard-yellow French Quarter villas, serene rock beach promenades, Auroville universal city, and cozy French bakeries.',
    shortDescription: 'French Riviera of the East with White Town villas, Auroville & Rock Beach.',
    images: [
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Promenade Beach (Rock Beach)', 'Auroville & Matrimandir', 'Sri Aurobindo Ashram', 'Paradise Beach', 'French Quarter (White Town)'],
    thingsToDo: ['Bicycle tour through White Town', 'Meditation at Auroville Matrimandir viewpoint', 'French cafe hopping'],
    bestTimeToVisit: 'October to March',
    recommendedDuration: '3 Days / 2 Nights',
    averageBudget: 11500,
    transportation: 'Chennai International Airport (150 km), Pondicherry Railway Station, buses',
    localFood: ['Croissants & Baguettes', 'French Crepes', 'Ratatouille', 'South Indian Seafood Curry'],
    shopping: ['Mission Street', 'Auroville handmade soaps & candles', 'Leather goods', 'Pottery'],
    travelTips: ['Obtain Auroville Matrimandir inner chamber pass a day in advance at visitors center'],
    safetyTips: ['Rock beach promenade is pedestrian only in the evening'],
    latitude: 11.9416,
    longitude: 79.8083,
    rating: 4.8,
    featured: false
  },
  {
    name: 'Hyderabad',
    country: 'India',
    state: 'Telangana',
    city: 'Hyderabad',
    category: 'Historical',
    description: 'City of Pearls and Nizam heritage, famous for the iconic Charminar, massive Golconda Fort, Ramoji Film City, and mouthwatering Hyderabadi Biryani.',
    shortDescription: 'City of Pearls famous for Charminar, Golconda Fort & authentic Biryani.',
    images: [
      'https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Charminar', 'Golconda Fort', 'Ramoji Film City', 'Chowmahalla Palace', 'Hussain Sagar Lake'],
    thingsToDo: ['Sound & light show at Golconda Fort', 'Full day excursion to Ramoji Film City', 'Feast on Hyderabadi Dum Biryani'],
    bestTimeToVisit: 'October to March',
    recommendedDuration: '3 Days / 2 Nights',
    averageBudget: 12000,
    transportation: 'Rajiv Gandhi International Airport, Secunderabad / Hyderabad Deccan Railway, Metro',
    localFood: ['Hyderabadi Dum Biryani', 'Haleem', 'Double Ka Meetha', 'Irani Chai & Osmania Biscuits'],
    shopping: ['Laad Bazaar (Bangle Market)', 'Abids', 'Pearls & Silver Jewelry'],
    travelTips: ['Try authentic Irani Chai at Nimrah Cafe right in front of Charminar'],
    safetyTips: ['Keep bags secure while navigating busy Laad Bazaar streets'],
    latitude: 17.3850,
    longitude: 78.4867,
    rating: 4.7,
    featured: false
  },
  {
    name: 'Bengaluru',
    country: 'India',
    state: 'Karnataka',
    city: 'Bengaluru',
    category: 'Adventure',
    description: 'India’s Silicon Valley and Garden City, combining lush botanical gardens, royal palaces, thriving microbreweries, and pleasant weather year-round.',
    shortDescription: 'Garden City and tech capital filled with botanical parks & vibrant microbreweries.',
    images: [
      'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Lalbagh Botanical Garden', 'Bangalore Palace', 'Cubbon Park', 'ISKCON Temple', 'Bannerghatta National Park'],
    thingsToDo: ['Morning walk at Lalbagh Glasshouse', 'Craft beer tasting at Indiranagar breweries', 'Day safari at Bannerghatta'],
    bestTimeToVisit: 'October to February (Pleasant year-round)',
    recommendedDuration: '2 Days / 2 Nights',
    averageBudget: 13000,
    transportation: 'Kempegowda International Airport, Namma Metro, BMTC Volvo buses, cabs',
    localFood: ['Masse Dosa at CTR', 'Filter Coffee', 'Bisi Bele Bath', 'Rava Idli'],
    shopping: ['Commercial Street', 'Brigade Road', 'Chikpet Silk Sarees'],
    travelTips: ['Namma Metro is the fastest way to avoid city traffic jams'],
    safetyTips: ['Plan airport transfers considering peak hour traffic'],
    latitude: 12.9716,
    longitude: 77.5946,
    rating: 4.6,
    featured: false
  },
  {
    name: 'Kolkata',
    country: 'India',
    state: 'West Bengal',
    city: 'Kolkata',
    category: 'Historical',
    description: 'The City of Joy and cultural capital of India, distinguished by grand British colonial architecture, iconic Howrah Bridge, yellow taxis, tramways, and legendary sweets.',
    shortDescription: 'City of Joy showcasing Victoria Memorial, Howrah Bridge & sweet delicacies.',
    images: [
      'https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&q=80&w=1000'
    ],
    attractions: ['Victoria Memorial', 'Howrah Bridge', 'Dakshineswar Kali Temple', 'Indian Museum', 'Park Street'],
    thingsToDo: ['Ride vintage yellow taxi & Kolkata tram', 'Sunset ferry on Hooghly river', 'Indulge in authentic Bengali sweets'],
    bestTimeToVisit: 'October to March (Durga Puja in Oct is spectacular)',
    recommendedDuration: '3 Days / 2 Nights',
    averageBudget: 10000,
    transportation: 'Netaji Subhash Chandra Bose International Airport, Howrah / Sealdah Railway, Kolkata Metro',
    localFood: ['Rosogolla', 'Mishti Doi', 'Kolkata Kathi Roll', 'Fish Kabiraji', 'Sondesh'],
    shopping: ['New Market', 'Gariahat', 'College Street (Book market)', 'Terracotta craft'],
    travelTips: ['Visit during Durga Puja to see elaborate art pandals across the city'],
    safetyTips: ['Negotiate taxi fares or request meter usage'],
    latitude: 22.5726,
    longitude: 88.3639,
    rating: 4.8,
    featured: true
  }
];

const packagesData = [
  {
    name: 'Agra Heritage Tour',
    duration: '2 Days / 1 Night',
    durationDays: 2,
    price: 6999,
    discountPrice: 5499,
    hotel: 'Heritage Mughal Palace Resort (4 Star)',
    transportation: 'Private AC Sedan Car',
    meals: 'Breakfast & Dinner Included',
    activities: ['Taj Mahal Guided Tour', 'Agra Fort Walk', 'Sunset at Mehtab Bagh'],
    includedServices: ['Hotel Stay', 'AC Transport', 'Monument Entry Tickets', 'Tour Guide'],
    excludedServices: ['Personal Expenses', 'Flight/Train tickets to Agra'],
    category: 'Historical',
    featured: true,
    rating: 4.9,
    availableSeats: 12,
    images: ['https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=800'],
    itinerary: [
      { day: 1, title: 'Arrival & Agra Fort Exploration', description: 'Pick up from Agra station/hotel, check-in, and visit Agra Fort followed by Mehtab Bagh sunset.', activities: ['Check-in', 'Agra Fort Guided Visit', 'Sunset at Mehtab Bagh'] },
      { day: 2, title: 'Taj Mahal Sunrise & Departure', description: 'Early morning sunrise visit to Taj Mahal, Marble workshop visit, and departure.', activities: ['Taj Mahal Sunrise View', 'Marble Handcraft Workshop', 'Drop off'] }
    ]
  },
  {
    name: 'Rajasthan Royal Golden Triangle',
    duration: '6 Days / 5 Nights',
    durationDays: 6,
    price: 24999,
    discountPrice: 19999,
    hotel: 'Royal Heritage Havelis (4 Star)',
    transportation: 'Private AC SUV Car',
    meals: 'Daily Breakfast',
    activities: ['Amber Fort Jeep Safari', 'Taj Mahal Tour', 'City Palace Visit', 'Chokhi Dhani Dinner'],
    includedServices: ['5 Nights Hotel Stay', 'Private Transport', 'All Monument Permits', 'Daily Breakfast'],
    excludedServices: ['Airfare', 'Lunch', 'Tips'],
    category: 'Historical',
    featured: true,
    rating: 4.9,
    availableSeats: 15,
    images: ['https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&q=80&w=800'],
    itinerary: [
      { day: 1, title: 'Delhi Arrival & Sightseeing', description: 'Explore Qutub Minar, India Gate & Lotus Temple.', activities: ['Delhi Monument Tour', 'Hotel Check-in'] },
      { day: 2, title: 'Delhi to Agra Drive', description: 'Drive to Agra via Yamuna Expressway. Visit Agra Fort.', activities: ['Drive to Agra', 'Agra Fort Tour'] },
      { day: 3, title: 'Taj Mahal & Drive to Jaipur', description: 'Sunrise Taj Mahal visit, drive to Jaipur visiting Fatehpur Sikri enroute.', activities: ['Taj Mahal Sunrise', 'Fatehpur Sikri', 'Jaipur Check-in'] },
      { day: 4, title: 'Jaipur Forts & Palaces', description: 'Full day sightseeing of Amber Fort, Hawa Mahal & City Palace.', activities: ['Amber Fort Jeep Safari', 'Hawa Mahal Photo Op'] },
      { day: 5, title: 'Jaipur Cultural Excursion', description: 'Visit Jantar Mantar, local bazaars, and traditional evening feast.', activities: ['Johari Bazaar Shopping', 'Chokhi Dhani Dinner'] },
      { day: 6, title: 'Return to Delhi', description: 'Breakfast and drive back to Delhi airport/station for departure.', activities: ['Return journey', 'Departure'] }
    ]
  },
  {
    name: 'Manali Snow & Adventure Vacation',
    duration: '5 Days / 4 Nights',
    durationDays: 5,
    price: 16999,
    discountPrice: 13999,
    hotel: 'Mountain View Valley Resort (4 Star)',
    transportation: 'Volvo AC Bus + Local SUV',
    meals: 'Breakfast & Dinner Included',
    activities: ['Solang Valley Skiing/Paragliding', 'Atal Tunnel Drive', 'Hadimba Temple Visit', 'Jogini Waterfall Trek'],
    includedServices: ['Volvo Bus Tickets', 'Resort Stay', 'Sightseeing SUV', 'Buffet Meals'],
    excludedServices: ['Adventure sports fees', 'Rohtang Pass permit fee'],
    category: 'Hill Stations',
    featured: true,
    rating: 4.8,
    availableSeats: 10,
    images: ['https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80&w=800'],
    itinerary: [
      { day: 1, title: 'Overnight Journey to Manali', description: 'Board evening Volvo AC bus from Delhi/Chandigarh.', activities: ['Overnight Volvo travel'] },
      { day: 2, title: 'Manali Arrival & Local Sightseeing', description: 'Check in resort, rest, visit Hadimba Temple & Mall Road.', activities: ['Resort Check-in', 'Hadimba Temple', 'Mall Road'] },
      { day: 3, title: 'Solang Valley & Atal Tunnel', description: 'Excursion to Solang Valley for snow sports and drive through Atal Tunnel.', activities: ['Paragliding', 'Snow Activities', 'Atal Tunnel'] },
      { day: 4, title: 'Naggar Castle & Kullu Rafting', description: 'Visit Naggar Castle and enjoy river rafting in Kullu valley.', activities: ['Naggar Castle', 'Kullu Rafting'] },
      { day: 5, title: 'Shopping & Return Journey', description: 'Morning cafe hopping in Old Manali and board evening return Volvo.', activities: ['Old Manali Cafes', 'Return Bus'] }
    ]
  },
  {
    name: 'Goa Sun, Beach & Party Holiday',
    duration: '4 Days / 3 Nights',
    durationDays: 4,
    price: 15999,
    discountPrice: 12999,
    hotel: 'Beachfront Palms Resort & Spa (4 Star)',
    transportation: 'Private Scooter / Car rental included',
    meals: 'Daily Buffet Breakfast',
    activities: ['Water Sports at Baga Beach', 'Dudhsagar Waterfall Jeep Tour', 'Mandovi River Cruise', 'Fort Aguada Visit'],
    includedServices: ['Beachfront Stay', 'Scooter Rental with Fuel', 'Sunset Cruise Ticket', 'Breakfast'],
    excludedServices: ['Flight tickets', 'Personal drinks'],
    category: 'Beaches',
    featured: true,
    rating: 4.9,
    availableSeats: 20,
    images: ['https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&q=80&w=800'],
    itinerary: [
      { day: 1, title: 'Goa Arrival & Sunset Beach Chill', description: 'Pick up from airport/railway station, check-in resort, rest and evening at Baga beach shack.', activities: ['Resort Check-in', 'Baga Beach Shack Dinner'] },
      { day: 2, title: 'North Goa Beaches & Water Sports', description: 'Parasailing, jet ski at Calangute, visit Fort Aguada & Anjuna sunset.', activities: ['Water Sports', 'Fort Aguada', 'Anjuna Sunset'] },
      { day: 3, title: 'Dudhsagar Waterfall & Mandovi Cruise', description: 'Day excursion to Dudhsagar Waterfalls & evening Mandovi river dance cruise.', activities: ['Dudhsagar Jeep Safari', 'Mandovi Sunset Cruise'] },
      { day: 4, title: 'Old Goa Churches & Departure', description: 'Visit Basilica of Bom Jesus, shop souvenir spices, and airport drop.', activities: ['Old Goa Churches', 'Airport Drop'] }
    ]
  },
  {
    name: 'Kashmir Paradise & Houseboat Tour',
    duration: '6 Days / 5 Nights',
    durationDays: 6,
    price: 28999,
    discountPrice: 23999,
    hotel: 'Luxury Lake Houseboat & Gulmarg Resort',
    transportation: 'Private AC Tourist Taxi',
    meals: 'Breakfast & Dinner Included',
    activities: ['Dal Lake Shikara Ride', 'Gulmarg Gondola Ride', 'Pahalgam Valley Walk', 'Mughal Gardens Tour'],
    includedServices: ['Houseboat Stay', 'Gulmarg Resort', 'Shikara Ride', 'Private Car', 'Meals'],
    excludedServices: ['Airfare', 'Gondola Phase 2 ticket'],
    category: 'Hill Stations',
    featured: true,
    rating: 4.9,
    availableSeats: 8,
    images: ['https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&q=80&w=800'],
    itinerary: [
      { day: 1, title: 'Srinagar Arrival & Houseboat Stay', description: 'Pick up from Srinagar airport, check-in luxury houseboat, evening Shikara ride on Dal Lake.', activities: ['Houseboat Check-in', 'Shikara Ride'] },
      { day: 2, title: 'Srinagar Mughal Gardens', description: 'Visit Shalimar Bagh, Nishat Bagh, and Shankaracharya Temple.', activities: ['Mughal Gardens', 'Shankaracharya Temple'] },
      { day: 3, title: 'Gulmarg Gondola Excursion', description: 'Day trip to Gulmarg, ride Asia’s highest Gondola cable car.', activities: ['Gulmarg Valley', 'Gondola Ride'] },
      { day: 4, title: 'Pahalgam Valley of Shepherds', description: 'Drive to Pahalgam, visit Betaab Valley & Aru Valley.', activities: ['Drive to Pahalgam', 'Betaab Valley'] },
      { day: 5, title: 'Sonamarg Meadow of Gold', description: 'Excursion to Sonamarg, enjoy pony ride to Thajiwas Glacier.', activities: ['Sonamarg Glacier', 'Pony Ride'] },
      { day: 6, title: 'Departure', description: 'Breakfast on houseboat and transfer to Srinagar airport.', activities: ['Airport Drop'] }
    ]
  },
  {
    name: 'Varanasi Spiritual & Ganga Aarti Experience',
    duration: '3 Days / 2 Nights',
    durationDays: 3,
    price: 9999,
    discountPrice: 7999,
    hotel: 'Riverside Heritage Palace Hotel',
    transportation: 'Private AC Car',
    meals: 'Daily Breakfast',
    activities: ['Sunrise Ganga Boat Ride', 'Ganga Aarti VIP Boat Seating', 'Kashi Vishwanath Darshan', 'Sarnath Buddhist Tour'],
    includedServices: ['Hotel Stay', 'Private Boat', 'Temple Escort', 'Breakfast'],
    excludedServices: ['Train/Air tickets'],
    category: 'Religious',
    featured: false,
    rating: 4.9,
    availableSeats: 14,
    images: ['https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&q=80&w=800'],
    itinerary: [
      { day: 1, title: 'Arrival & Evening Ganga Aarti', description: 'Pick up from airport/station, check in hotel, evening boat view of Ganga Aarti at Dashashwamedh Ghat.', activities: ['Hotel Check-in', 'VIP Boat Aarti'] },
      { day: 2, title: 'Sunrise Ghats & Kashi Vishwanath', description: 'Early morning sunrise boat ride, visit Kashi Vishwanath temple corridor, afternoon Sarnath tour.', activities: ['Sunrise Boat Ride', 'Kashi Vishwanath', 'Sarnath'] },
      { day: 3, title: 'Banarasi Weavers & Departure', description: 'Visit traditional silk saree weaving village and drop at station.', activities: ['Silk Village Walk', 'Departure'] }
    ]
  },
  {
    name: 'Leh Ladakh Biking & Pangong Lake Expedition',
    duration: '7 Days / 6 Nights',
    durationDays: 7,
    price: 34999,
    discountPrice: 29999,
    hotel: 'Leh Boutique Hotel & Nubra/Pangong Luxury Camps',
    transportation: 'Royal Enfield 500cc Bike / SUV Option',
    meals: 'Breakfast & Dinner Included',
    activities: ['Khardung La Pass Ride', 'Pangong Tso Lake Camping', 'Nubra Valley Camel Ride', 'Magnetic Hill Test'],
    includedServices: ['Bike & Fuel / SUV', 'Camp Stays', 'Inner Line Permits', 'Oxygen Cylinder Backup'],
    excludedServices: ['Flight to Leh', 'Personal riding gear'],
    category: 'Adventure',
    featured: true,
    rating: 5.0,
    availableSeats: 6,
    images: ['https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&q=80&w=800'],
    itinerary: [
      { day: 1, title: 'Leh Arrival & Acclimatization', description: 'Rest all day in Leh hotel to acclimatize to high altitude.', activities: ['Acclimatization Rest'] },
      { day: 2, title: 'Leh Monasteries & Magnetic Hill', description: 'Test ride to Hall of Fame, Magnetic Hill & Sangam river confluence.', activities: ['Local Bike Test Ride', 'Sangam Confluence'] },
      { day: 3, title: 'Leh to Nubra Valley via Khardung La', description: 'Cross world famous Khardung La Pass (17,982 ft) down to Hunder sand dunes.', activities: ['Khardung La Pass', 'Hunder Camel Safari'] },
      { day: 4, title: 'Nubra to Pangong Tso Lake', description: 'Ride along Shyok river route to breathtaking turquoise Pangong Lake.', activities: ['Shyok Valley', 'Pangong Lake Camping'] },
      { day: 5, title: 'Pangong to Leh via Chang La', description: 'Sunrise at Pangong Lake and ride back to Leh across Chang La Pass.', activities: ['Pangong Sunrise', 'Chang La Pass'] },
      { day: 6, title: 'Leh Free Day & Shopping', description: 'Explore Leh main bazaar and souvenir shopping.', activities: ['Leh Market Shopping'] },
      { day: 7, title: 'Departure', description: 'Airport transfer for flight back home.', activities: ['Airport Drop'] }
    ]
  },
  {
    name: 'Kerala Backwaters & Tea Gardens Escape',
    duration: '5 Days / 4 Nights',
    durationDays: 5,
    price: 21999,
    discountPrice: 17999,
    hotel: 'Munnar Resort & Alleppey Deluxe Houseboat',
    transportation: 'Private AC Car',
    meals: 'All Meals on Houseboat, Breakfast elsewhere',
    activities: ['Alleppey Houseboat Cruise', 'Munnar Tea Plantation Tour', 'Eravikulam National Park Safari', 'Kathakali Show'],
    includedServices: ['Private Houseboat Cruise', 'Resort Stay', 'Private Car', 'All Entry Tickets'],
    excludedServices: ['Airfare to Kochi'],
    category: 'Hill Stations',
    featured: true,
    rating: 4.9,
    availableSeats: 10,
    images: ['https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=800'],
    itinerary: [
      { day: 1, title: 'Kochi Arrival & Drive to Munnar', description: 'Pick up at Kochi airport, scenic drive past Cheeyappara waterfalls to Munnar.', activities: ['Waterfalls View', 'Munnar Check-in'] },
      { day: 2, title: 'Munnar Tea Gardens & Wildlife', description: 'Visit Eravikulam National Park, Tea Museum and Mattupetty Dam.', activities: ['Tea Museum Tour', 'Mattupetty Boating'] },
      { day: 3, title: 'Munnar to Alleppey Houseboat', description: 'Drive to Alleppey, board traditional wooden houseboat for overnight backwater cruise.', activities: ['Houseboat Boarding', 'Sunset Backwater Cruise'] },
      { day: 4, title: 'Alleppey to Fort Kochi Heritage', description: 'Disembark houseboat, drive to Fort Kochi for Chinese fishing nets & Kathakali show.', activities: ['Chinese Fishing Nets', 'Kathakali Show'] },
      { day: 5, title: 'Kochi Departure', description: 'Souvenir shopping and transfer to Kochi airport.', activities: ['Airport Transfer'] }
    ]
  }
];

const hotelsData = [
  { name: 'Heritage Mughal Palace Resort', city: 'Agra', rating: 4.8, pricePerNight: 4500, amenities: ['Free WiFi', 'Swimming Pool', 'Spa', 'Restaurant', 'Taj View Rooftop'], image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800', address: 'Fatehabad Road, Agra' },
  { name: 'Amber Royal Palace Hotel', city: 'Jaipur', rating: 4.9, pricePerNight: 6200, amenities: ['Free WiFi', 'Heritage Courtyard', 'Swimming Pool', 'Rajasthani Restaurant'], image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800', address: 'Amer Road, Jaipur' },
  { name: 'Imperial Heights Grand Hotel', city: 'New Delhi', rating: 4.7, pricePerNight: 5500, amenities: ['Free WiFi', 'Fitness Center', 'Multi-cuisine Restaurant', 'Airport Shuttle'], image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&q=80&w=800', address: 'Connaught Place, New Delhi' },
  { name: 'Ganges Heritage Palace', city: 'Varanasi', rating: 4.9, pricePerNight: 4200, amenities: ['Free WiFi', 'River View Rooftop', 'Yoga Deck', 'Vegetarian Restaurant'], image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800', address: 'Assi Ghat, Varanasi' },
  { name: 'Mountain View Valley Resort', city: 'Manali', rating: 4.8, pricePerNight: 3800, amenities: ['Free WiFi', 'Fireplace Room', 'Mountain View Balcony', 'Game Room'], image: 'https://images.unsplash.com/photo-1593181629936-11c609b8db9b?auto=format&fit=crop&q=80&w=800', address: 'Log Huts Area, Old Manali' },
  { name: 'Beachfront Palms Resort & Spa', city: 'Goa', rating: 4.9, pricePerNight: 7500, amenities: ['Free WiFi', 'Private Beach Access', 'Infinity Pool', 'Beach Bar'], image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=800', address: 'Baga Beach Road, Goa' },
  { name: 'Royal Lake Pichola Palace', city: 'Udaipur', rating: 5.0, pricePerNight: 9500, amenities: ['Free WiFi', 'Lake View Suites', 'Infinity Pool', 'Boating Pier'], image: 'https://images.unsplash.com/photo-1615836245337-f5b9b2303f1c?auto=format&fit=crop&q=80&w=800', address: 'Hanuman Ghat, Udaipur' },
  { name: 'Golden Sand Desert Camp', city: 'Jaisalmer', rating: 4.8, pricePerNight: 5000, amenities: ['Free WiFi', 'Folk Dance Stage', 'Camel Safari', 'Luxury Swiss Tents'], image: 'https://images.unsplash.com/photo-1576487248805-cf45f6bcc67f?auto=format&fit=crop&q=80&w=800', address: 'Sam Sand Dunes, Jaisalmer' }
];

const blogsData = [
  {
    title: 'Top 10 Must-Visit Destination Places in India for 2026',
    slug: 'top-10-must-visit-destinations-india-2026',
    excerpt: 'Discover India’s breathtaking landscapes ranging from snow-covered Manali to royal Rajasthan and pristine Andaman beaches.',
    content: 'India offers an unparalleled variety of travel experiences. Whether you seek spiritual peace in Varanasi, high altitude adventure in Leh Ladakh, or sun-drenched relaxation in Goa, this guide outlines the top 10 recommended places to add to your bucket list for 2026.',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80&w=800',
    author: 'Arvind Kumar (Travel Expert)',
    category: 'Destination Guides',
    readTime: '6 min read'
  },
  {
    title: 'How to Plan a Budget Trip to Manali Under ₹15,000',
    slug: 'how-to-plan-budget-trip-to-manali',
    excerpt: 'Smart tips on Volvo bus bookings, budget homestays in Old Manali, and low-cost sightseeing spots.',
    content: 'Traveling to Manali does not have to break the bank. By booking Volvo buses from Delhi, opting for cozy Old Manali guesthouses, and eating at local dhabas, you can enjoy 4 glorious days for under ₹15,000.',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80&w=800',
    author: 'Sophia Chen',
    category: 'Budget Travel Tips',
    readTime: '5 min read'
  },
  {
    title: 'The Ultimate Guide to Varanasi Ganga Aarti and Ghats',
    slug: 'ultimate-guide-varanasi-ganga-aarti-ghats',
    excerpt: 'Everything you need to know about watching Ganga Aarti from boats, photographing Assi Ghat sunrise, and local food walks.',
    content: 'Varanasi is an emotional and spiritual experience. Learn the best boat points, timings for morning and evening rituals, and safety tips for exploring the narrow winding alleys.',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&q=80&w=800',
    author: 'Rajesh Sharma',
    category: 'Spiritual Travel',
    readTime: '7 min read'
  }
];

const seedDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/tour_travels_guide';
    await mongoose.connect(mongoUri);
    console.log('[Seed Script] Connected to MongoDB...');

    // Clear existing data
    await User.deleteMany({});
    await Destination.deleteMany({});
    await Package.deleteMany({});
    await Hotel.deleteMany({});
    await Blog.deleteMany({});
    await Category.deleteMany({});
    await Review.deleteMany({});
    await Booking.deleteMany({});

    console.log('[Seed Script] Existing collections cleared.');

    // 1. Seed Categories
    await Category.insertMany(categoriesData);
    console.log('[Seed Script] Categories seeded.');

    // 2. Seed Admin and Sample User
    const salt = await bcrypt.genSalt(10);
    const adminPassword = await bcrypt.hash('Admin@123456', salt);
    const userPassword = await bcrypt.hash('User@123456', salt);

    const adminUser = await User.create({
      name: 'System Admin',
      email: 'admin@tourguide.com',
      phone: '+91 9876543210',
      password: adminPassword,
      role: 'admin',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
    });

    const demoUser = await User.create({
      name: 'Rahul Verma',
      email: 'rahul@example.com',
      phone: '+91 9123456789',
      password: userPassword,
      role: 'user',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'
    });

    console.log('[Seed Script] Users seeded (Admin: admin@tourguide.com / Admin@123456).');

    // 3. Seed Destinations
    const insertedDestinations = await Destination.insertMany(destinationsData);
    console.log(`[Seed Script] ${insertedDestinations.length} Destinations seeded.`);

    // Map destination IDs
    const destMap = {};
    insertedDestinations.forEach(d => {
      destMap[d.name] = d._id;
    });

    // 4. Seed Packages with Destination Ref
    const packagesToInsert = packagesData.map(pkg => {
      const matchedDestId = destMap[pkg.name.split(' ')[0]] || insertedDestinations[0]._id;
      return {
        ...pkg,
        destination: matchedDestId,
        destinationName: pkg.name.split(' ')[0]
      };
    });
    const insertedPackages = await Package.insertMany(packagesToInsert);
    console.log(`[Seed Script] ${insertedPackages.length} Packages seeded.`);

    // 5. Seed Hotels
    const hotelsToInsert = hotelsData.map(h => ({
      ...h,
      destination: destMap[h.city] || insertedDestinations[0]._id,
      destinationName: h.city
    }));
    await Hotel.insertMany(hotelsToInsert);
    console.log('[Seed Script] Hotels seeded.');

    // 6. Seed Blogs
    await Blog.insertMany(blogsData);
    console.log('[Seed Script] Blogs seeded.');

    // 7. Seed Reviews
    const reviewsData = [];
    const sampleReviewsText = [
      'An absolute unforgettable journey! Highly recommended for families.',
      'Breathtaking scenery and top-notch hotel accommodations!',
      'Smooth travel booking experience and helpful tour guide.',
      'Superb value for money. Taj Mahal sunrise view was mesmerizing.',
      'Scuba diving in Havelock & clear blue water was a dream come true!'
    ];

    insertedDestinations.slice(0, 10).forEach((dest, idx) => {
      reviewsData.push({
        user: demoUser._id,
        userName: demoUser.name,
        userAvatar: demoUser.avatar,
        destination: dest._id,
        targetName: dest.name,
        rating: 5,
        reviewText: sampleReviewsText[idx % sampleReviewsText.length],
        approved: true
      });
    });
    await Review.insertMany(reviewsData);
    console.log('[Seed Script] Reviews seeded.');

    // 8. Seed Demo Booking
    await Booking.create({
      user: demoUser._id,
      package: insertedPackages[0]._id,
      destination: insertedDestinations[0]._id,
      packageName: insertedPackages[0].name,
      fullName: demoUser.name,
      email: demoUser.email,
      phone: demoUser.phone,
      numberOfTravelers: 2,
      travelDate: new Date(Date.now() + 86400000 * 15),
      totalAmount: insertedPackages[0].discountPrice * 2,
      bookingStatus: 'confirmed',
      paymentStatus: 'completed'
    });
    console.log('[Seed Script] Demo Booking seeded.');

    console.log('[Seed Script] COMPLETE! Database populated successfully.');
    if (require.main === module) {
      process.exit(0);
    }
  } catch (error) {
    console.error('[Seed Script Error]:', error);
    if (require.main === module) {
      process.exit(1);
    }
  }
};

if (require.main === module) {
  seedDB();
}

module.exports = seedDB;
