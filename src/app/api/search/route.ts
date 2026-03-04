import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: Request) {
    try {
        const { searchTerm } = await req.json();

        if (!searchTerm) {
            return NextResponse.json({ error: 'Search term is required' }, { status: 400 });
        }

        console.log(`>>> [API Search] Starting web search for: "${searchTerm}"`);

        // 1. Trigger real web search via Serper.dev
        const serperResponse = await fetch("https://google.serper.dev/search", {
            method: "POST",
            headers: {
                "X-API-KEY": process.env.SERPER_API_KEY || "",
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                q: `${searchTerm} manufacturers South Africa .co.za`,
                num: 10,
                gl: "za"
            }),
        });

        if (!serperResponse.ok) {
            const errText = await serperResponse.text();
            console.error(">>> [API Search] Serper API Error:", serperResponse.status, errText);
            return NextResponse.json({ error: 'Search provider error' }, { status: 502 });
        }

        const searchData = await serperResponse.json();
        console.log(">>> [API Search] Serper organic results:", searchData.organic?.length || 0);
        const results = searchData.organic || [];

        if (results.length === 0) {
            return NextResponse.json({ suppliers: [] });
        }

        // 2. Initialize Gemini
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        // 3. Use Gemini to parse each relevant search result into a profile
        const suppliers = [];

        for (const result of results) {
            console.log(`>>> [API Search] Parsing result: ${result.title}`);

            const prompt = `
        Parse the following raw text into a structured JSON object representing a supplier profile.
        Raw text: Title: ${result.title}\nSnippet: ${result.snippet}\nLink: ${result.link}
        
        The JSON structure should be EXACTLY:
        {
          "name": "Supplier Name",
          "industry": "Industry Type",
          "location": "City, Province",
          "description": "Short description",
          "services": ["Service 1", "Service 2"],
          "verificationStatus": "Unverified",
          "website": "URL",
          "image": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop"
        }
        
        Return ONLY valid JSON.
      `;

            try {
                const geminiResult = await model.generateContent(prompt);
                const geminiResponse = await geminiResult.response;
                const text = geminiResponse.text().replace(/```json|```/g, "").trim();
                const structuredProfile = JSON.parse(text);
                suppliers.push(structuredProfile);
            } catch (parseError) {
                console.error(">>> [API Search] Gemini parsing error for result:", result.title, parseError);
            }
        }

        console.log(`>>> [API Search] Successfully parsed ${suppliers.length} suppliers.`);
        return NextResponse.json({ suppliers });
    } catch (error: any) {
        console.error(">>> [API Search] Fatal Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
