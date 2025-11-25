import { URL } from '../models/url.model.js';
import {nanoid} from 'nanoid';


// Simple short code generator (no external dependency)
export const generateShortCode = async (req,res) => {
    try {
  const {url} = req.body;
  if(!url) {
      return res.status(400).json({message: "URL is required"});
  }
    const shortCode = nanoid(6); // Generate a 6-character short code
    const newUrl = await URL.create({ originalUrl: url, shortUrl: shortCode });
    return res.status(201).json({ message: "success",
        shortUrl: `${process.env.BASE_URL}/${shortCode}` });

    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

// redirect to original URL
export const redirectToOriginalUrl = async (req, res) => {
    try {
        const { shortUrl } = req.params;
        const urlEntry = await URL.findOne({ shortUrl });
        if (!urlEntry) {
            return res.status(404).json({ message: "URL not found" });
        }
        urlEntry.clicks += 1;
        await urlEntry.save();
        return res.redirect(urlEntry.originalUrl);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
    }

// get URL statistics
export const getUrlStats = async (req, res) => {
    try {
        const shortUrl = req.params.shortUrl;
        // console.log("Fetching stats for shortUrl:", shortUrl);
        const urlEntry = await URL.findOne({ shortUrl });
        if (!urlEntry) {
            return res.status(404).json({ message: "URL not found" });
        }   
        return res.status(200).json({
            originalUrl: urlEntry.originalUrl,
            shortUrl: `${process.env.BASE_URL}/${urlEntry.shortUrl}`,
            clicks: urlEntry.clicks,
            createdAt: urlEntry.createdAt
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }   
}

export const getAllUrls = async (req, res) => {
    try {
        const urls = await URL.find({});    
        return res.status(200).json({ urls });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}