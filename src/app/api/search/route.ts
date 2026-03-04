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
                q: `${searchTerm} manufacturers South Africa`,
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
        const results = searchData.organic || [];
        console.log(`>>> [API Search] Serper found ${results.length} organic results for "${searchTerm}".`);

        if (results.length === 0) {
            return NextResponse.json({ suppliers: [] });
        }

        // 2. Initialize Gemini
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        // 3. Use Gemini to parse all search results at once into profiles
        const resultsContext = results.map((r: any, i: number) =>
            `Result #${i+1}:\nTitle: ${r.title}\nSnippet: ${r.snippet}\nLink: ${r.link}`
        ).join("\n\n");

        const prompt = `
            You are an expert at identifying manufacturing companies in South Africa.
            Based on the following search results for "${searchTerm}", identify and extract the most relevant manufacturers or suppliers.

            SEARCH RESULTS:
            ${resultsContext}

            Return a JSON object with a "suppliers" key containing an array of supplier profiles.
            Each profile must have:
            {
              "name": "Supplier Name",
              "industry": "Industry Type",
              "location": "City, Province",
              "description": "Short 1-2 sentence description about what they do",
              "services": ["Service 1", "Service 2"],
              "verificationStatus": "Unverified",
              "website": "URL",
              "image": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop"
            }

            Guidelines:
            - Only include actual companies/manufacturers found in the results.
            - Exclude generic directory sites (like Yellow Pages) unless they are the manufacturer's own site.
            - If multiple companies are found, include them all (up to 8).
            - Ensure the JSON is valid.

            Return ONLY valid JSON.
        `;

        try {
            const geminiResult = await model.generateContent(prompt);
            const geminiResponse = await geminiResult.response;
            const text = geminiResponse.text().replace(/```json|```/g, "").trim();

            const parsed = JSON.parse(text);
            const suppliers = parsed.suppliers || [];

            console.log(`>>> [API Search] Successfully parsed ${suppliers.length} suppliers via batch processing.`);
            return NextResponse.json({ suppliers });
        } catch (parseError) {
            console.error(">>> [API Search] Gemini parsing or JSON error:", parseError);
            // Fallback: if Gemini fails, return empty or try to at least return some info
            return NextResponse.json({ error: "Failed to process search results" }, { status: 500 });
        }
    } catch (error: any) {
        console.error(">>> [API Search] Fatal Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
