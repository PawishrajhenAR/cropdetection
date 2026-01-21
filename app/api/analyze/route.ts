import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('image') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No image file provided' },
        { status: 400 }
      );
    }

    // Check for API key
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Gemini API key not configured' },
        { status: 500 }
      );
    }

    // Convert file to base64
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64Image = buffer.toString('base64');

    // Initialize Gemini
    const genAI = new GoogleGenerativeAI(apiKey);
    // Use gemini-2.0-flash which supports vision
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-2.0-flash'
    });

    // Prepare the prompt
    const prompt = `Analyze this crop image and provide a detailed response in the following JSON format:
{
  "crop": "name of the crop",
  "disease": "name of the disease (or 'healthy' if no disease detected)",
  "diseaseDescription": "brief description of the disease symptoms",
  "severity": "mild/moderate/severe/none",
  "fertilizerRecommendations": [
    "specific fertilizer recommendation 1",
    "specific fertilizer recommendation 2",
    "specific fertilizer recommendation 3"
  ],
  "treatment": "treatment and care instructions for this crop disease"
}

Be specific about the crop type, disease identification, and provide actionable fertilizer recommendations based on the detected disease and crop type.`;

    // Call Gemini API with image
    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: base64Image,
          mimeType: file.type || 'image/jpeg',
        },
      },
    ]);

    const response = await result.response;
    const text = response.text();

    // Try to extract JSON from the response
    let analysisData;
    try {
      // Try to find JSON in the response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        analysisData = JSON.parse(jsonMatch[0]);
      } else {
        // If no JSON found, create a structured response from the text
        analysisData = {
          crop: 'Unknown',
          disease: 'Unknown',
          diseaseDescription: text,
          severity: 'unknown',
          fertilizerRecommendations: [
            'General NPK fertilizer (10-10-10)',
            'Organic compost',
            'Micronutrient supplement',
          ],
          treatment: text,
        };
      }
    } catch (parseError) {
      // If parsing fails, return the raw text in a structured format
      analysisData = {
        crop: 'Analysis Complete',
        disease: 'See description',
        diseaseDescription: text,
        severity: 'unknown',
        fertilizerRecommendations: [
          'General NPK fertilizer (10-10-10)',
          'Organic compost',
          'Micronutrient supplement',
        ],
        treatment: text,
      };
    }

    return NextResponse.json({
      success: true,
      analysis: analysisData,
      rawResponse: text,
    });
  } catch (error: any) {
    console.error('Error analyzing image:', error);
    return NextResponse.json(
      {
        error: 'Failed to analyze image',
        details: error.message || 'Unknown error',
      },
      { status: 500 }
    );
  }
}
