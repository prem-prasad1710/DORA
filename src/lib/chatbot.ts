import { Message, InvestmentRecommendation, UserProfile } from '@/types/chat';

interface ExtractedProfile {
  riskTolerance?: 'conservative' | 'moderate' | 'aggressive';
  age?: number;
  income?: string;
  goals?: string[];
}

// Extract user profile from conversation history
function extractUserProfile(messages: Message[]): ExtractedProfile {
  const profile: ExtractedProfile = {};
  const conversationText = messages.map(m => m.content.toLowerCase()).join(' ');

  // Detect risk tolerance
  if (conversationText.includes('conservative') || conversationText.includes('safe') || conversationText.includes('low risk')) {
    profile.riskTolerance = 'conservative';
  } else if (conversationText.includes('aggressive') || conversationText.includes('high risk') || conversationText.includes('growth')) {
    profile.riskTolerance = 'aggressive';
  } else {
    profile.riskTolerance = 'moderate';
  }

  // Detect age ranges
  const ageMatch = conversationText.match(/(\d{2})\s*years?\s*old/);
  if (ageMatch) {
    profile.age = parseInt(ageMatch[1]);
  }

  return profile;
}

// AI response generation
export function getAIResponse(userInput: string, messages: Message[]): { content: string; recommendation?: InvestmentRecommendation } {
  const input = userInput.toLowerCase();
  const profile = extractUserProfile(messages);

  // Beginner/Getting Started
  if (input.includes('start') || input.includes('beginner') || input.includes('new')) {
    return {
      content: `Great question! For beginners, I recommend starting with these steps:

1. **Emergency Fund**: Build 3-6 months of expenses in a high-yield savings account
2. **Retirement Accounts**: Max out employer 401(k) match (free money!)
3. **Index Funds**: Start with low-cost index funds like S&P 500
4. **Diversification**: Don't put all eggs in one basket

Would you like a specific recommendation based on your risk tolerance and goals?`,
      recommendation: {
        type: 'Beginner Portfolio',
        description: 'A balanced starter portfolio designed for long-term growth with moderate risk',
        risk: 'Medium',
        timeline: '5-10 years',
        allocation: [
          { asset: 'S&P 500 Index Fund', percentage: 60 },
          { asset: 'Bond Index Fund', percentage: 30 },
          { asset: 'International Stocks', percentage: 10 },
        ],
        expectedReturn: '7-9% annually',
      },
    };
  }

  // Stocks
  if (input.includes('stock') || input.includes('equity')) {
    return {
      content: `Stocks are ownership shares in companies and can provide strong long-term returns. Here's what you should know:

**Advantages:**
- Higher potential returns (historically ~10% annually)
- Ownership stake in companies
- Dividend income from some stocks

**Risks:**
- Market volatility
- Individual company risk
- Requires research and monitoring

For most investors, I recommend index funds over individual stocks. They provide instant diversification and lower risk.`,
      recommendation: {
        type: 'Stock Investment Strategy',
        description: 'Diversified stock portfolio through index funds',
        risk: 'Medium',
        timeline: '10+ years',
        allocation: [
          { asset: 'Large-Cap Index (S&P 500)', percentage: 50 },
          { asset: 'Small-Cap Growth', percentage: 20 },
          { asset: 'International Developed', percentage: 20 },
          { asset: 'Emerging Markets', percentage: 10 },
        ],
        expectedReturn: '8-12% annually',
      },
    };
  }

  // Bonds
  if (input.includes('bond') || input.includes('fixed income')) {
    return {
      content: `Bonds are loans you give to governments or companies. They're generally safer than stocks but offer lower returns.

**Benefits:**
- Stable, predictable income
- Lower volatility than stocks
- Capital preservation
- Diversification from stocks

**Types:**
- Government bonds (safest)
- Corporate bonds (higher yield)
- Municipal bonds (tax advantages)

Bonds are great for conservative investors or those nearing retirement.`,
      recommendation: {
        type: 'Bond Investment',
        description: 'Conservative bond portfolio for stable income',
        risk: 'Low',
        timeline: '3-5 years',
        allocation: [
          { asset: 'U.S. Treasury Bonds', percentage: 50 },
          { asset: 'Corporate Investment-Grade Bonds', percentage: 30 },
          { asset: 'Municipal Bonds', percentage: 20 },
        ],
        expectedReturn: '3-5% annually',
      },
    };
  }

  // Real Estate
  if (input.includes('real estate') || input.includes('property') || input.includes('reit')) {
    return {
      content: `Real estate can be a great investment! You have several options:

**Direct Ownership:**
- Rental properties
- House flipping
- Requires capital and management

**REITs (Real Estate Investment Trusts):**
- Stock-like investment in real estate
- Liquid and diversified
- Regular dividend income
- Lower capital requirement

REITs are often the best choice for beginners - you get real estate exposure without property management hassles.`,
      recommendation: {
        type: 'Real Estate Investment',
        description: 'Diversified real estate exposure through REITs',
        risk: 'Medium',
        timeline: '7-15 years',
        allocation: [
          { asset: 'Residential REITs', percentage: 40 },
          { asset: 'Commercial REITs', percentage: 30 },
          { asset: 'Industrial REITs', percentage: 20 },
          { asset: 'International REITs', percentage: 10 },
        ],
        expectedReturn: '6-10% annually',
      },
    };
  }

  // Retirement
  if (input.includes('retirement') || input.includes('401k') || input.includes('ira')) {
    const age = profile.age || 30;
    const yearsToRetirement = 65 - age;
    const stockAllocation = Math.max(20, Math.min(90, 110 - age)); // Rule of thumb: 110 - age

    return {
      content: `Retirement planning is crucial! Here's a personalized strategy:

**Key Accounts:**
- 401(k): Max employer match first
- Roth IRA: Tax-free growth (income limits apply)
- Traditional IRA: Tax deduction now

**Investment Strategy:**
Based on typical retirement age, I recommend:
- ${stockAllocation}% stocks for growth
- ${100 - stockAllocation}% bonds for stability

**Tips:**
- Start early (compound interest is powerful!)
- Increase contributions with raises
- Diversify across accounts
- Review annually`,
      recommendation: {
        type: 'Retirement Portfolio',
        description: `Age-appropriate retirement strategy with ${yearsToRetirement} years to retirement`,
        risk: age < 40 ? 'Medium' : age < 55 ? 'Medium' : 'Low',
        timeline: `${yearsToRetirement} years`,
        allocation: [
          { asset: 'Stock Index Funds', percentage: stockAllocation },
          { asset: 'Bond Index Funds', percentage: Math.floor((100 - stockAllocation) * 0.7) },
          { asset: 'International Stocks', percentage: Math.floor((100 - stockAllocation) * 0.3) },
        ],
        expectedReturn: `${Math.floor(stockAllocation * 0.1 + (100 - stockAllocation) * 0.04)}% annually`,
      },
    };
  }

  // Cryptocurrency
  if (input.includes('crypto') || input.includes('bitcoin') || input.includes('ethereum')) {
    return {
      content: `Cryptocurrency is a highly speculative asset class. Here's my advice:

⚠️ **Important Considerations:**
- Extremely volatile
- Regulatory uncertainty
- No intrinsic value
- High risk of loss

**If you still want to invest:**
- Only invest what you can afford to lose
- Limit to 5-10% of portfolio maximum
- Stick to major coins (Bitcoin, Ethereum)
- Use reputable exchanges
- Consider it speculation, not investment

For most investors, I recommend focusing on traditional assets first.`,
      recommendation: {
        type: 'Cryptocurrency (High Risk)',
        description: 'Speculative crypto allocation for risk-tolerant investors',
        risk: 'High',
        timeline: '5+ years',
        allocation: [
          { asset: 'Bitcoin', percentage: 60 },
          { asset: 'Ethereum', percentage: 30 },
          { asset: 'Other Large-Cap Crypto', percentage: 10 },
        ],
        expectedReturn: 'Highly unpredictable',
      },
    };
  }

  // Portfolio Review
  if (input.includes('portfolio') || input.includes('review') || input.includes('allocation')) {
    return {
      content: `I'd be happy to review your portfolio! For a comprehensive analysis, please share:

1. **Current Holdings**: What do you own?
2. **Allocation**: Percentage in stocks, bonds, real estate, etc.
3. **Time Horizon**: When do you need the money?
4. **Risk Tolerance**: Conservative, moderate, or aggressive?
5. **Goals**: Retirement, house, education, etc.

Based on that information, I can provide personalized recommendations for rebalancing and optimization.`,
    };
  }

  // Risk Tolerance
  if (input.includes('risk') || input.includes('safe') || input.includes('conservative') || input.includes('aggressive')) {
    const riskLevel = input.includes('conservative') || input.includes('safe') ? 'conservative' : 
                     input.includes('aggressive') || input.includes('growth') ? 'aggressive' : 'moderate';
    
    const allocations = {
      conservative: { stocks: 30, bonds: 60, cash: 10, expected: '4-6%' },
      moderate: { stocks: 60, bonds: 35, cash: 5, expected: '6-8%' },
      aggressive: { stocks: 85, bonds: 10, cash: 5, expected: '8-12%' },
    };

    const alloc = allocations[riskLevel];

    return {
      content: `Based on your ${riskLevel} risk profile, here's my recommendation:

**${riskLevel.charAt(0).toUpperCase() + riskLevel.slice(1)} Portfolio:**
- Focus on ${riskLevel === 'conservative' ? 'capital preservation' : riskLevel === 'aggressive' ? 'growth' : 'balanced growth'}
- ${riskLevel === 'conservative' ? 'Lower volatility' : riskLevel === 'aggressive' ? 'Higher volatility' : 'Moderate volatility'}
- Expected return: ${alloc.expected} annually

**Key Principles:**
- Diversification across asset classes
- Regular rebalancing (quarterly or annually)
- Stay invested through market cycles
- Match investments to your timeline`,
      recommendation: {
        type: `${riskLevel.charAt(0).toUpperCase() + riskLevel.slice(1)} Portfolio`,
        description: `Asset allocation tailored to ${riskLevel} risk tolerance`,
        risk: riskLevel === 'conservative' ? 'Low' : riskLevel === 'aggressive' ? 'High' : 'Medium',
        timeline: '5-10 years',
        allocation: [
          { asset: 'Stocks', percentage: alloc.stocks },
          { asset: 'Bonds', percentage: alloc.bonds },
          { asset: 'Cash/Money Market', percentage: alloc.cash },
        ],
        expectedReturn: `${alloc.expected} annually`,
      },
    };
  }

  // Emergency Fund
  if (input.includes('emergency') || input.includes('savings')) {
    return {
      content: `An emergency fund is your financial safety net! Here's how to build one:

**How Much?**
- 3-6 months of essential expenses
- More if you're self-employed or single income

**Where to Keep It?**
- High-yield savings account (currently ~4-5%)
- Money market account
- Short-term CDs (if you can ladder them)

**Don't:**
- Invest in stocks (too risky for emergency funds)
- Keep it in regular checking (earns nothing)
- Use it for non-emergencies

Build this BEFORE investing in stocks or other assets!`,
      recommendation: {
        type: 'Emergency Fund Strategy',
        description: 'Safe, liquid savings for unexpected expenses',
        risk: 'Low',
        timeline: 'Immediate access',
        allocation: [
          { asset: 'High-Yield Savings Account', percentage: 70 },
          { asset: 'Money Market Fund', percentage: 30 },
        ],
        expectedReturn: '4-5% currently',
      },
    };
  }

  // Default response with general guidance
  return {
    content: `I can help you with various investment topics:

💰 **Investment Types:**
- Stocks & Index Funds
- Bonds & Fixed Income
- Real Estate & REITs
- Cryptocurrency
- ETFs & Mutual Funds

📊 **Planning:**
- Retirement planning (401k, IRA)
- Portfolio allocation
- Risk assessment
- Emergency funds

📈 **Strategies:**
- Beginner investment strategies
- Portfolio diversification
- Asset allocation
- Rebalancing

What would you like to learn more about?`,
  };
}
