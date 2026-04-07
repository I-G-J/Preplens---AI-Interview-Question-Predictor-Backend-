const Analysis = require('../models/Analysis');
const User = require('../models/User');
const { cleanJD, extractSkills, extractResponsibilitySnippet } = require('../utils/textUtils');
const { generateTechnicalQuestions, generateNonTechnicalQuestions, generateHRQuestions } = require('../services/questionService');
const { findDuplicateAnalysis } = require('../services/cacheService');

async function analyzeJD(req, res, next) {
  try {
    const { jdText, mode = 'full' } = req.body || {};
    const clerkId = req.user?.clerkId;
    const email = req.user?.email || '';

    console.log('[AnalyzeController] Request received:', {
      hasJdText: !!jdText,
      jdTextLength: jdText?.length,
      mode,
      clerkId: clerkId ? 'present' : 'missing',
      email: email ? 'present' : 'missing'
    });

    if (!clerkId) {
      console.log('[AnalyzeController] Authentication failed - no clerkId');
      return res.status(401).json({ success: false, message: 'Authentication required.' });
    }

    if (!jdText || typeof jdText !== 'string' || !jdText.trim()) {
      console.log('[AnalyzeController] Invalid jdText:', jdText);
      return res.status(400).json({ success: false, message: 'jdText is required.' });
    }

    if (!['technical', 'nontechnical', 'hr', 'full'].includes(mode)) {
      console.log('[AnalyzeController] Invalid mode:', mode);
      return res.status(400).json({ success: false, message: 'Invalid mode. Must be technical, nontechnical, hr, or full.' });
    }

    const cleanedJd = cleanJD(jdText);
    console.log('[AnalyzeController] Cleaned JD length:', cleanedJd.length);

    const cached = await findDuplicateAnalysis(clerkId, cleanedJd, mode);
    if (cached) {
      console.log('[AnalyzeController] Returning cached result');
      return res.status(200).json({
        success: true,
        fromCache: true,
        data: {
          skills: cached.skills,
          technical: cached.technicalQuestions,
          hr: cached.hrQuestions,
          createdAt: cached.createdAt,
          id: cached._id,
        },
      });
    }

    let user = await User.findOne({ clerkId });
    if (!user) {
      console.log('[AnalyzeController] Creating new user for clerkId:', clerkId);
      user = await User.create({ clerkId, email });
    }

    const skills = extractSkills(cleanedJd);
    console.log('[AnalyzeController] Extracted skills:', skills);

    let technical = { easy: [], medium: [], hard: [] };
    let hr = [];

    if (mode === 'technical' || mode === 'full') {
      console.log('[AnalyzeController] Generating technical questions...');
      technical = await generateTechnicalQuestions(skills, 10);
      console.log('[AnalyzeController] Technical questions generated:', {
        easy: technical.easy.length,
        medium: technical.medium.length,
        hard: technical.hard.length
      });
    } else if (mode === 'nontechnical') {
      console.log('[AnalyzeController] Generating non-technical questions...');
      technical = await generateNonTechnicalQuestions(skills, 10);
      console.log('[AnalyzeController] Non-technical questions generated:', {
        easy: technical.easy.length,
        medium: technical.medium.length,
        hard: technical.hard.length
      });
    }

    if (mode === 'hr' || mode === 'full') {
      const responsibilitySnippet = extractResponsibilitySnippet(cleanedJd);
      console.log('[AnalyzeController] Generating HR questions...');
      hr = generateHRQuestions(skills, 'the job requirements', responsibilitySnippet);
      console.log('[AnalyzeController] HR questions generated:', hr.length);
    }

    const analysisDoc = await Analysis.create({
      userId: user._id,
      clerkId,
      jdText,
      cleanedJd,
      skills,
      technicalQuestions: technical,
      hrQuestions: hr,
      mode,
    });

    console.log('[AnalyzeController] Analysis saved, returning response');

    return res.status(201).json({
      success: true,
      fromCache: false,
      data: {
        skills: analysisDoc.skills,
        technical: analysisDoc.technicalQuestions,
        hr: analysisDoc.hrQuestions,
        createdAt: analysisDoc.createdAt,
        id: analysisDoc._id,
      },
    });
  } catch (error) {
    console.error('[AnalyzeController] Error:', error);
    next(error);
  }
}

module.exports = {
  analyzeJD,
};
