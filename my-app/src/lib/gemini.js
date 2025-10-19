import { GoogleGenerativeAI } from '@google/generative-ai';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
  throw new Error('Please define the GEMINI_API_KEY environment variable inside .env.local');
}

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });

export const analyzeMedicalReport = async (fileUrl, fileType, reportType = 'other') => {
  try {
    const prompt = `
You are a medical AI assistant that analyzes medical reports. Please analyze this ${reportType} report and provide a comprehensive analysis in both English and Roman Urdu.

Please provide your response in the following JSON format:

{
  "summary": {
    "english": "Brief summary of the report in simple English",
    "urdu": "Report ka mukhtasar khulasa Roman Urdu mein"
  },
  "keyFindings": [
    {
      "parameter": "Test parameter name",
      "value": "Test value with unit",
      "normalRange": "Normal range",
      "status": "normal|high|low|abnormal|critical",
      "explanation": {
        "english": "Simple explanation",
        "urdu": "Aasan explanation Roman Urdu mein"
      }
    }
  ],
  "abnormalValues": [
    {
      "parameter": "Parameter name",
      "value": "Abnormal value",
      "normalRange": "Normal range",
      "severity": "mild|moderate|severe|critical",
      "explanation": {
        "english": "What this abnormal value means",
        "urdu": "Yeh abnormal value ka matlab kya hai"
      }
    }
  ],
  "doctorQuestions": [
    {
      "english": "Question to ask your doctor",
      "urdu": "Doctor se puchhne wala sawal"
    }
  ],
  "foodRecommendations": {
    "avoid": [
      {
        "english": "Foods to avoid",
        "urdu": "Kya khaane se bachna hai"
      }
    ],
    "recommended": [
      {
        "english": "Foods to eat more",
        "urdu": "Kya zyada khana chahiye"
      }
    ]
  },
  "homeRemedies": [
    {
      "english": "Safe home remedy suggestion",
      "urdu": "Ghar ka nuskha"
    }
  ],
  "overallRiskLevel": "low|moderate|high|critical",
  "confidence": 85
}

Guidelines:
1. Use simple, easy-to-understand language
2. For Roman Urdu, use common Pakistani/Indian pronunciation
3. Always emphasize consulting a doctor
4. Be conservative with risk assessments
5. Only suggest safe, general home remedies
6. If you can't read the report clearly, mention it in the summary
7. Focus on patient education, not diagnosis
8. Include units of measurement where applicable
9. Explain medical terms in simple words

Analyze this medical report:`;

    let result;

    if (fileType === 'pdf' || fileType === 'image') {
      // For files, we need to fetch the content first
      const response = await fetch(fileUrl);
      const arrayBuffer = await response.arrayBuffer();
      
      const imagePart = {
        inlineData: {
          data: Buffer.from(arrayBuffer).toString('base64'),
          mimeType: fileType === 'pdf' ? 'application/pdf' : 'image/jpeg'
        }
      };
      
      result = await model.generateContent([prompt, imagePart]);
    } else {
      // For text content
      result = await model.generateContent(prompt);
    }

    const response = await result.response;
    const text = response.text();

    // Try to parse JSON response
    try {
      // Extract JSON from the response (in case there's extra text)
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const analysis = JSON.parse(jsonMatch[0]);
        
        // Validate required fields
        if (!analysis.summary || !analysis.summary.english || !analysis.summary.urdu) {
          throw new Error('Invalid response format: missing summary');
        }

        // Ensure confidence is set
        if (!analysis.confidence) {
          analysis.confidence = 70; // Default confidence
        }

        // Ensure overallRiskLevel is set
        if (!analysis.overallRiskLevel) {
          analysis.overallRiskLevel = 'low';
        }

        return analysis;
      } else {
        throw new Error('No valid JSON found in response');
      }
    } catch (parseError) {
      console.error('Failed to parse Gemini response:', parseError);
      
      // Return a fallback response
      return {
        summary: {
          english: "I was able to process your medical report, but had difficulty providing a structured analysis. Please consult with your healthcare provider for detailed interpretation.",
          urdu: "Main aap ki medical report dekh sakta hun, lekin detailed analysis nahi de sakta. Apne doctor se baat kariye."
        },
        keyFindings: [],
        abnormalValues: [],
        doctorQuestions: [
          {
            english: "What do these results mean for my health?",
            urdu: "Yeh results meri health ke liye kya matlab hai?"
          },
          {
            english: "Do I need any follow-up tests?",
            urdu: "Kya mujhe aur tests karne hain?"
          }
        ],
        foodRecommendations: {
          avoid: [],
          recommended: []
        },
        homeRemedies: [],
        overallRiskLevel: 'low',
        confidence: 50,
        rawResponse: text
      };
    }
  } catch (error) {
    console.error('Gemini API error:', error);
    throw new Error('Failed to analyze medical report with AI');
  }
};

export const generateHealthInsights = async (vitalsData) => {
  try {
    const prompt = `
Based on the following vital signs data, provide health insights in both English and Roman Urdu:

Vitals Data: ${JSON.stringify(vitalsData, null, 2)}

Please respond in JSON format with:
- Overall health assessment
- Specific recommendations for each vital sign
- Foods to eat/avoid
- Exercise recommendations
- When to see a doctor

Format your response similar to the medical report analysis but focused on vitals tracking.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Parse the JSON response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }

    throw new Error('Invalid response format');
  } catch (error) {
    console.error('Vitals analysis error:', error);
    throw new Error('Failed to analyze vitals data');
  }
};

const geminiService = { analyzeMedicalReport, generateHealthInsights };
export default geminiService;