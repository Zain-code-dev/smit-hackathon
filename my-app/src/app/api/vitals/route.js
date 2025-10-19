import dbConnect from '@/lib/mongodb';
import Vitals from '@/models/Vitals';
import { extractTokenFromRequest, getUserFromToken, createAuthResponse } from '@/lib/auth';
import { generateHealthInsights } from '@/lib/gemini';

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

    const vitalsData = await request.json();

    // Validation
    if (!vitalsData.date) {
      return createAuthResponse(
        false,
        'Date is required for vitals entry',
        null,
        400
      );
    }

    // Add user ID to vitals data
    vitalsData.userId = decoded.userId;
    vitalsData.date = new Date(vitalsData.date);

    // Create vitals entry
    const vitals = await Vitals.create(vitalsData);

    return createAuthResponse(
      true,
      'Vitals recorded successfully',
      { vitals },
      201
    );
  } catch (error) {
    console.error('Vitals creation error:', error);
    
    // Handle mongoose validation errors
    if (error.name === 'ValidationError') {
      const errorMessages = Object.values(error.errors).map(err => err.message);
      return createAuthResponse(
        false,
        errorMessages.join(', '),
        null,
        400
      );
    }
    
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
    const page = parseInt(url.searchParams.get('page')) || 1;
    const limit = parseInt(url.searchParams.get('limit')) || 10;
    const startDate = url.searchParams.get('startDate');
    const endDate = url.searchParams.get('endDate');
    const type = url.searchParams.get('type'); // 'recent', 'range', or 'all'

    const skip = (page - 1) * limit;

    // Build query
    const query = { userId: decoded.userId };

    if (type === 'recent') {
      // Get last 30 days
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      query.date = { $gte: thirtyDaysAgo };
    } else if (startDate && endDate) {
      // Get specific date range
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    } else if (startDate) {
      query.date = { $gte: new Date(startDate) };
    } else if (endDate) {
      query.date = { $lte: new Date(endDate) };
    }

    // Get vitals with pagination
    const vitals = await Vitals.find(query)
      .sort({ date: -1 })
      .skip(skip)
      .limit(limit);

    // Get total count for pagination
    const totalVitals = await Vitals.countDocuments(query);
    const totalPages = Math.ceil(totalVitals / limit);

    // Get summary statistics for the current query
    const stats = await Vitals.aggregate([
      { $match: query },
      {
        $group: {
          _id: null,
          avgSystolic: { $avg: '$bloodPressure.systolic' },
          avgDiastolic: { $avg: '$bloodPressure.diastolic' },
          avgFastingSugar: { $avg: '$bloodSugar.fasting' },
          avgWeight: { $avg: '$weight' },
          avgHeartRate: { $avg: '$heartRate' },
          totalEntries: { $sum: 1 }
        }
      }
    ]);

    const summary = stats.length > 0 ? {
      averages: {
        systolic: Math.round(stats[0].avgSystolic || 0),
        diastolic: Math.round(stats[0].avgDiastolic || 0),
        fastingSugar: Math.round(stats[0].avgFastingSugar || 0),
        weight: Math.round((stats[0].avgWeight || 0) * 10) / 10,
        heartRate: Math.round(stats[0].avgHeartRate || 0)
      },
      totalEntries: stats[0].totalEntries
    } : null;

    return createAuthResponse(
      true,
      'Vitals retrieved successfully',
      {
        vitals,
        summary,
        pagination: {
          currentPage: page,
          totalPages,
          totalVitals,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1,
        }
      },
      200
    );
  } catch (error) {
    console.error('Vitals fetch error:', error);
    
    return createAuthResponse(
      false,
      'Internal server error',
      null,
      500
    );
  }
}