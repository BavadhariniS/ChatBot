const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const getAIResponse = async (message) => {
  console.log("Gemini request starting...");

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: message,
    });

    console.log("Gemini response received!");

    return response.text;
  } catch (error) {
    console.error("Gemini ERROR:", error);
    throw error;
  }
};

module.exports = { getAIResponse };