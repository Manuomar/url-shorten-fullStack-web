import express from 'express';
import { generateShortCode, redirectToOriginalUrl, getUrlStats ,getAllUrls} from '../controllers/url.controller.js';
const router = express.Router();
router.post('/create', generateShortCode);
router.get('/getdata', getAllUrls);
router.get('/stats/:shortUrl', getUrlStats);
router.get('/:shortUrl', redirectToOriginalUrl);
export default router;