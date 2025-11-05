# NotebookNavigator 🎯

**Find Your Perfect Laptop with AI-Powered Recommendations**

NotebookNavigator is an intelligent, interactive web application that helps users find the best laptop for their needs. Built with Next.js and powered by Claude AI, it provides personalized laptop recommendations through an intuitive questionnaire flow.

![Next.js](https://img.shields.io/badge/Next.js-16.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38bdf8)
![Claude AI](https://img.shields.io/badge/Claude-3.5%20Sonnet-9333ea)

## ✨ Features

- **Interactive Questionnaire**: Clean, mobile-first UI with progressive questions
- **AI-Powered Analysis**: Claude AI analyzes user requirements and provides intelligent recommendations
- **Personalized Results**: Get 3-5 laptops ranked by match score with detailed pros/cons
- **Side-by-Side Comparison**: Compare multiple laptops with comprehensive spec tables
- **Session Persistence**: Answers saved locally - resume anytime within 24 hours
- **Responsive Design**: Beautiful on mobile, tablet, and desktop
- **Smooth Animations**: Polished transitions using Framer Motion
- **Curated Database**: 25+ carefully selected laptops with detailed specs

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- An [Anthropic API key](https://console.anthropic.com/)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/NotebookNavigator.git
   cd NotebookNavigator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```

   Edit `.env.local` and add your Anthropic API key:
   ```env
   ANTHROPIC_API_KEY=your_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
NotebookNavigator/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts          # Claude AI integration endpoint
│   ├── compare/
│   │   └── page.tsx              # Laptop comparison view
│   ├── results/
│   │   └── page.tsx              # Results page with recommendations
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page with questionnaire
├── components/
│   ├── Button.tsx                # Reusable button component
│   ├── LaptopCard.tsx            # Laptop recommendation card
│   ├── Loading.tsx               # Loading spinner component
│   ├── ProgressBar.tsx           # Question progress indicator
│   ├── QuestionCard.tsx          # Question display component
│   └── Welcome.tsx               # Welcome screen
├── data/
│   └── laptops.json              # Laptop database
├── lib/
│   ├── questions.ts              # Question flow configuration
│   ├── types.ts                  # TypeScript type definitions
│   └── utils.ts                  # Utility functions (localStorage, etc.)
├── public/                       # Static assets
├── .env.local.example            # Environment variables template
├── next.config.ts                # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Dependencies and scripts
```

## 🤖 Claude AI Integration

### How It Works

1. **User completes questionnaire** → Answers stored in localStorage
2. **Navigate to results** → Answers sent to `/api/analyze` endpoint
3. **Claude analyzes requirements** → Matches user needs with laptop database
4. **Returns ranked recommendations** → Each with match score, reasoning, pros/cons

### API Endpoint: `/api/analyze`

**Request:**
```typescript
POST /api/analyze
Content-Type: application/json

{
  "answers": {
    "budget": "1000-1500",
    "primary-use": ["development", "creative"],
    "os-preference": "macos",
    // ... other answers
  }
}
```

**Response:**
```typescript
{
  "summary": "Based on your needs, here are the best laptops...",
  "recommendations": [
    {
      "laptop": { /* full laptop object */ },
      "matchScore": 95,
      "reasoning": "This laptop is perfect because...",
      "pros": ["Excellent for development", "Great display", ...],
      "cons": ["Pricey", "Limited upgradeability"]
    }
  ],
  "alternativeConsiderations": "You might also consider..."
}
```

### Prompt Engineering

The Claude prompt (in `app/api/analyze/route.ts`) considers:

- Budget constraints
- Primary use cases and performance requirements
- OS preference
- Screen size and portability needs
- Battery life requirements
- Storage and RAM needs
- Special features (touchscreen, fingerprint, etc.)
- Upgradeability preferences
- Brand preferences

**Key prompt strategies:**

- Structured JSON output for reliable parsing
- Explicit instructions to use exact laptop IDs
- Balanced scoring that considers ALL requirements
- Honest trade-off analysis (pros AND cons)
- Value-for-money considerations

### Rate Limiting & Caching

**Current implementation:**
- No caching (each analysis is fresh)
- No rate limiting (relies on Anthropic's API limits)

**Recommended for production:**

1. **Add request caching:**
   ```typescript
   // Cache results based on answer hash
   const answerHash = hashAnswers(answers);
   const cached = await redis.get(answerHash);
   if (cached) return cached;
   ```

2. **Implement rate limiting:**
   ```typescript
   // Use Vercel KV or Upstash
   const remaining = await ratelimit.limit(clientIp);
   if (!remaining.success) {
     return NextResponse.json(
       { error: 'Too many requests' },
       { status: 429 }
     );
   }
   ```

3. **Add retry logic:**
   ```typescript
   // Retry on API failures
   const response = await retryWithBackoff(() =>
     anthropic.messages.create(...)
   );
   ```

### Cost Estimation

**Per recommendation request:**
- Input: ~3,000-5,000 tokens (prompt + database)
- Output: ~800-1,200 tokens (recommendations)
- **Cost per request**: ~$0.02-0.04 USD

**For 1,000 users/month**: ~$20-40 USD

## 📊 Laptop Database

### Current Database

- Location: `data/laptops.json`
- Size: 25+ laptops
- Coverage: Budget ($479) to Premium ($3,499)
- Brands: Apple, Dell, Lenovo, HP, ASUS, MSI, Razer, Acer, LG, Microsoft, Samsung, Framework, Gigabyte, Google

### Adding New Laptops

Edit `data/laptops.json` and add entries following this structure:

```json
{
  "id": "unique-laptop-id",
  "brand": "Brand Name",
  "model": "Model Name",
  "price": 1299,
  "currency": "USD",
  "processor": "Intel Core i7-13700H",
  "processorGeneration": "13th Gen",
  "ram": 16,
  "storage": 512,
  "storageType": "SSD",
  "gpu": "NVIDIA GeForce RTX 4050",
  "screenSize": 15.6,
  "resolution": "1920x1080",
  "refreshRate": 144,
  "touchscreen": false,
  "weight": 2.2,
  "batteryLife": 8,
  "os": "Windows",
  "ports": ["USB-C", "HDMI", "USB-A"],
  "wifi": "Wi-Fi 6",
  "bluetooth": "5.3",
  "webcam": true,
  "fingerprint": true,
  "backlit_keyboard": true,
  "upgradableRam": true,
  "upgradableStorage": true,
  "primaryUseCase": ["Gaming", "Creative Work"],
  "purchaseUrl": "https://...",
  "year": 2024
}
```

### Automated Updates (Future Enhancement)

**Option 1: API Integration**
```typescript
// Example: Best Buy API
const response = await fetch('https://api.bestbuy.com/v1/products', {
  params: { category: 'laptops', apiKey: process.env.BESTBUY_API_KEY }
});
```

**Option 2: Web Scraping**
```typescript
// Example: Puppeteer scraping
import puppeteer from 'puppeteer';

async function scrapeLaptops() {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto('https://...');
  // Extract laptop data
}
```

**Option 3: Manual Curation**
- Update quarterly with latest models
- Use manufacturer spec sheets
- Verify pricing from retailer websites
- Focus on popular, well-reviewed models

### Data Quality Guidelines

1. **Pricing**: Update quarterly (market prices fluctuate)
2. **Specs**: Use manufacturer specifications (accurate)
3. **URLs**: Link to manufacturer pages (more stable than retailers)
4. **Year**: Include release year for relevance
5. **Use Cases**: Tag appropriately for accurate matching

## 🎨 UI/UX Design

### Design Inspiration

Based on **Superlist** and **Fuse** mobile apps:

- Clean, minimal interface
- Progressive disclosure (one question at a time)
- Smooth transitions and animations
- Card-based layouts
- Mobile-first responsive design
- Subtle shadows and gradients
- Clear visual hierarchy

### Customization

**Colors** (edit `tailwind.config.ts`):
```typescript
colors: {
  primary: {
    500: '#0ea5e9', // Your brand color
    600: '#0284c7',
    // ... other shades
  }
}
```

**Typography** (edit `app/globals.css`):
```css
body {
  font-family: 'Your Font', sans-serif;
}
```

**Animations** (edit component files):
```typescript
// Framer Motion variants
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.3 }}
```

## 🔧 Configuration

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `ANTHROPIC_API_KEY` | Yes | Your Anthropic API key from console.anthropic.com |

### Next.js Config

See `next.config.ts` for configuration options:
- React strict mode
- Image optimization
- Build settings

### TypeScript Config

See `tsconfig.json` for TypeScript settings:
- Strict mode enabled
- Path aliases (`@/*` → root)
- Modern ES target

## 📦 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Add environment variable: `ANTHROPIC_API_KEY`
   - Deploy!

3. **Automatic deployments**
   - Every push to `main` triggers a new deployment
   - Preview deployments for pull requests

### Deploy to Netlify

1. **Build command**: `npm run build`
2. **Publish directory**: `.next`
3. **Add environment variables** in Netlify dashboard

### Self-Hosting

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 🛠️ Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

### Adding New Questions

Edit `lib/questions.ts`:

```typescript
{
  id: 'my-new-question',
  question: 'What is your question?',
  type: 'select', // or 'multiselect', 'range', 'input'
  options: [
    { value: 'option1', label: 'Option 1', description: '...' },
    { value: 'option2', label: 'Option 2', description: '...' }
  ],
  helpText: 'Additional context for users',
  required: true
}
```

### Modifying Claude Prompt

Edit `app/api/analyze/route.ts` → `buildAnalysisPrompt()` function:

- Add new criteria to consider
- Adjust scoring priorities
- Change output format
- Add guardrails

## 🚀 Future Enhancements

### Planned Features

- [ ] User accounts and saved searches
- [ ] Email recommendations to users
- [ ] Tablet and desktop recommendations
- [ ] Price tracking and alerts
- [ ] User reviews and ratings
- [ ] Affiliate links for monetization
- [ ] Advanced filters in results
- [ ] Export comparison as PDF
- [ ] Multi-language support
- [ ] Dark mode toggle

### Extensibility Ideas

**Support Other Devices:**
```typescript
// lib/devices/tablets.ts
// lib/devices/desktops.ts
// Reuse same architecture
```

**Add User Accounts:**
```typescript
// Use NextAuth.js
import NextAuth from 'next-auth';
// Save searches, favorites, history
```

**Monetization:**
```typescript
// Add affiliate links
purchaseUrl: 'https://affiliate.link/...'
// Track conversions
```

## 📝 License

MIT License - see [LICENSE](LICENSE) file for details

## 🤝 Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 💬 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/NotebookNavigator/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/NotebookNavigator/discussions)

## 🙏 Acknowledgments

- **Claude AI** by Anthropic for intelligent recommendations
- **Next.js** team for the amazing framework
- **Tailwind CSS** for beautiful styling
- **Framer Motion** for smooth animations
- **Superlist** and **Fuse** for design inspiration

---

**Built with ❤️ using Next.js and Claude AI**
