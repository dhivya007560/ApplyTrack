import express from 'express';
import cors from 'cors';
import applicationRoutes from './routes/applicationRoutes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();

// Enable Cross-Origin Resource Sharing so the Vite frontend can call this API
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
  })
);

// Parse incoming JSON request bodies
app.use(express.json());

// Simple health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'ApplyTrack API is running',
  });
});

// Job application REST routes
app.use('/api/applications', applicationRoutes);

// 404 and centralized error handling middleware (must come last)
app.use(notFound);
app.use(errorHandler);

export default app;
