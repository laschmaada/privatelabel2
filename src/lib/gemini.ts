import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export async function parseSupplierData(rawData: string) {
    const prompt = `
    Parse the following raw text into a structured JSON object representing a supplier profile.
    Raw text: ${rawData}
    
    The JSON structure should be:
    {
      "name": "Supplier Name",
      "industry": "Industry Type",
      "location": "City, Province",
      "description": "Short description",
      "services": ["Service 1", "Service 2"],
      "verificationStatus": "Unverified",
      "website": "URL if available"
    }
  `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return JSON.parse(response.text());
}

export async function matchSuppliers(requirements: any, suppliers: any[]) {
    const prompt = `
    Match the following seeker requirements against the provided supplier list.
    Requirements: ${JSON.stringify(requirements)}
    Suppliers: ${JSON.stringify(suppliers)}
    
    Rank the top 5 suppliers and provide a reasoning for each match.
    Return the result as a JSON array of objects with the supplier details and a "reasoning" field.
  `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return JSON.parse(response.text());
}
