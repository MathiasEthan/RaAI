import { NextResponse } from 'next/server';

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent';

export async function GET() {
  const apiKey = (process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY)?.trim();
  try {
    if (!apiKey) {
      return NextResponse.json(
        {
          error: 'GOOGLE_API_KEY is not configured',
          apiKeyExists: false,
        },
        { status: 500 }
      );
    }

    // Simple test request
    const requestBody = {
      contents: [{
        parts: [{
          text: "Say 'Hello from Gemini API' in response"
        }]
      }]
    };

    const response = await fetch(GEMINI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify(requestBody)
    });

    const data = await response.json();

    return NextResponse.json({
      status: response.status,
      statusText: response.statusText,
      apiKeyExists: true,
      response: data
    });

  } catch (error) {
    console.error('Error testing Gemini API:', error);
    return NextResponse.json(
      { 
        error: 'Test failed', 
        details: error instanceof Error ? error.message : 'Unknown error',
        apiKeyExists: Boolean(apiKey),
      },
      { status: 500 }
    );
  }
}
