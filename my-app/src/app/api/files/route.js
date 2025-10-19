import dbConnect from '@/lib/mongodb';
import File from '@/models/File';
import { extractTokenFromRequest, getUserFromToken, createAuthResponse } from '@/lib/auth';
import { uploadToCloudinary } from '@/lib/cloudinary';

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

    const formData = await request.formData();
    const file = formData.get('file');
    const reportType = formData.get('reportType');
    const reportDate = formData.get('reportDate');
    const doctorName = formData.get('doctorName');
    const hospitalName = formData.get('hospitalName');
    const description = formData.get('description');
    const tags = formData.get('tags');

    // Validation
    if (!file) {
      return createAuthResponse(
        false,
        'File is required',
        null,
        400
      );
    }

    if (!reportDate) {
      return createAuthResponse(
        false,
        'Report date is required',
        null,
        400
      );
    }

    // Validate file type and size
    const allowedTypes = [
      'application/pdf',
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/gif',
      'image/webp'
    ];

    if (!allowedTypes.includes(file.type)) {
      return createAuthResponse(
        false,
        'Invalid file type. Only PDF, JPEG, PNG, GIF, and WebP files are allowed.',
        null,
        400
      );
    }

    // Check file size (10MB limit)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      return createAuthResponse(
        false,
        'File size too large. Maximum size allowed is 10MB.',
        null,
        400
      );
    }

    // Upload to Cloudinary
    const uploadResult = await uploadToCloudinary(file, 'healthmate/medical-reports');

    // Determine file type
    let fileType = 'document';
    if (file.type === 'application/pdf') {
      fileType = 'pdf';
    } else if (file.type.startsWith('image/')) {
      fileType = 'image';
    }

    // Create file record in database
    const fileData = {
      userId: decoded.userId,
      filename: `${Date.now()}_${file.name}`,
      originalName: file.name,
      fileType,
      mimeType: file.type,
      fileSize: file.size,
      cloudinaryUrl: uploadResult.url,
      cloudinaryPublicId: uploadResult.publicId,
      reportType: reportType || 'other',
      reportDate: new Date(reportDate),
    };

    // Add optional fields
    if (doctorName) fileData.doctorName = doctorName;
    if (hospitalName) fileData.hospitalName = hospitalName;
    if (description) fileData.description = description;
    if (tags) {
      fileData.tags = tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
    }

    const savedFile = await File.create(fileData);

    return createAuthResponse(
      true,
      'File uploaded successfully',
      {
        file: {
          id: savedFile._id,
          filename: savedFile.filename,
          originalName: savedFile.originalName,
          fileType: savedFile.fileType,
          fileSize: savedFile.fileSize,
          reportType: savedFile.reportType,
          reportDate: savedFile.reportDate,
          doctorName: savedFile.doctorName,
          hospitalName: savedFile.hospitalName,
          description: savedFile.description,
          tags: savedFile.tags,
          createdAt: savedFile.createdAt,
        }
      },
      201
    );
  } catch (error) {
    console.error('File upload error:', error);
    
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
    const reportType = url.searchParams.get('reportType');
    const sortBy = url.searchParams.get('sortBy') || 'reportDate';
    const sortOrder = url.searchParams.get('sortOrder') || 'desc';

    const skip = (page - 1) * limit;

    // Build query
    const query = { userId: decoded.userId };
    if (reportType && reportType !== 'all') {
      query.reportType = reportType;
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Get files with pagination
    const files = await File.find(query)
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .select('-cloudinaryPublicId'); // Don't expose Cloudinary public ID

    // Get total count for pagination
    const totalFiles = await File.countDocuments(query);
    const totalPages = Math.ceil(totalFiles / limit);

    return createAuthResponse(
      true,
      'Files retrieved successfully',
      {
        files,
        pagination: {
          currentPage: page,
          totalPages,
          totalFiles,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1,
        }
      },
      200
    );
  } catch (error) {
    console.error('Files fetch error:', error);
    
    return createAuthResponse(
      false,
      'Internal server error',
      null,
      500
    );
  }
}