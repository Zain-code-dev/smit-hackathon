import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { extractTokenFromRequest, getUserFromToken, createAuthResponse } from '@/lib/auth';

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

    // Find user by ID
    const user = await User.findById(decoded.userId);
    if (!user) {
      return createAuthResponse(
        false,
        'User not found',
        null,
        404
      );
    }

    // Return user data without password
    const userResponse = {
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      dateOfBirth: user.dateOfBirth,
      gender: user.gender,
      bloodGroup: user.bloodGroup,
      emergencyContact: user.emergencyContact,
      profilePicture: user.profilePicture,
      isEmailVerified: user.isEmailVerified,
      createdAt: user.createdAt,
    };

    return createAuthResponse(
      true,
      'User profile retrieved successfully',
      { user: userResponse },
      200
    );
  } catch (error) {
    console.error('Profile fetch error:', error);
    
    return createAuthResponse(
      false,
      'Internal server error',
      null,
      500
    );
  }
}

export async function PUT(request) {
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

    const { name, phone, dateOfBirth, gender, bloodGroup, emergencyContact } = await request.json();

    // Find user by ID
    const user = await User.findById(decoded.userId);
    if (!user) {
      return createAuthResponse(
        false,
        'User not found',
        null,
        404
      );
    }

    // Update user data
    const updateData = {};
    if (name) updateData.name = name;
    if (phone) updateData.phone = phone;
    if (dateOfBirth) updateData.dateOfBirth = new Date(dateOfBirth);
    if (gender) updateData.gender = gender;
    if (bloodGroup) updateData.bloodGroup = bloodGroup;
    if (emergencyContact) updateData.emergencyContact = emergencyContact;

    const updatedUser = await User.findByIdAndUpdate(
      decoded.userId,
      updateData,
      { new: true, runValidators: true }
    );

    // Return updated user data without password
    const userResponse = {
      id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      phone: updatedUser.phone,
      dateOfBirth: updatedUser.dateOfBirth,
      gender: updatedUser.gender,
      bloodGroup: updatedUser.bloodGroup,
      emergencyContact: updatedUser.emergencyContact,
      profilePicture: updatedUser.profilePicture,
      isEmailVerified: updatedUser.isEmailVerified,
      createdAt: updatedUser.createdAt,
    };

    return createAuthResponse(
      true,
      'Profile updated successfully',
      { user: userResponse },
      200
    );
  } catch (error) {
    console.error('Profile update error:', error);
    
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