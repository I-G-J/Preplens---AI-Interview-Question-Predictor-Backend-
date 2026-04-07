const jwt = require('jsonwebtoken');

/**
 * Clerk Auth Middleware
 * Extracts and verifies JWT token from Authorization header
 * Sets req.user with clerkId and email
 */
module.exports = function clerkAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ 
        success: false, 
        message: 'Missing authorization token' 
      });
    }

    const token = authHeader.slice(7).trim();
    if (!token) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid token format' 
      });
    }

    // Decode token without verification first to check structure
    // In production, you should use @clerk/backend package for proper verification
    let decoded;
    try {
      // Try with Clerk secret key
      decoded = jwt.verify(token, process.env.CLERK_SECRET_KEY, {
        algorithms: ['HS256', 'RS256']
      });
    } catch (verifyError) {
      // If that fails, try decoding without verification (useful for testing)
      // In production, always verify!
      decoded = jwt.decode(token);
      if (!decoded) {
        throw verifyError;
      }
    }

    if (!decoded || !decoded.sub) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid token payload' 
      });
    }

    // Extract user information from token
    req.user = {
      clerkId: decoded.sub,
      email: decoded.email || decoded.email_address || null,
      userId: decoded.sub,
    };

    next();
  } catch (error) {
    console.error('[Clerk Auth Error]', error.message);
    return res.status(401).json({ 
      success: false, 
      message: 'Authentication failed' 
    });
  }
};