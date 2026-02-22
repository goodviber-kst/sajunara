# Saju Analysis MVP

A production-ready Korean Saju (사주) analysis web app built with Next.js, TypeScript, and TailwindCSS.

## Features

- **Input Form**: Accepts birth date (required), birth time (optional), and gender (optional)
- **Mock LLM Analysis**: Tests with sample data before connecting to real LLM
- **Structured Output**: Returns analysis in JSON format with personality, career, relationships, health, and lucky elements
- **Beautiful UI**: Responsive design with gradient backgrounds and organized result cards
- **TypeScript**: Full type safety across the codebase

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Deployment**: Vercel-ready

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to test the app.

### 3. Test with Sample Data

- Birth Date: `1990-01-15`
- Birth Time: `14:30` (optional)
- Gender: `남성` or `여성` (optional)

Click "사주 분석하기" to see the mock results.

## Project Structure

```
saju-analysis/
├── app/
│   ├── api/analyze/route.ts    # API endpoint
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home page
│   └── globals.css             # Global styles
├── components/
│   ├── SajuForm.tsx            # Input form component
│   ├── SajuResults.tsx         # Results display
│   └── ResultsSection.tsx      # Individual result sections
├── lib/
│   ├── types.ts                # TypeScript interfaces
│   └── saju-prompt.ts          # Mock LLM & prompt template
├── public/                     # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## Integration with Real LLM

The app is pre-configured with placeholder comments for real LLM integration:

### Option 1: Anthropic Claude

```typescript
// In lib/saju-prompt.ts, uncomment analyzeSajuWithClaude()
// In app/api/analyze/route.ts, change:
// const analysis = await analyzeSajuWithClaude(body);
```

Add API key to `.env.local`:
```
ANTHROPIC_API_KEY=sk-ant-xxxxx
```

### Option 2: OpenAI GPT-4

Follow similar pattern in `lib/saju-prompt.ts` with OpenAI SDK.

## API Endpoint

### POST /api/analyze

**Request:**
```json
{
  "birthDate": "1990-01-15",
  "birthTime": "14:30",
  "gender": "남성"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "summary": "...",
    "personality": ["...", "..."],
    "career": ["...", "..."],
    "relationships": ["...", "..."],
    "health": ["...", "..."],
    "lucky_elements": ["...", "..."]
  }
}
```

## Deployment to Vercel

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Saju analysis MVP"
git remote add origin https://github.com/YOUR_USERNAME/saju-analysis.git
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Select your GitHub repository
4. Click "Import"
5. (Optional) Add environment variables under "Environment Variables"
6. Click "Deploy"

Your app is now live! 🚀

## Environment Variables

For development:
```bash
# .env.local
ANTHROPIC_API_KEY=your_key_here  # When integrating with Claude
OPENAI_API_KEY=your_key_here     # When integrating with OpenAI
```

For Vercel deployment:
- Add the same variables in Vercel project settings → Environment Variables

## Scripts

```bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Linting
npm run lint
```

## Notes

- **Mock Mode**: The app runs with sample data by default. This is perfect for UI/UX testing.
- **Stateless**: No database needed. Each analysis is independent.
- **Cultural Sensitivity**: The LLM prompt avoids deterministic claims about fate and respects Korean cultural traditions.

## Future Enhancements

- [ ] Connect to real LLM (Claude or GPT-4)
- [ ] Add caching for repeated analyses
- [ ] Create admin panel for prompt management
- [ ] Add analytics to track popular birth dates
- [ ] Implement user feedback system

## License

MIT
