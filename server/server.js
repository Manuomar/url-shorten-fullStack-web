import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import userRoutes from './router/user.routes.js';
import connectDB from './config/db.js';
import cookieParser from 'cookie-parser';
import urlRoutes from './router/url.routes.js';
dotenv.config();
const app = express();
connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get('/', (req, res) => {
  res.send('URL Shortener Service is running');
}); 
app.use('/api/users', userRoutes);
app.use('/api/url', urlRoutes);
const PORT = process.env.PORT || 5000;
// Additional routes and logic for URL shortening would go here
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});