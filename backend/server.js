import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import documentRoutes from "./routes/documentRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// CORS Configuration - Allow your frontend
const corsOptions = {
  origin: [
    "http://localhost:3000",
    "https://pdfscanai.onrender.com",
    "https://your-frontend-domain.vercel.app", // Add your actual frontend URL
    "https://your-frontend-domain.netlify.app", // Add your actual frontend URL
  ],
  credentials: true,
  optionsSuccessStatus: 200,
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api", documentRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "🚀 PDF Extraction API is running!",
    status: "healthy",
    endpoints: {
      upload: "POST /api/upload",
      getAll: "GET /api/documents",
      getOne: "GET /api/document/:id",
      delete: "DELETE /api/document/:id",
    },
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    requestedPath: req.path,
    availableRoutes: ["/api/upload", "/api/documents", "/api/document/:id"],
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: "Something went wrong!",
    message: err.message,
  });
});

app.listen(PORT, () => {
  console.log(`🎯 Server running on port ${PORT}`);
});
