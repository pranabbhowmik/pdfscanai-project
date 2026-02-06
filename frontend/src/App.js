import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./App.css";

// API URL Configuration
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function App() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [documents, setDocuments] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [message, setMessage] = useState("");
  const fileInputRef = useRef(null);

  // Fetch all documents on component mount
  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/documents`);
      setDocuments(response.data.documents);
    } catch (error) {
      console.error("Error fetching documents:", error);
      setMessage("⚠️ Cannot connect to server. Is the backend running?");
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === "application/pdf") {
      setFile(selectedFile);
      setMessage("");
    } else {
      setMessage("Please select a valid PDF file");
      setFile(null);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a PDF file first");
      return;
    }

    const formData = new FormData();
    formData.append("pdf", file);

    setUploading(true);
    setMessage("");

    try {
      const response = await axios.post(`${API_URL}/api/upload`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage("✅ PDF processed successfully!");
      setFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      // Refresh documents list
      fetchDocuments();

      // Show the newly uploaded document
      setSelectedDoc(response.data.document);
    } catch (error) {
      console.error("Upload error:", error);
      setMessage(
        "❌ Error: " + (error.response?.data?.message || error.message),
      );
    } finally {
      setUploading(false);
    }
  };

  const handleViewDocument = async (docId) => {
    try {
      const response = await axios.get(`${API_URL}/api/document/${docId}`);
      setSelectedDoc(response.data.document);
    } catch (error) {
      console.error("Error fetching document:", error);
      setMessage("Error loading document");
    }
  };

  const handleDeleteDocument = async (docId) => {
    if (!window.confirm("Are you sure you want to delete this document?")) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/api/document/${docId}`);
      setMessage("✅ Document deleted successfully");
      fetchDocuments();
      if (selectedDoc && selectedDoc._id === docId) {
        setSelectedDoc(null);
      }
    } catch (error) {
      setMessage("❌ Error deleting document");
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>📄 AI PDF Data Extractor</h1>
        <p>Upload any PDF and extract structured data automatically</p>
        <small style={{ opacity: 0.7 }}>API: {API_URL}</small>
      </header>

      <div className="container">
        {/* Upload Section */}
        <div className="upload-section">
          <h2>Upload PDF</h2>
          <div className="upload-area">
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              ref={fileInputRef}
              disabled={uploading}
              id="fileInput"
            />
            <label htmlFor="fileInput" className="file-label">
              {file ? file.name : "Choose PDF file"}
            </label>
            <button
              onClick={handleUpload}
              disabled={!file || uploading}
              className="upload-btn"
            >
              {uploading ? (
                <>
                  <span className="spinner"></span>
                  Processing...
                </>
              ) : (
                "📤 Upload & Extract"
              )}
            </button>
          </div>
          {message && (
            <div
              className={`message ${message.includes("❌") || message.includes("⚠️") ? "error" : "success"}`}
            >
              {message}
            </div>
          )}
        </div>

        {/* Documents List */}
        <div className="documents-section">
          <h2>📚 Extracted Documents ({documents.length})</h2>
          <div className="documents-list">
            {documents.length === 0 ? (
              <p className="no-docs">
                No documents yet. Upload a PDF to get started!
              </p>
            ) : (
              documents.map((doc) => (
                <div
                  key={doc._id}
                  className={`document-card ${selectedDoc?._id === doc._id ? "active" : ""}`}
                >
                  <div className="doc-info">
                    <h3>{doc.originalName}</h3>
                    <p className="doc-meta">
                      📅 {new Date(doc.uploadDate).toLocaleDateString()} • 📊{" "}
                      {(doc.fileSize / 1024).toFixed(2)} KB
                    </p>
                  </div>
                  <div className="doc-actions">
                    <button
                      onClick={() => handleViewDocument(doc._id)}
                      className="view-btn"
                    >
                      👁️ View
                    </button>
                    <button
                      onClick={() => handleDeleteDocument(doc._id)}
                      className="delete-btn"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Document Details */}
        {selectedDoc && (
          <div className="details-section">
            <h2>🔍 Extracted Data</h2>
            <div className="json-viewer">
              <div className="json-header">
                <span className="filename">
                  {selectedDoc.originalName || selectedDoc.filename}
                </span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(
                      JSON.stringify(selectedDoc.extractedData, null, 2),
                    );
                    setMessage("✅ JSON copied to clipboard!");
                  }}
                  className="copy-btn"
                >
                  📋 Copy JSON
                </button>
              </div>
              <pre className="json-content">
                {JSON.stringify(selectedDoc.extractedData, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
