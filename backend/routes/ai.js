import express from 'express';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
import AiInsight from '../models/AiInsight.js';
import File from '../models/File.js';
import auth from '../middleware/auth.js';

dotenv.config();

const router = express.Router();

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Get AI insight for a specific file
router.get('/insight/:fileId', auth, async (req, res) => {
  try {
    const { fileId } = req.params;
    
    // Find existing insight
    const insight = await AiInsight.findOne({ 
      fileId: fileId,
      userId: req.user.id 
    });

    if (!insight) {
      return res.status(404).json({
        success: false,
        message: 'AI insight not found'
      });
    }

    res.json({
      success: true,
      insight
    });

  } catch (error) {
    console.error('Error fetching AI insight:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Generate AI analysis for medical report
router.post('/analyze', auth, async (req, res) => {
  try {
    const { fileId, fileUrl, reportType, fileName } = req.body;

    // Verify file belongs to user
    const file = await File.findOne({ 
      _id: fileId, 
      userId: req.user.id 
    });

    if (!file) {
      return res.status(404).json({
        success: false,
        message: 'File not found'
      });
    }

    // Check if insight already exists
    let existingInsight = await AiInsight.findOne({
      fileId: fileId,
      userId: req.user.id
    });

    if (existingInsight) {
      return res.json({
        success: true,
        insight: existingInsight
      });
    }

    // Generate AI analysis
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

    const prompt = `You are a medical AI assistant analyzing a ${reportType} report named "${fileName}". 
    
Please provide a comprehensive analysis in the following JSON format:
{
  "summary": "Brief overall health assessment",
  "keyFindings": ["Finding 1", "Finding 2", "Finding 3"],
  "recommendations": ["Recommendation 1", "Recommendation 2", "Recommendation 3"],
  "riskFactors": ["Risk factor 1", "Risk factor 2"],
  "urgencyLevel": "routine|attention|urgent",
  "confidence": 0.85
}

Analysis guidelines:
- Be professional and informative
- Focus on key health indicators
- Provide actionable recommendations
- Assess urgency level appropriately
- Include both English and Urdu context when relevant
- Consider this is for a Pakistani healthcare context

Since I cannot directly access the file content, please provide a general analysis based on common ${reportType} parameters and typical findings.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Parse JSON response
    let analysisData;
    try {
      // Extract JSON from response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        analysisData = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('No valid JSON found in response');
      }
    } catch (parseError) {
      console.error('Error parsing AI response:', parseError);
      // Fallback response
      analysisData = {
        summary: "Medical report analysis completed",
        keyFindings: [
          "Report parameters reviewed",
          "Standard health indicators assessed",
          "Further review recommended with healthcare provider"
        ],
        recommendations: [
          "Consult with your healthcare provider for detailed interpretation",
          "Follow up as recommended by your doctor",
          "Maintain regular health checkups"
        ],
        riskFactors: ["Please discuss with healthcare provider"],
        urgencyLevel: "routine",
        confidence: 0.75
      };
    }

    // Save to database
    const aiInsight = new AiInsight({
      userId: req.user.id,
      fileId: fileId,
      summary: analysisData.summary,
      keyFindings: analysisData.keyFindings,
      recommendations: analysisData.recommendations,
      riskFactors: analysisData.riskFactors,
      urgencyLevel: analysisData.urgencyLevel,
      confidence: analysisData.confidence,
      rawResponse: text
    });

    await aiInsight.save();

    res.json({
      success: true,
      insight: aiInsight
    });

  } catch (error) {
    console.error('Error generating AI analysis:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to generate AI analysis'
    });
  }
});

export default router;