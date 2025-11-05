import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import laptopsData from '@/data/laptops.json';
import { UserAnswers, AnalysisResponse, LaptopRecommendation, Laptop } from '@/lib/types';

const laptops = laptopsData as Laptop[];

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const { answers }: { answers: UserAnswers } = await request.json();

    if (!answers || Object.keys(answers).length === 0) {
      return NextResponse.json(
        { error: 'No answers provided' },
        { status: 400 }
      );
    }

    // Check if API key is configured
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        {
          error: 'API key not configured',
          details: 'Please set ANTHROPIC_API_KEY in your environment variables'
        },
        { status: 500 }
      );
    }

    // Build the prompt for Claude
    const prompt = buildAnalysisPrompt(answers, laptops);

    // Call Claude API
    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 4096,
      temperature: 0.7,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    // Extract the response
    const responseText = message.content[0].type === 'text'
      ? message.content[0].text
      : '';

    // Parse Claude's response
    const analysisResponse = parseClaudeResponse(responseText, laptops);

    return NextResponse.json(analysisResponse);
  } catch (error: any) {
    console.error('Error in analyze API:', error);

    return NextResponse.json(
      {
        error: 'Failed to analyze requirements',
        details: error.message || 'An unexpected error occurred'
      },
      { status: 500 }
    );
  }
}

function buildAnalysisPrompt(answers: UserAnswers, laptops: Laptop[]): string {
  return `You are a laptop recommendation expert. A user has answered questions about their laptop needs, and you need to analyze their requirements and recommend the best laptops from the available options.

## User's Requirements:
${formatAnswers(answers)}

## Available Laptops Database:
${JSON.stringify(laptops, null, 2)}

## Your Task:
Analyze the user's requirements and recommend 3-5 laptops that best match their needs. For each recommendation:

1. Assign a match score (0-100) based on how well it fits ALL their requirements
2. Provide clear reasoning for why this laptop matches their needs
3. List 3-5 specific pros (features that align with their requirements)
4. List 2-3 cons or trade-offs they should be aware of

Consider ALL factors:
- Budget constraints
- Primary use cases (performance requirements)
- Operating system preference
- Screen size and portability needs
- Battery life requirements
- Performance level (CPU, RAM, GPU)
- Storage requirements
- Special features (touchscreen, fingerprint, etc.)
- Upgradeability preferences
- Brand preferences

## Response Format:
You must respond with a valid JSON object in this exact format:

{
  "summary": "A brief 2-3 sentence summary of the user's needs and your recommendation approach",
  "recommendations": [
    {
      "laptopId": "exact-laptop-id-from-database",
      "matchScore": 95,
      "reasoning": "This laptop is perfect because...",
      "pros": [
        "Specific pro related to user's needs",
        "Another specific pro",
        "Third specific pro"
      ],
      "cons": [
        "Specific con or trade-off",
        "Another consideration"
      ]
    }
  ],
  "alternativeConsiderations": "Optional: Suggest any alternative approaches or trade-offs the user might consider"
}

IMPORTANT:
- Return ONLY valid JSON, no markdown formatting or code blocks
- Use exact laptop IDs from the database
- Match score should reflect how well ALL requirements are met, not just some
- Be honest about trade-offs - no perfect laptop exists
- Prioritize laptops that match the most critical requirements (budget, primary use, OS)
- If multiple laptops are similar, prefer newer models (higher year)
- Consider value for money, not just highest specs`;
}

function formatAnswers(answers: UserAnswers): string {
  const formatted = [];

  for (const [key, value] of Object.entries(answers)) {
    if (Array.isArray(value)) {
      formatted.push(`- ${key}: ${value.join(', ')}`);
    } else {
      formatted.push(`- ${key}: ${value}`);
    }
  }

  return formatted.join('\n');
}

function parseClaudeResponse(responseText: string, laptops: Laptop[]): AnalysisResponse {
  try {
    // Remove markdown code blocks if present
    let cleanedResponse = responseText.trim();
    if (cleanedResponse.startsWith('```json')) {
      cleanedResponse = cleanedResponse.replace(/```json\n?/g, '').replace(/```\n?/g, '');
    } else if (cleanedResponse.startsWith('```')) {
      cleanedResponse = cleanedResponse.replace(/```\n?/g, '');
    }

    const parsed = JSON.parse(cleanedResponse);

    // Map laptop IDs to full laptop objects
    const recommendations: LaptopRecommendation[] = parsed.recommendations.map((rec: any) => {
      const laptop = laptops.find((l) => l.id === rec.laptopId);
      if (!laptop) {
        throw new Error(`Laptop with ID ${rec.laptopId} not found in database`);
      }

      return {
        laptop,
        matchScore: rec.matchScore,
        reasoning: rec.reasoning,
        pros: rec.pros,
        cons: rec.cons,
      };
    });

    // Sort by match score (highest first)
    recommendations.sort((a, b) => b.matchScore - a.matchScore);

    return {
      recommendations,
      summary: parsed.summary,
      alternativeConsiderations: parsed.alternativeConsiderations,
    };
  } catch (error) {
    console.error('Failed to parse Claude response:', error);
    console.error('Response text:', responseText);

    // Return a fallback response
    throw new Error('Failed to parse AI response. Please try again.');
  }
}
