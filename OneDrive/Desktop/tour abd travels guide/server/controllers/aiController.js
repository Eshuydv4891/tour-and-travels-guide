const Destination = require('../models/Destination');
const Package = require('../models/Package');
const Hotel = require('../models/Hotel');

// Utility fallback generator when no API key is present or when LLM call is offline
const generateFallbackPlan = async ({ destination, duration = 3, budget = 15000, interests = 'General', travelers = 1 }) => {
  const durationNum = parseInt(duration) || 3;
  const budgetNum = parseInt(budget) || 15000;

  // Search Mongo for matching destination
  let matchedDest = null;
  if (destination) {
    matchedDest = await Destination.findOne({
      $or: [
        { name: new RegExp(destination, 'i') },
        { city: new RegExp(destination, 'i') },
        { state: new RegExp(destination, 'i') },
        { category: new RegExp(destination, 'i') }
      ]
    });
  }

  if (!matchedDest) {
    matchedDest = await Destination.findOne({ category: 'Hill Stations' }) || await Destination.findOne();
  }

  const destName = matchedDest ? matchedDest.name : (destination || 'India Explorer');
  const attractions = matchedDest && matchedDest.attractions.length > 0 ? matchedDest.attractions : ['Local City Highlights', 'Historical Monuments', 'Famous Local Markets'];
  const foodItems = matchedDest && matchedDest.localFood.length > 0 ? matchedDest.localFood : ['Regional Specialities', 'Street Food Delights'];

  const days = [];
  for (let i = 1; i <= durationNum; i++) {
    const act1 = attractions[(i - 1) % attractions.length] || 'Sightseeing & Photography';
    const act2 = attractions[(i) % attractions.length] || 'Local Cultural Walk & Shopping';
    days.push({
      day: i,
      title: `Day ${i}: Discovering ${destName} Highlights`,
      activities: [
        `Morning visit to ${act1} with guide tour`,
        `Enjoy authentic lunch featuring ${foodItems[i % foodItems.length] || 'local cuisine'}`,
        `Afternoon exploration of ${act2}`,
        `Evening relaxation and local market walk`
      ],
      estimatedCost: Math.round(budgetNum / durationNum)
    });
  }

  const nearbyHotels = matchedDest ? await Hotel.find({ destination: matchedDest._id }).limit(3) : [];

  return {
    destination: destName,
    duration: `${durationNum} Days / ${durationNum - 1 > 0 ? durationNum - 1 : 1} Nights`,
    estimatedBudget: `₹${budgetNum.toLocaleString('en-IN')} (Approx. for ${travelers} traveler${travelers > 1 ? 's' : ''})`,
    recommendedPlaces: matchedDest ? [matchedDest.name, ...attractions.slice(0, 3)] : [destName],
    hotels: nearbyHotels.length > 0 ? nearbyHotels.map(h => h.name) : ['Grand View Resort', 'Heritage Boutique Hotel'],
    activities: matchedDest ? matchedDest.thingsToDo : ['Sightseeing', 'Photography', 'Food Tour', 'Shopping'],
    itinerary: days,
    travelTips: matchedDest ? matchedDest.travelTips : [
      'Carry valid government ID proof',
      'Book entry tickets in advance during peak season',
      'Keep local currency cash for small vendors'
    ]
  };
};

// @desc Generate AI Travel Plan
// @route POST /api/ai/travel-plan
exports.generateTravelPlan = async (req, res, next) => {
  try {
    const { destination, duration, budget, interests, travelers } = req.body;

    const apiKey = process.env.LLM_API_KEY;

    if (apiKey && apiKey.trim() !== '') {
      try {
        const { GoogleGenerativeAI } = require('@google/generative-ai');
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        const prompt = `Act as an expert travel guide. Generate a JSON travel plan for destination "${destination || 'India'}", duration ${duration || 3} days, budget ₹${budget || 15000}, interests: "${interests || 'Culture'}", travelers: ${travelers || 1}. 
Return valid JSON with keys: "destination", "duration", "estimatedBudget", "recommendedPlaces" (array of strings), "hotels" (array of strings), "activities" (array of strings), "itinerary" (array of objects with day, title, activities array, estimatedCost number), "travelTips" (array of strings). Do NOT wrap in markdown codeblocks.`;

        const response = await model.generateContent(prompt);
        const rawText = response.response.text().replace(/```json/g, '').replace(/```/g, '').trim();
        const jsonPlan = JSON.parse(rawText);
        return res.json(jsonPlan);
      } catch (genAiError) {
        console.warn('LLM API call failed, switching to smart database engine:', genAiError.message);
      }
    }

    // Fallback engine
    const plan = await generateFallbackPlan({ destination, duration, budget, interests, travelers });
    res.json(plan);
  } catch (error) {
    next(error);
  }
};

// @desc AI Travel Chatbot
// @route POST /api/ai/chat
exports.chatWithAI = async (req, res, next) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ message: 'Message is required' });
    }

    const lower = message.toLowerCase();

    // Query destination database context
    const destinations = await Destination.find().limit(10);
    const destNames = destinations.map(d => d.name).join(', ');

    let reply = "";

    if (lower.includes('december') || lower.includes('winter')) {
      reply = "For travel in December/Winter, top recommendations in India include Manali & Shimla (for snow lovers), Goa (for beach parties & sun), Rajasthan - Jaipur & Udaipur (for pleasant royal heritage tours), and Kerala (for backwaters & soothing climate).";
    } else if (lower.includes('couple') || lower.includes('honeymoon')) {
      reply = "Best romantic destinations for couples: Manali (snowy mountain views), Udaipur (city of lakes & heritage palaces), Goa (sunset beaches), Kerala - Munnar (tea gardens & backwaters), and Andaman Islands.";
    } else if (lower.includes('hill station') || lower.includes('mountain')) {
      reply = "Popular hill stations include Manali, Shimla, Mussoorie, Nainital, Darjeeling, Ooty, and Munnar. They offer breathtaking vistas, cool weather, and adventure sports.";
    } else if (lower.includes('agra') || lower.includes('taj mahal')) {
      reply = "Agra is world-famous for the Taj Mahal, Agra Fort, Mehtab Bagh, and Fatehpur Sikri. A 2 Days / 1 Night trip with a budget of ₹5,000 - ₹8,000 per person is ideal!";
    } else if (lower.includes('manali')) {
      reply = "For Manali, 4 to 5 days are recommended to cover Solang Valley, Rohtang Pass, Hadimba Temple, and Old Manali. Estimated budget: ₹12,000 - ₹18,000 per person.";
    } else if (lower.includes('cheap') || lower.includes('budget')) {
      reply = "Budget-friendly top destinations include Varanasi, Rishikesh, Jaipur, Delhi, Haridwar, and Pushkar. Backpacking stays and local transport can keep expenses under ₹1,500/day!";
    } else {
      // Find matching destination in prompt
      const matched = destinations.find(d => lower.includes(d.name.toLowerCase()) || lower.includes(d.city.toLowerCase()));
      if (matched) {
        reply = `${matched.name} (${matched.state}) is a fantastic ${matched.category.toLowerCase()} destination! Highlights: ${matched.attractions.slice(0, 3).join(', ')}. Best time to visit: ${matched.bestTimeToVisit}. Recommended duration: ${matched.recommendedDuration}. Average budget: ₹${matched.averageBudget.toLocaleString('en-IN')}.`;
      } else {
        reply = `I can help you plan your dream trip to any of our 30+ destinations including ${destNames}. Ask me about best travel times, itineraries, budget estimates, or top attractions!`;
      }
    }

    res.json({ reply });
  } catch (error) {
    next(error);
  }
};
