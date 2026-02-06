import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import documentRoutes from './routes/documentRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', documentRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({
    message: '🚀 PDF Extraction API is running!',
    endpoints: {
      upload: 'POST /api/upload',
      getAll: 'GET /api/documents',
      getOne: 'GET /api/document/:id',
      delete: 'DELETE /api/document/:id'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message: err.message
  });
});

app.listen(PORT, () => {
  console.log(`🎯 Server running on http://localhost:${PORT}`);
});
