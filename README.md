# 🤖 AI Financial Advisor - Smart Investment Chatbot

A beautiful, modern financial chatbot built with **Next.js**, **React**, and **TypeScript** that provides personalized investment guidance and financial advice.

![Financial Chatbot](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

- 💬 **Interactive Chat Interface** - Modern, responsive chatbot UI with smooth animations
- 📊 **Investment Recommendations** - Personalized portfolio suggestions based on user profile
- 🎯 **Risk Assessment** - Conservative, moderate, and aggressive investment strategies
- �� **Asset Allocation** - Visual portfolio breakdowns with percentage allocations
- 🏦 **Multiple Investment Types** - Stocks, bonds, REITs, cryptocurrency, and more
- 🎨 **Beautiful UI/UX** - Gradient designs, glass-morphism effects, and smooth transitions
- 🌓 **Dark Mode Support** - Automatic dark/light theme switching
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd /Users/premprasad/Desktop/chat
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **UI Components:** Custom React components

## 📁 Project Structure

```
chat/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with metadata
│   │   ├── page.tsx             # Home page with chatbot
│   │   └── globals.css          # Global styles and Tailwind config
│   ├── components/
│   │   ├── FinancialChatbot.tsx # Main chatbot component
│   │   ├── ChatMessage.tsx      # Individual message component
│   │   └── InvestmentCard.tsx   # Investment recommendation card
│   └── lib/
│       └── chatbot.ts           # AI response logic and types
├── public/                      # Static assets
├── .github/
│   └── copilot-instructions.md  # GitHub Copilot instructions
└── package.json                 # Dependencies and scripts
```

## 💡 Features Breakdown

### Investment Topics Covered

1. **Getting Started**
   - Beginner investment strategies
   - Emergency fund planning
   - Index fund basics

2. **Asset Classes**
   - Stocks & Equity Funds
   - Bonds & Fixed Income
   - Real Estate (REITs)
   - Cryptocurrency

3. **Retirement Planning**
   - 401(k) strategies
   - IRA accounts (Roth & Traditional)
   - Age-based allocation

4. **Risk Management**
   - Conservative portfolios
   - Moderate balanced portfolios
   - Aggressive growth portfolios

5. **Portfolio Management**
   - Asset allocation
   - Diversification strategies
   - Rebalancing guidance

## 🎨 UI Components

### FinancialChatbot
The main chatbot interface featuring:
- Gradient header with quick action buttons
- Scrollable message history
- Real-time typing indicators
- Message input with keyboard support

### ChatMessage
Individual message components with:
- User/AI avatars with gradient backgrounds
- Timestamp display
- Support for investment recommendations

### InvestmentCard
Beautiful cards displaying:
- Investment type with colored headers
- Risk level and timeline indicators
- Asset allocation with progress bars
- Expected return information

## 🔧 Customization

### Adding New Investment Topics

Edit `src/lib/chatbot.ts` and add new conditional logic:

```typescript
if (input.includes('your-topic')) {
  return {
    content: 'Your advice here',
    recommendation: {
      type: 'Investment Type',
      description: 'Description',
      risk: 'Medium',
      timeline: '5-10 years',
      allocation: [...],
      expectedReturn: '8-10% annually',
    },
  };
}
```

### Styling

Modify colors in `src/app/globals.css`:

```css
:root {
  --primary: #10b981;      /* Emerald green */
  --secondary: #3b82f6;    /* Blue */
  --accent: #8b5cf6;       /* Purple */
}
```

## 📝 Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy with one click!

### Other Platforms

The app can be deployed to any platform supporting Next.js:
- Netlify
- AWS Amplify
- Digital Ocean
- Railway

## ⚠️ Disclaimer

This chatbot provides educational information only and should not be considered professional financial advice. Always consult with a certified financial advisor before making investment decisions.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Add new investment topics
- Improve UI/UX
- Fix bugs
- Add tests

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons by [Lucide](https://lucide.dev/)
- Animations by [Framer Motion](https://www.framer.com/motion/)

---

Made with ❤️ for smart investors
