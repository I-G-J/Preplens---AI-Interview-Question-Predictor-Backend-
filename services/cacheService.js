const Analysis = require('../models/Analysis');

async function findDuplicateAnalysis(clerkId, cleanedJd, mode) {
  return await Analysis.findOne({ clerkId, cleanedJd, mode }).sort({ createdAt: -1 }).lean();
}

module.exports = { findDuplicateAnalysis };
