import dbConnect from '@/lib/mongodb';
import File from '@/models/File';
import AiInsight from '@/models/AiInsight';
import { extractTokenFromRequest, getUserFromToken, createAuthResponse } from '@/lib/auth';
import { analyzeMedicalReport } from '@/lib/gemini';

export async function POST(request) {
  try {
    await dbConnect();

    const token = extractTokenFromRequest(request);
    if (!token) {
      return createAuthResponse(
        false,
        'Access token is required',
        null,
        401
      );
    }

    const decoded = getUserFromToken(token);
    if (!decoded) {
      return createAuthResponse(
        false,
        'Invalid or expired token',
        null,
        401
      );
    }

    const { fileId } = await request.json();

    if (!fileId) {
      return createAuthResponse(
        false,
        'File ID is required',
        null,
        400
      );
    }

    // Find the file
    const file = await File.findById(fileId);
    if (!file) {
      return createAuthResponse(
        false,
        'File not found',
        null,
        404
      );
    }

    // Check if user owns the file
    if (file.userId.toString() !== decoded.userId) {
      return createAuthResponse(
        false,
        'Access denied',
        null,
        403
      );
    }

    // Check if analysis already exists
    const existingInsight = await AiInsight.findOne({ fileId, userId: decoded.userId });
    if (existingInsight) {
      return createAuthResponse(
        true,
        'AI analysis already exists for this file',
        { insight: existingInsight },
        200
      );
    }

    // Start AI analysis
    const startTime = Date.now();
    
    try {
      const analysis = await analyzeMedicalReport(
        file.cloudinaryUrl,
        file.fileType,
        file.reportType
      );

      const processingTime = Date.now() - startTime;

      // Save AI insight to database
      const aiInsight = await AiInsight.create({
        userId: decoded.userId,
        fileId: file._id,
        summary: analysis.summary,
        keyFindings: analysis.keyFindings || [],
        abnormalValues: analysis.abnormalValues || [],
        doctorQuestions: analysis.doctorQuestions || [],
        foodRecommendations: analysis.foodRecommendations || { avoid: [], recommended: [] },
        homeRemedies: analysis.homeRemedies || [],
        overallRiskLevel: analysis.overallRiskLevel || 'low',
        confidence: analysis.confidence || 70,
        processingTime,
        geminiResponse: analysis,
      });

      // Mark file as processed
      await File.findByIdAndUpdate(fileId, {
        isProcessed: true,
        processingError: null,
      });

      return createAuthResponse(
        true,
        'AI analysis completed successfully',
        { insight: aiInsight },
        201
      );
    } catch (aiError) {
      console.error('AI analysis failed:', aiError);
      
      // Mark file as having processing error
      await File.findByIdAndUpdate(fileId, {
        isProcessed: false,
        processingError: aiError.message,
      });

      return createAuthResponse(
        false,
        'AI analysis failed: ' + aiError.message,
        null,
        500
      );
    }
  } catch (error) {
    console.error('AI analysis endpoint error:', error);
    
    return createAuthResponse(
      false,
      'Internal server error',
      null,
      500
    );
  }
}

export async function GET(request) {
  try {
    await dbConnect();

    const token = extractTokenFromRequest(request);
    if (!token) {
      return createAuthResponse(
        false,
        'Access token is required',
        null,
        401
      );
    }

    const decoded = getUserFromToken(token);
    if (!decoded) {
      return createAuthResponse(
        false,
        'Invalid or expired token',
        null,
        401
      );
    }

    const url = new URL(request.url);
    const fileId = url.searchParams.get('fileId');
    const page = parseInt(url.searchParams.get('page')) || 1;
    const limit = parseInt(url.searchParams.get('limit')) || 10;

    if (fileId) {
      // Get specific file analysis
      const insight = await AiInsight.findOne({ 
        fileId, 
        userId: decoded.userId 
      }).populate('fileId', 'originalName reportType reportDate');

      if (!insight) {
        return createAuthResponse(
          false,
          'AI analysis not found for this file',
          null,
          404
        );
      }

      return createAuthResponse(
        true,
        'AI analysis retrieved successfully',
        { insight },
        200
      );
    } else {
      // Get all analyses with pagination
      const skip = (page - 1) * limit;

      const insights = await AiInsight.find({ userId: decoded.userId })
        .populate('fileId', 'originalName reportType reportDate')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

      const totalInsights = await AiInsight.countDocuments({ userId: decoded.userId });
      const totalPages = Math.ceil(totalInsights / limit);

      return createAuthResponse(
        true,
        'AI analyses retrieved successfully',
        {
          insights,
          pagination: {
            currentPage: page,
            totalPages,
            totalInsights,
            hasNextPage: page < totalPages,
            hasPrevPage: page > 1,
          }
        },
        200
      );
    }
  } catch (error) {
    console.error('AI insights fetch error:', error);
    
    return createAuthResponse(
      false,
      'Internal server error',
      null,
      500
    );
  }
}