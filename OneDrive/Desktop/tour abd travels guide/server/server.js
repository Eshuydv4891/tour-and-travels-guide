const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const seedDB = require('./seed/seedData');
const Destination = require('./models/Destination');

dotenv.config();

const app = express();

// Enable CORS & JSON Parsing
app.use(cors({ origin: '*', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check Route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    app: 'Tour & Travels Guide API',
    timestamp: new Date()
  });
});

// API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/destinations', require('./routes/destinationRoutes'));
app.use('/api/packages', require('./routes/packageRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.use('/api/reviews', require('./routes/reviewRoutes'));
app.use('/api/favorites', require('./routes/favoriteRoutes'));
app.use('/api/itineraries', require('./routes/itineraryRoutes'));
app.use('/api/hotels', require('./routes/hotelRoutes'));
app.use('/api/blogs', require('./routes/blogRoutes'));
app.use('/api/categories', require('./routes/categoryRoutes'));
app.use('/api/ai', require('./routes/aiRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/payments', require('./routes/paymentRoutes'));

// 404 Route handler
app.use((req, res, next) => {
  res.status(404).json({ message: `API Endpoint ${req.originalUrl} Not Found` });
});

// Central Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Start Server and Auto-Seed DB if empty
const startServer = async () => {
  const isConnected = await connectDB();
  
  if (isConnected) {
    try {
      const destCount = await Destination.countDocuments();
      if (destCount === 0) {
        console.log('[Server Startup] Destination collection is empty. Executing auto-seed...');
        await seedDB();
      } else {
        console.log(`[Server Startup] Database active with ${destCount} destinations.`);
      }
    } catch (err) {
      console.error('[Server Startup Seed Error]:', err.message);
    }
  }

  app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(` Tour & Travels Guide API Server running on port ${PORT}`);
    console.log(` Healthcheck: http://localhost:${PORT}/api/health`);
    console.log(`====================================================`);
  });
};

startServer();
