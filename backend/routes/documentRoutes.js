import express from 'express';
import multer from 'multer';
import pdfParse from 'pdf-parse';
import Document from '../models/Document.js';
import { extractStructuredData } from '../services/aiService.js';
import fs from 'fs';

const router = express.Router();

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed!'), false);
    }
  },
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// Upload and process PDF
router.post('/upload', upload.single('pdf'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No PDF file uploaded' });
    }

    console.log('📄 Processing PDF:', req.file.originalname);

    // Read and parse PDF
    const dataBuffer = fs.readFileSync(req.file.path);
    const pdfData = await pdfParse(dataBuffer);
    const extractedText = pdfData.text;

    console.log('📝 Text extracted, length:', extractedText.length);

    // Use AI to extract structured data
    console.log('🤖 Sending to Gemini AI...');
    const structuredData = await extractStructuredData(extractedText);

    console.log('✨ Structured data received');

    // Save to MongoDB
    const newDocument = new Document({
      filename: req.file.filename,
      originalName: req.file.originalname,
      fileSize: req.file.size,
      extractedText: extractedText,
      extractedData: structuredData
    });

    await newDocument.save();

    // Delete the uploaded file to save space
    fs.unlinkSync(req.file.path);

    console.log('💾 Saved to MongoDB');

    res.status(201).json({
      success: true,
      message: 'PDF processed successfully',
      document: {
        id: newDocument._id,
        filename: newDocument.originalName,
        extractedData: newDocument.extractedData,
        uploadDate: newDocument.uploadDate
      }
    });
  } catch (error) {
    console.error('❌ Error processing PDF:', error);
    
    // Clean up file if it exists
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.status(500).json({
      error: 'Failed to process PDF',
      message: error.message
    });
  }
});

// Get all documents
router.get('/documents', async (req, res) => {
  try {
    const documents = await Document.find()
      .select('-extractedText') // Exclude large text field
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: documents.length,
      documents
    });
  } catch (error) {
    console.error('Error fetching documents:', error);
    res.status(500).json({
      error: 'Failed to fetch documents',
      message: error.message
    });
  }
});

// Get single document by ID
router.get('/document/:id', async (req, res) => {
  try {
    const document = await Document.findById(req.params.id);

    if (!document) {
      return res.status(404).json({ error: 'Document not found' });
    }

    res.json({
      success: true,
      document
    });
  } catch (error) {
    console.error('Error fetching document:', error);
    res.status(500).json({
      error: 'Failed to fetch document',
      message: error.message
    });
  }
});

// Delete document
router.delete('/document/:id', async (req, res) => {
  try {
    const document = await Document.findByIdAndDelete(req.params.id);

    if (!document) {
      return res.status(404).json({ error: 'Document not found' });
    }

    res.json({
      success: true,
      message: 'Document deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting document:', error);
    res.status(500).json({
      error: 'Failed to delete document',
      message: error.message
    });
  }
});

export default router;
