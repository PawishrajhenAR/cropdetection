# 🌾 Crop Disease Detection Application

A full-stack Next.js application that uses Google's Gemini AI to detect crop diseases and recommend appropriate fertilizers. Simply upload an image of your crop, and the AI will identify the crop type, detect any diseases, and provide personalized fertilizer recommendations.

## Features

- 🖼️ **Image Upload**: Drag-and-drop or click to upload crop images
- 🔍 **Crop Identification**: Automatically identifies the type of crop
- 🦠 **Disease Detection**: Detects diseases and their severity
- 🌱 **Fertilizer Recommendations**: Provides specific fertilizer recommendations based on crop and disease
- 💊 **Treatment Guidelines**: Offers treatment and care instructions

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS
- **AI**: Google Gemini Pro Vision API
- **Deployment Ready**: Configured for Vercel deployment

## Prerequisites

- Node.js 18+ installed
- A Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

## Setup Instructions

1. **Clone or navigate to the project directory**
   ```bash
   cd cropdetection
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
   
   Replace `your_gemini_api_key_here` with your actual Gemini API key.

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## How to Use

1. **Upload Image**: Click the upload area or drag and drop an image of your crop
2. **Wait for Analysis**: The AI will analyze the image (this may take a few seconds)
3. **View Results**: 
   - See the identified crop type
   - Check the disease status and severity
   - Review fertilizer recommendations
   - Read treatment guidelines

## Project Structure

```
cropdetection/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts       # API endpoint for image analysis
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Main page component
├── components/
│   ├── ImageUpload.tsx        # Image upload component
│   └── AnalysisResults.tsx   # Results display component
├── .env.example              # Example environment variables
├── package.json              # Dependencies
└── README.md                 # This file
```

## API Endpoint

The application includes a Next.js API route at `/api/analyze` that:
- Accepts image uploads via FormData
- Processes images using Gemini Pro Vision
- Returns structured JSON with crop, disease, and fertilizer recommendations

## Building for Production

```bash
npm run build
npm start
```

## Deployment

This application is ready to deploy on Vercel:

1. Push your code to GitHub
2. Import your repository to Vercel
3. Add your `GEMINI_API_KEY` in Vercel's environment variables
4. Deploy!

## Troubleshooting

- **"Gemini API key not configured"**: Make sure you've created `.env.local` with your API key
- **Image upload fails**: Ensure the image is in a supported format (PNG, JPG, JPEG) and under 10MB
- **Analysis returns errors**: Check your API key is valid and you have quota remaining

## License

MIT License - feel free to use this project for your own purposes.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
