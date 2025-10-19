import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { generateToken, createAuthResponse } from '@/lib/auth';

export async function POST(request) {
  try {
    await dbConnect();

    const { name, email, password, phone, dateOfBirth, gender, bloodGroup } = await request.json();

    // Validation
    if (!name || !email || !password) {
      return createAuthResponse(
        false,
        'Name, email, and password are required',
        null,
        400
      );
    }

    if (password.length < 6) {
      return createAuthResponse(
        false,
        'Password must be at least 6 characters long',
        null,
        400
      );
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return createAuthResponse(
        false,
        'User with this email already exists',
        null,
        409
      );
    }

    // Create new user
    const userData = {
      name,
      email,
      password,
    };

    // Add optional fields if provided
    if (phone) userData.phone = phone;
    if (dateOfBirth) userData.dateOfBirth = new Date(dateOfBirth);
    if (gender) userData.gender = gender;
    if (bloodGroup) userData.bloodGroup = bloodGroup;

    const user = await User.create(userData);

    // Generate JWT token
    const token = generateToken({
      userId: user._id,
      email: user.email,
      name: user.name,
    });

    // Return user data without password
    const userResponse = {
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      dateOfBirth: user.dateOfBirth,
      gender: user.gender,
      bloodGroup: user.bloodGroup,
      isEmailVerified: user.isEmailVerified,
      createdAt: user.createdAt,
    };

    return createAuthResponse(
      true,
      'User registered successfully',
      {
        user: userResponse,
        token,
      },
      201
    );
  } catch (error) {
    console.error('Registration error:', error);
    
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