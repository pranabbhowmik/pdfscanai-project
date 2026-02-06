import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Fallback: Basic extraction without AI
const basicExtraction = (text) => {
  const lines = text.split("\n").filter((line) => line.trim());

  // Extract common patterns
  const emailRegex = /[\w.-]+@[\w.-]+\.\w+/g;
  const phoneRegex = /[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}/g;
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const dateRegex = /\b\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}\b|\b\d{4}\b/g;

  const emails = text.match(emailRegex) || [];
  const phones = text.match(phoneRegex) || [];
  const urls = text.match(urlRegex) || [];
  const dates = text.match(dateRegex) || [];

  // Extract sections (look for common headers)
  const sections = {};
  let currentSection = "general";
  const sectionKeywords = [
    "education",
    "experience",
    "skills",
    "projects",
    "certifications",
    "work",
    "contact",
    "summary",
  ];

  lines.forEach((line) => {
    const lowerLine = line.toLowerCase();
    const foundKeyword = sectionKeywords.find((keyword) =>
      lowerLine.includes(keyword),
    );

    if (foundKeyword) {
      currentSection = foundKeyword;
      sections[currentSection] = [];
    } else if (line.trim().length > 0) {
      if (!sections[currentSection]) {
        sections[currentSection] = [];
      }
      sections[currentSection].push(line.trim());
    }
  });

  return {
    extractionMethod: "basic_regex",
    contactInfo: {
      emails: [...new Set(emails)],
      phones: [...new Set(phones)],
      urls: [...new Set(urls)],
    },
    dates: [...new Set(dates)],
    sections: sections,
    allText: lines,
    summary: {
      totalLines: lines.length,
      hasEmail: emails.length > 0,
      hasPhone: phones.length > 0,
      detectedSections: Object.keys(sections),
    },
  };
};

export const extractStructuredData = async (text) => {
  // First try AI extraction
  try {
    console.log("🤖 Attempting AI extraction...");

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    });

    const prompt = `
You are a data extraction expert. Analyze the following text extracted from a PDF document and convert it into a structured JSON format.

Extract all relevant information and organize it logically. The JSON should include:
- Any names, dates, contact information
- Key sections and their content
- Any structured data like lists, tables, or forms
- Categories or classifications if applicable

Be flexible and adapt the structure based on the document type (resume, invoice, report, form, etc.).

Text to analyze:
${text}

Return ONLY valid JSON without any markdown formatting or explanation. Make the JSON structure as comprehensive and organized as possible.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const jsonText = response.text();

    // Clean the response
    let cleanedText = jsonText.trim();
    if (cleanedText.startsWith("```json")) {
      cleanedText = cleanedText
        .replace(/```json\n?/g, "")
        .replace(/```\n?/g, "");
    } else if (cleanedText.startsWith("```")) {
      cleanedText = cleanedText.replace(/```\n?/g, "");
    }

    const structuredData = JSON.parse(cleanedText);
    console.log("✅ AI extraction successful");
    return structuredData;
  } catch (error) {
    console.log("⚠️  AI extraction failed, using fallback method");
    console.log("Error:", error.message);

    // Use basic extraction as fallback
    const basicData = basicExtraction(text);
    console.log("✅ Fallback extraction completed");

    return {
      note: "Extracted using basic pattern matching (AI unavailable)",
      ...basicData,
    };
  }
};
