import express from 'express';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import File from '../models/File.js';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const router = express.Router();

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Test Cloudinary configuration
console.log('Cloudinary Config Check:', {
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME ? 'Set' : 'Missing',
  api_key: process.env.CLOUDINARY_API_KEY ? 'Set' : 'Missing',
  api_secret: process.env.CLOUDINARY_API_SECRET ? 'Set' : 'Missing',
});

// Configure multer for file upload
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE) || 10485760, // 10MB
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = process.env.ALLOWED_FILE_TYPES?.split(',') || [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/gif',
      'image/webp',
      'application/pdf'
    ];
    
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type'), false);
    }
  },
});

// Auth middleware
const auth = (req, res, next) => {
  const authorization = req.headers.authorization;
  if (!authorization || !authorization.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Access token is required',
    });
  }

  try {
    const token = authorization.substring(7);
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token',
    });
  }
};

// @route   POST /api/files/upload
// @desc    Upload medical report file
// @access  Private
router.post('/upload', auth, upload.single('file'), async (req, res) => {
  try {
    console.log('File upload request received');
    console.log('Headers:', req.headers);
    console.log('Body:', req.body);
    console.log('File:', req.file ? { name: req.file.originalname, size: req.file.size, type: req.file.mimetype } : 'No file');

    if (!req.file) {
      console.log('No file uploaded');
      return res.status(400).json({
        success: false,
        message: 'File is required',
      });
    }

    const { reportType, reportDate, doctorName, hospitalName, description, tags } = req.body;
    console.log('Form data:', { reportType, reportDate, doctorName, hospitalName, description, tags });

    if (!reportDate) {
      return res.status(400).json({
        success: false,
        message: 'Report date is required',
      });
    }

    // Upload to Cloudinary
    const base64 = req.file.buffer.toString('base64');
    const dataURI = `data:${req.file.mimetype};base64,${base64}`;

    const uploadOptions = {
      folder: 'healthmate/medical-reports',
      resource_type: 'auto',
      public_id: `healthmate_${Date.now()}`,
      overwrite: true,
    };

    const result = await cloudinary.uploader.upload(dataURI, uploadOptions);

    // Determine file type
    let fileType = 'document';
    if (req.file.mimetype === 'application/pdf') {
      fileType = 'pdf';
    } else if (req.file.mimetype.startsWith('image/')) {
      fileType = 'image';
    }

    // Create file record
    const fileData = {
      userId: req.user.userId,
      filename: `${Date.now()}_${req.file.originalname}`,
      originalName: req.file.originalname,
      fileType,
      mimeType: req.file.mimetype,
      fileSize: req.file.size,
      cloudinaryUrl: result.secure_url,
      cloudinaryPublicId: result.public_id,
      reportType: reportType || 'other',
      reportDate: new Date(reportDate),
    };

    if (doctorName) fileData.doctorName = doctorName;
    if (hospitalName) fileData.hospitalName = hospitalName;
    if (description) fileData.description = description;
    if (tags) {
      fileData.tags = tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
    }

    const savedFile = await File.create(fileData);

    res.status(201).json({
      success: true,
      message: 'File uploaded successfully',
      data: { file: savedFile },
    });
  } catch (error) {
    console.error('File upload error:', error);
    console.error('Error stack:', error.stack);
    
    // Send more specific error message
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Validation error: ' + error.message,
      });
    }
    
    if (error.message.includes('Cloudinary')) {
      return res.status(500).json({
        success: false,
        message: 'File upload service error: ' + error.message,
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Internal server error: ' + error.message,
    });
  }
});

// @route   GET /api/files
// @desc    Get user's files
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const { page = 1, limit = 10, reportType, sortBy = 'reportDate', sortOrder = 'desc' } = req.query;
    
    const skip = (page - 1) * limit;
    
    // Build query
    const query = { userId: req.user.userId };
    if (reportType && reportType !== 'all') {
      query.reportType = reportType;
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const files = await File.find(query)
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit))
      .select('-cloudinaryPublicId');

    const totalFiles = await File.countDocuments(query);
    const totalPages = Math.ceil(totalFiles / limit);

    res.json({
      success: true,
      message: 'Files retrieved successfully',
      data: {
        files,
        pagination: {
          currentPage: parseInt(page),
          totalPages,
          totalFiles,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1,
        }
      },
    });
  } catch (error) {
    console.error('Files fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
});

// @route   GET /api/files/:id
// @desc    Get single file by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    
    const file = await File.findOne({ 
      _id: id, 
      userId: req.user.userId 
    }).select('-cloudinaryPublicId');

    if (!file) {
      return res.status(404).json({
        success: false,
        message: 'File not found',
      });
    }

    res.json({
      success: true,
      message: 'File retrieved successfully',
      file
    });
  } catch (error) {
    console.error('File fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
});

export default router;