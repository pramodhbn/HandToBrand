import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export const analyzeHandwriting = async (file) => {
    console.log("Starting analysis...");
    console.log("API Key present:", !!API_KEY);

    if (!API_KEY) {
        throw new Error("API key not found. Please add VITE_GEMINI_API_KEY to your .env file.");
    }

    const genAI = new GoogleGenerativeAI(API_KEY);
    // Fallback to the legacy vision model which is widely available
    const model = genAI.getGenerativeModel({ model: "gemini-pro-vision" });

    try {
        // Convert file to base64
        const base64Data = await fileToGenerativePart(file);

        const prompt = `
      Analyze this handwriting sample and provide a professional graphology report.
      Return the response in strictly valid JSON format with the following structure:
      {
        "traits": ["Trait 1", "Trait 2", "Trait 3", "Trait 4"],
        "cognitive": "Description of cognitive style...",
        "energy": "Description of energy and drive...",
        "social": "Description of social interaction style...",
        "archetype": "Brand Archetype Name (e.g., The Creator, The Ruler)",
        "archetypeDescription": "Description of the archetype and how it relates to their personal brand..."
      }
      
      Focus on professional and personal branding insights. 
      Keep descriptions concise but insightful (2-3 sentences each).
      Ensure the response is ONLY the JSON object, no markdown formatting.
    `;

        const result = await model.generateContent([prompt, base64Data]);
        const response = await result.response;
        const text = response.text();

        console.log("Raw AI Response:", text); // Debug log

        // Clean up the text if it contains markdown code blocks
        let cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();

        // Find the first '{' and last '}' to extract JSON if there's extra text
        const firstOpen = cleanText.indexOf('{');
        const lastClose = cleanText.lastIndexOf('}');
        if (firstOpen !== -1 && lastClose !== -1) {
            cleanText = cleanText.substring(firstOpen, lastClose + 1);
        }

        try {
            return JSON.parse(cleanText);
        } catch (parseError) {
            console.error("JSON Parse Error:", parseError);
            console.error("Failed text:", cleanText);
            throw new Error("Failed to parse AI response. Please try again.");
        }
    } catch (error) {
        console.error("Error analyzing handwriting:", error);
        throw error;
    }
};

async function fileToGenerativePart(file) {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            const base64String = reader.result.split(',')[1];
            resolve({
                inlineData: {
                    data: base64String,
                    mimeType: file.type
                }
            });
        };
        reader.readAsDataURL(file);
    });
}
