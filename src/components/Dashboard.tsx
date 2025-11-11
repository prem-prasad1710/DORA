'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, User, MessageSquare, BarChart3, PiggyBank, Target, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { UserProfile } from '@/types/chat';
import Onboarding from './Onboarding';
import FinancialChatbot from './FinancialChatbot';
import StatsCard from './StatsCard';

export default function Dashboard() {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    // Check if user has completed onboarding
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile));
    }
  }, []);

  const handleOnboardingComplete = (profile: UserProfile) => {
    setUserProfile(profile);
    localStorage.setItem('userProfile', JSON.stringify(profile));
  };

  // Show onboarding if no profile exists
  if (!userProfile) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  // Show chat interface if chat is active
  if (showChat) {
    return <FinancialChatbot userProfile={userProfile} onBack={() => setShowChat(false)} />;
  }

  // Calculate recommendations based on profile
  const getRecommendedAllocation = () => {
    switch (userProfile.riskTolerance) {
      case 'conservative':
        return { stocks: 30, bonds: 60, cash: 10 };
      case 'aggressive':
        return { stocks: 80, bonds: 15, cash: 5 };
      default:
        return { stocks: 60, bonds: 30, cash: 10 };
    }
  };

  const allocation = getRecommendedAllocation();
  const projectedReturn = userProfile.riskTolerance === 'conservative' ? '5-7%' : 
                          userProfile.riskTolerance === 'aggressive' ? '9-12%' : '7-9%';

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header with DORA Branding */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 md:p-8 rounded-3xl"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-2xl shadow-blue-500/50">
                <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-white" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-1">
                  DORA
                </h1>
                <p className="text-blue-200 text-sm md:text-base">Digital Optimization & Retirement Advisor</p>
              </div>
            </div>
            <div className="flex items-center gap-3 glass-card px-4 py-3 rounded-2xl">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white font-semibold">{userProfile.name}</p>
                <p className="text-blue-200 text-xs">{userProfile.occupation}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <StatsCard
            icon={Target}
            title="Investment Goal"
            value={userProfile.investmentGoal}
            gradient="from-emerald-400 to-cyan-500"
            delay={0.1}
          />
          <StatsCard
            icon={TrendingUp}
            title="Risk Profile"
            value={userProfile.riskTolerance.charAt(0).toUpperCase() + userProfile.riskTolerance.slice(1)}
            gradient="from-purple-400 to-pink-500"
            delay={0.2}
          />
          <StatsCard
            icon={BarChart3}
            title="Projected Return"
            value={projectedReturn}
            gradient="from-orange-400 to-red-500"
            delay={0.3}
          />
          <StatsCard
            icon={PiggyBank}
            title="Monthly Investment"
            value={`$${userProfile.monthlyInvestment.toLocaleString()}`}
            gradient="from-blue-400 to-indigo-500"
            delay={0.4}
          />
        </div>

        {/* Portfolio Allocation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6 md:p-8 rounded-3xl"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <BarChart3 className="w-8 h-8 text-cyan-400" />
            Recommended Portfolio Allocation
          </h2>
          <div className="space-y-4">
            {Object.entries(allocation).map(([asset, percentage], index) => (
              <div key={asset}>
                <div className="flex justify-between mb-2">
                  <span className="text-white font-medium capitalize">{asset}</span>
                  <span className="text-cyan-400 font-bold">{percentage}%</span>
                </div>
                <div className="h-3 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.8 }}
                    className={`h-full rounded-full ${
                      asset === 'stocks' ? 'bg-gradient-to-r from-emerald-400 to-cyan-500' :
                      asset === 'bonds' ? 'bg-gradient-to-r from-purple-400 to-pink-500' :
                      'bg-gradient-to-r from-blue-400 to-indigo-500'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowChat(true)}
            className="glass-card p-6 md:p-8 rounded-3xl group cursor-pointer hover:shadow-2xl hover:shadow-cyan-500/20 transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-xl">
                <MessageSquare className="w-7 h-7 text-white" />
              </div>
              <ArrowRight className="w-6 h-6 text-cyan-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Chat with AI Advisor</h3>
            <p className="text-blue-200">Get personalized investment advice and portfolio recommendations</p>
          </motion.button>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="glass-card p-6 md:p-8 rounded-3xl"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center shadow-xl">
                <Target className="w-7 h-7 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Your Investment Journey</h3>
            <p className="text-blue-200 mb-4">Timeline: {userProfile.investmentHorizon}</p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-emerald-400">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-sm">Profile setup complete</span>
              </div>
              <div className="flex items-center gap-2 text-blue-200">
                <div className="w-2 h-2 rounded-full bg-blue-400" />
                <span className="text-sm">Ready to start investing</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Investment Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="glass-card p-6 md:p-8 rounded-3xl"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-yellow-400" />
            Personalized Tips for You
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-card p-5 rounded-2xl border border-white/20">
              <h4 className="font-semibold text-white mb-2">🎯 Start Small</h4>
              <p className="text-blue-200 text-sm">Begin with your monthly investment of ${userProfile.monthlyInvestment} and increase gradually</p>
            </div>
            <div className="glass-card p-5 rounded-2xl border border-white/20">
              <h4 className="font-semibold text-white mb-2">📊 Diversify</h4>
              <p className="text-blue-200 text-sm">Follow the recommended {allocation.stocks}/{allocation.bonds}/{allocation.cash} allocation for balanced growth</p>
            </div>
            <div className="glass-card p-5 rounded-2xl border border-white/20">
              <h4 className="font-semibold text-white mb-2">⏰ Stay Consistent</h4>
              <p className="text-blue-200 text-sm">Regular investments over {userProfile.investmentHorizon} will compound your returns</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
