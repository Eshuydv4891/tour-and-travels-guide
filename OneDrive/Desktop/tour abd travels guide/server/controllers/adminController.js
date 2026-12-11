const User = require('../models/User');
const Destination = require('../models/Destination');
const Package = require('../models/Package');
const Booking = require('../models/Booking');

// @desc Get admin dashboard KPI statistics & chart metrics
// @route GET /api/admin/stats
exports.getAdminStats = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalDestinations = await Destination.countDocuments();
    const totalPackages = await Package.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const pendingBookings = await Booking.countDocuments({ bookingStatus: 'pending' });

    const totalRevenueResult = await Booking.aggregate([
      { $match: { bookingStatus: { $ne: 'cancelled' } } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);
    const totalRevenue = totalRevenueResult.length > 0 ? totalRevenueResult[0].total : 0;

    const recentBookings = await Booking.find()
      .populate('user', 'name email')
      .populate('package', 'name')
      .sort({ createdAt: -1 })
      .limit(6);

    res.json({
      totalUsers,
      totalDestinations,
      totalPackages,
      totalBookings,
      pendingBookings,
      totalRevenue,
      recentBookings
    });
  } catch (error) {
    next(error);
  }
};

// @desc Get all registered users (Admin)
// @route GET /api/admin/users
exports.getAdminUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    next(error);
  }
};

// @desc Block or unblock user (Admin)
// @route PUT /api/admin/users/:id/block
exports.toggleBlockUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.role === 'admin') {
      return res.status(400).json({ message: 'Cannot block administrator accounts' });
    }

    user.isBlocked = !user.isBlocked;
    await user.save();

    res.json({
      message: `User account ${user.isBlocked ? 'blocked' : 'unblocked'} successfully`,
      isBlocked: user.isBlocked
    });
  } catch (error) {
    next(error);
  }
};
