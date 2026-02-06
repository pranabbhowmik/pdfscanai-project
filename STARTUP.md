# 🚀 QUICK START GUIDE

Follow these steps to run your PDF Extraction application:

## Step 1: Install Dependencies

### Option A: Automatic Setup (Linux/Mac)
```bash
chmod +x setup.sh
./setup.sh
```

### Option B: Manual Setup

**Backend:**
```bash
cd backend
npm install
```

**Frontend (in a new terminal):**
```bash
cd frontend
npm install
```

## Step 2: Start the Application

You need TWO terminal windows open simultaneously.

### Terminal 1 - Start Backend Server
```bash
cd backend
npm start
```

You should see:
```
✅ MongoDB Connected: cluster0-shard-00-00.wpbt6.mongodb.net
🎯 Server running on http://localhost:5000
```

### Terminal 2 - Start Frontend
```bash
cd frontend
npm start
```

The browser will automatically open at `http://localhost:3000`

## Step 3: Use the Application

1. **Upload a PDF:**
   - Click "Choose PDF file"
   - Select any PDF document
   - Click "📤 Upload & Extract"
   - Wait 5-15 seconds for processing

2. **View Results:**
   - Click "👁️ View" on any document
   - See the extracted JSON data
   - Click "📋 Copy JSON" to copy data

3. **Manage Documents:**
   - View all uploaded documents
   - Delete documents with 🗑️ icon

## 🎯 What Each Component Does

### Backend (Port 5000)
- Receives PDF uploads
- Extracts text using pdf-parse
- Sends text to Gemini AI
- Receives structured JSON
- Saves to MongoDB
- Serves API endpoints

### Frontend (Port 3000)
- Beautiful React UI
- File upload interface
- Documents list display
- JSON viewer
- Delete functionality

## 🔧 Troubleshooting

### "Port 5000 already in use"
Kill the process using port 5000:
```bash
# Linux/Mac
lsof -ti:5000 | xargs kill -9

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### "Cannot connect to MongoDB"
- Check your internet connection
- Verify MongoDB URI in `.env` file
- Ensure MongoDB Atlas allows your IP

### "Gemini API error"
- Verify API key in `.env` file
- Check API quota at https://makersuite.google.com/app/apikey
- Free tier: 60 requests/minute

## 📊 Test with Sample PDFs

You can test with:
- Your resume
- Any invoice
- A research paper
- Company reports
- Any text-based PDF

The AI will automatically detect the type and extract relevant data!

## 🎨 Features to Try

1. Upload different types of PDFs
2. View how AI structures different documents
3. Copy JSON and use in other applications
4. Delete old documents
5. Upload multiple files and compare

## 🚀 Production Deployment

When ready to deploy:

1. **Backend:** Deploy to Railway/Render/Heroku
2. **Frontend:** Deploy to Vercel/Netlify
3. **Update:** Change API URL in frontend to production backend URL

---

**Enjoy your AI-powered PDF extractor! 🎉**
