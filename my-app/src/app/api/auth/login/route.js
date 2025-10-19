import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { generateToken, createAuthResponse } from '@/lib/auth';

export async function POST(request) {
  try {
    await dbConnect();

    const { email, password } = await request.json();

    // Validation
    if (!email || !password) {
      return createAuthResponse(
        false,
        'Email and password are required',
        null,
        400
      );
    }

    // Find user by email (include password for comparison)
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return createAuthResponse(
        false,
        'Invalid email or password',
        null,
        401
      );
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return createAuthResponse(
        false,
        'Invalid email or password',
        null,
        401
      );
    }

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
      emergencyContact: user.emergencyContact,
      profilePicture: user.profilePicture,
      isEmailVerified: user.isEmailVerified,
      createdAt: user.createdAt,
    };

    return createAuthResponse(
      true,
      'Login successful',
      {
        user: userResponse,
        token,
      },
      200
    );
  } catch (error) {
    console.error('Login error:', error);
    
    return createAuthResponse(
      false,
      'Internal server error',
      null,
      500
    );
  }
}