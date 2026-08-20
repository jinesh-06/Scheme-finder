import { Router } from 'express';
import {
  getAllSchemes,
  evaluateProfile,
  searchSchemes,
  chatScheme,
  validateData,
} from '../controllers/schemeController';
import { getAdminStats } from '../controllers/adminController';
import { rateLimiter } from '../middleware/security';

const router = Router();

// Public scheme discovery endpoints
router.get('/schemes', getAllSchemes);
router.post('/evaluate-profile', rateLimiter(50), evaluateProfile);
router.post('/search', searchSchemes);
router.get('/search', searchSchemes);
router.post('/chat-scheme', rateLimiter(40), chatScheme);

// Data validation & Admin endpoints
router.get('/validate-data', validateData);
router.get('/admin/stats', getAdminStats);

export default router;
