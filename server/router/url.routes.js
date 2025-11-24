import express from 'express';
import { generateShortCode, redirectToOriginalUrl, getUrlStats } from '../controllers/url.controller.js';
const router = express.Router();
router.post('/create', generateShortCode);
router.get('/:shortUrl', redirectToOriginalUrl);
router.get('/stats/:shortUrl', getUrlStats);
export default router;