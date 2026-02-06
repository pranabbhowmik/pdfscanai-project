# 📄 AI PDF Data Extractor

A full-stack application that uses AI to automatically extract structured data from any PDF document and stores it in MongoDB.

## 🚀 Features

- ✅ Upload any PDF document (resumes, invoices, reports, forms, etc.)
- 🤖 AI-powered text extraction using Google Gemini API
- 📊 Automatic conversion to structured JSON format
- 💾 Store extracted data in MongoDB
- 🎨 Beautiful, responsive React UI
- 📱 Mobile-friendly design
- 🔍 View and manage all uploaded documents
- 📋 Copy extracted JSON data to clipboard
- 🗑️ Delete documents when no longer needed

## 🛠️ Tech Stack

### Backend
- Node.js + Express
- MongoDB + Mongoose
- Google Gemini AI API
- Multer (file upload)
- pdf-parse (PDF text extraction)

### Frontend
- React 18
- Axios (HTTP client)
- React Hooks (useState, useEffect, useRef)
- CSS3 with gradient designs

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (already configured)
- Google Gemini API key (already configured)

## 🔧 Installation & Setup

### 1. Clone/Download the Project

```bash
cd pdf-extraction-project
```

### 2. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# The .env file is already created with your credentials:
# MONGO_URI=mongodb+srv://bhowmikpranab37:Pranab1234@cluster0.wpbt6.mongodb.net/NameAI
# GEMINI_API_KEY=AIzaSyCLIhJuZZrStQAPxC-B__er-MZBkMOta5Y
# PORT=5000

# Start the backend server
npm start

# Or use nodemon for development
npm run dev
```

The backend will start on **http://localhost:5000**

### 3. Frontend Setup

Open a NEW terminal window:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start the React development server
npm start
```

The frontend will start on **http://localhost:3000**

## 🎯 Usage

1. **Open the application** in your browser at `http://localhost:3000`

2. **Upload a PDF:**
   - Click "Choose PDF file" button
   - Select any PDF document (max 10MB)
   - Click "📤 Upload & Extract"
   - Wait for processing (usually 5-15 seconds)

3. **View Extracted Data:**
   - The document will appear in the "Extracted Documents" list
   - Click "👁️ View" to see the structured JSON data
   - Click "📋 Copy JSON" to copy the data to clipboard

4. **Delete Documents:**
   - Click the 🗑️ icon to delete a document
   - Confirm the deletion

## 📁 Project Structure

```
pdf-extraction-project/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── models/
│   │   └── Document.js           # Mongoose schema
│   ├── routes/
│   │   └── documentRoutes.js     # API routes
│   ├── services/
│   │   └── aiService.js          # Gemini AI integration
│   ├── uploads/                  # Temporary file storage
│   ├── .env                      # Environment variables
│   ├── package.json
│   └── server.js                 # Express server
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.js                # Main React component
    │   ├── App.css               # Styles
    │   ├── index.js              # React entry point
    │   └── index.css
    └── package.json
```

## 🔑 API Endpoints

### POST /api/upload
Upload and process a PDF file
- **Body:** FormData with 'pdf' file
- **Response:** Extracted document data

### GET /api/documents
Get all uploaded documents
- **Response:** Array of documents (without full text)

### GET /api/document/:id
Get a specific document by ID
- **Response:** Complete document with extracted data

### DELETE /api/document/:id
Delete a document
- **Response:** Success message

## 🎨 Features in Detail

### AI Data Extraction
The application uses Google Gemini AI to intelligently extract structured data from PDFs:
- Automatically detects document type (resume, invoice, report, etc.)
- Extracts relevant fields and information
- Organizes data in a logical JSON structure
- Handles various document formats flexibly

### Supported Document Types
- ✅ Resumes/CVs
- ✅ Invoices
- ✅ Reports
- ✅ Forms
- ✅ Contracts
- ✅ Articles
- ✅ Any text-based PDF

## 🔒 Security Notes

**IMPORTANT:** The .env file contains sensitive credentials. In production:
- Never commit .env files to version control
- Use environment variables or secret management systems
- Implement proper authentication
- Add rate limiting for API endpoints

## 🐛 Troubleshooting

### Backend won't start
- Check if MongoDB URI is correct
- Ensure port 5000 is not already in use
- Verify Gemini API key is valid

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check proxy setting in frontend package.json
- Clear browser cache and restart

### PDF upload fails
- Check file size (max 10MB)
- Ensure file is a valid PDF
- Check server logs for errors

### AI extraction fails
- Verify Gemini API key is valid and has quota
- Check if PDF contains extractable text (not scanned images)
- Review backend console for error messages

## 📝 Environment Variables

```env
# Backend (.env)
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
```

## 🚀 Deployment Tips

### Backend (Node.js)
- Deploy to Heroku, Railway, Render, or DigitalOcean
- Set environment variables in hosting platform
- Ensure MongoDB Atlas allows connections from your host

### Frontend (React)
- Build production version: `npm run build`
- Deploy to Vercel, Netlify, or GitHub Pages
- Update API URLs to point to production backend

## 📊 MongoDB Schema

```javascript
{
  filename: String,           // System filename
  originalName: String,       // User's original filename
  fileSize: Number,          // Size in bytes
  extractedText: String,     // Raw extracted text
  extractedData: Object,     // Structured JSON data
  uploadDate: Date,          // Upload timestamp
  createdAt: Date,           // Auto-generated
  updatedAt: Date            // Auto-generated
}
```

## 🎯 Future Enhancements

- [ ] Support for multiple file formats (DOCX, images)
- [ ] OCR for scanned PDFs
- [ ] Batch upload functionality
- [ ] Export data to CSV/Excel
- [ ] User authentication
- [ ] Search and filter documents
- [ ] Custom extraction templates
- [ ] Data validation and editing

## 📄 License

MIT License - Feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## 📧 Support

If you encounter any issues, please check the troubleshooting section or create an issue.

---

**Built with ❤️ using React, Node.js, MongoDB, and Google Gemini AI**
