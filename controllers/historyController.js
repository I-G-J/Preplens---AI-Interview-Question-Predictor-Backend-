const Analysis = require('../models/Analysis');

async function getHistory(req, res, next) {
  try {
    const clerkId = req.user?.clerkId;

    if (!clerkId) {
      return res.status(401).json({ success: false, message: 'Authentication required.' });
    }

    const records = await Analysis.find({ clerkId })
      .sort({ createdAt: -1 })
      .select('-__v')
      .lean();

    return res.status(200).json({ success: true, data: records });
  } catch (error) {
    next(error);
  }
}

module.exports = { getHistory };
