# HealthMate – صحت کا Smart Dost

A bilingual (English + Roman Urdu) AI-powered personal health companion app using Gemini for reading and explaining medical reports.

## Features

- **Smart Report Reading**: AI reads PDFs and images directly using Gemini
- **Bilingual Insights**: Get explanations in English and Roman Urdu
- **Health Timeline**: Track vitals manually and view complete health journey
- **Secure Storage**: JWT authentication with encrypted data
- **File Upload**: Cloudinary integration for secure file storage

## Tech Stack

- **Frontend**: Next.js 15 + Tailwind CSS
- **Backend**: Node.js API Routes
- **Database**: MongoDB with Mongoose
- **AI**: Gemini 1.5 Pro (Multimodal)
- **Storage**: Cloudinary
- **Authentication**: JWT tokens

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
Create `.env.local` file with:
```bash
# Database
MONGODB_URI=your-mongodb-connection-string

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d

# Gemini AI
GEMINI_API_KEY=your-gemini-api-key

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### 3. Setup Services

#### MongoDB Atlas
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get connection string and add to `.env.local`

#### Gemini AI API
1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Get your API key
3. Add to `.env.local`

#### Cloudinary
1. Create account at [Cloudinary](https://cloudinary.com/)
2. Get your credentials from dashboard
3. Add to `.env.local`

### 4. Run Development Server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

```
my-app/
├── src/
│   ├── app/
│   │   ├── page.js                 # Homepage
│   │   ├── auth/
│   │   │   ├── login/page.js       # Login page
│   │   │   └── register/page.js    # Registration page
│   │   └── api/
│   │       ├── auth/               # Authentication APIs
│   │       ├── files/              # File upload APIs
│   │       ├── ai/                 # AI analysis APIs
│   │       └── vitals/             # Vitals tracking APIs
│   ├── lib/
│   │   ├── mongodb.js              # Database connection
│   │   ├── auth.js                 # JWT utilities
│   │   ├── cloudinary.js           # File storage
│   │   └── gemini.js               # AI integration
│   └── models/
│       ├── User.js                 # User schema
│       ├── File.js                 # File schema
│       ├── AiInsight.js            # AI analysis schema
│       └── Vitals.js               # Vitals tracking schema
```

## How It Works

1. **Upload Reports**: Users upload PDF or image files (lab reports, X-rays, prescriptions)
2. **AI Analysis**: Gemini AI reads and analyzes the medical content
3. **Bilingual Summary**: Get explanations in both English and Roman Urdu
4. **Health Insights**: Receive doctor questions, food recommendations, and health tips
5. **Timeline Tracking**: Manual vitals entry and complete health history

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Files
- `POST /api/files` - Upload medical report
- `GET /api/files` - Get user's files

### AI Analysis
- `POST /api/ai/analyze` - Analyze uploaded report
- `GET /api/ai/analyze` - Get analysis results

### Vitals
- `POST /api/vitals` - Add manual vitals entry
- `GET /api/vitals` - Get vitals history

## Security Features

- JWT-based authentication
- Signed URLs for file access
- Input validation and sanitization
- Medical disclaimers
- Data encryption in transit

## Deployment

### Vercel (Recommended)
1. Connect GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push

### Other Platforms
- Railway
- Render
- Heroku

## Important Disclaimers

⚠️ **Medical Disclaimer**: This AI analysis is for informational purposes only and should not replace professional medical advice. Always consult with your healthcare provider.

**Urdu**: Yeh AI analysis sirf jaankari ke liye hai aur professional medical advice ki jagah nahi le sakta. Hamesha apne doctor se mashwara karein.

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - feel free to use this project for learning and personal use.

---

**Built with ❤️ for making healthcare management easier for everyone.**
