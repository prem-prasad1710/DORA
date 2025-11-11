'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, Sparkles, TrendingUp, Target, DollarSign, Clock } from 'lucide-react';
import { UserProfile } from '@/types/chat';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    occupation: '',
    investmentGoal: '',
    riskTolerance: 'moderate' as 'conservative' | 'moderate' | 'aggressive',
    investmentHorizon: '',
    monthlyInvestment: '',
  });

  const steps = [
    {
      title: 'Welcome to DORA! 👋',
      subtitle: "Let's get to know you better",
      icon: Sparkles,
    },
    {
      title: 'Personal Information',
      subtitle: 'Tell us about yourself',
      icon: Target,
    },
    {
      title: 'Investment Goals',
      subtitle: 'What are you investing for?',
      icon: TrendingUp,
    },
    {
      title: 'Risk & Timeline',
      subtitle: 'Your investment preferences',
      icon: Clock,
    },
    {
      title: 'Investment Amount',
      subtitle: 'How much can you invest monthly?',
      icon: DollarSign,
    },
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      // Complete onboarding
      const profile: UserProfile = {
        name: formData.name,
        age: parseInt(formData.age),
        occupation: formData.occupation,
        investmentGoal: formData.investmentGoal,
        riskTolerance: formData.riskTolerance,
        investmentHorizon: formData.investmentHorizon,
        monthlyInvestment: parseFloat(formData.monthlyInvestment),
        hasCompletedOnboarding: true,
      };
      onComplete(profile);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const isStepValid = () => {
    switch (step) {
      case 0:
        return true;
      case 1:
        return formData.name && formData.age && formData.occupation;
      case 2:
        return formData.investmentGoal;
      case 3:
        return formData.investmentHorizon;
      case 4:
        return formData.monthlyInvestment;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl"
      >
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {steps.map((s, index) => (
              <div
                key={index}
                className={`w-full h-2 rounded-full mx-1 ${
                  index <= step ? 'bg-gradient-to-r from-cyan-400 to-blue-500' : 'bg-white/20'
                }`}
              />
            ))}
          </div>
          <p className="text-white/60 text-sm text-center">
            Step {step + 1} of {steps.length}
          </p>
        </div>

        {/* Main Card */}
        <div className="glass-card p-8 md:p-12 rounded-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Icon */}
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-2xl shadow-blue-500/50">
                  {(() => {
                    const Icon = steps[step].icon;
                    return <Icon className="w-10 h-10 text-white" />;
                  })()}
                </div>
              </div>

              {/* Title */}
              <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-2">
                {steps[step].title}
              </h2>
              <p className="text-blue-200 text-center mb-8">{steps[step].subtitle}</p>

              {/* Step Content */}
              <div className="space-y-6">
                {step === 0 && (
                  <div className="text-center space-y-4">
                    <p className="text-white text-lg">
                      I'm DORA, your Digital Optimization & Financial Advisor
                    </p>
                    <p className="text-blue-200">
                      I'll help you create a personalized investment strategy based on your goals, 
                      risk tolerance, and financial situation. Let's build your financial future together!
                    </p>
                  </div>
                )}

                {step === 1 && (
                  <>
                    <input
                      type="text"
                      placeholder="What's your name?"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400 backdrop-blur-sm"
                    />
                    <input
                      type="number"
                      placeholder="Your age"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      className="w-full px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400 backdrop-blur-sm"
                    />
                    <input
                      type="text"
                      placeholder="What do you do? (Occupation)"
                      value={formData.occupation}
                      onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                      className="w-full px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400 backdrop-blur-sm"
                    />
                  </>
                )}

                {step === 2 && (
                  <div className="space-y-3">
                    {['Retirement', 'Buy a Home', 'Education Fund', 'Build Wealth', 'Emergency Fund', 'Other'].map((goal) => (
                      <button
                        key={goal}
                        onClick={() => setFormData({ ...formData, investmentGoal: goal })}
                        className={`w-full px-6 py-4 rounded-2xl text-left transition-all ${
                          formData.investmentGoal === goal
                            ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-white shadow-xl'
                            : 'bg-white/10 border border-white/20 text-white hover:bg-white/20'
                        }`}
                      >
                        {goal}
                      </button>
                    ))}
                  </div>
                )}

                {step === 3 && (
                  <>
                    <div>
                      <label className="text-white mb-3 block font-medium">Risk Tolerance</label>
                      <div className="space-y-3">
                        {[
                          { value: 'conservative', label: 'Conservative', desc: 'Preserve capital, lower returns' },
                          { value: 'moderate', label: 'Moderate', desc: 'Balanced approach, moderate returns' },
                          { value: 'aggressive', label: 'Aggressive', desc: 'Maximum growth, higher risk' },
                        ].map((option) => (
                          <button
                            key={option.value}
                            onClick={() => setFormData({ ...formData, riskTolerance: option.value as any })}
                            className={`w-full px-6 py-4 rounded-2xl text-left transition-all ${
                              formData.riskTolerance === option.value
                                ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-white shadow-xl'
                                : 'bg-white/10 border border-white/20 text-white hover:bg-white/20'
                            }`}
                          >
                            <div className="font-semibold">{option.label}</div>
                            <div className="text-sm opacity-80">{option.desc}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-white mb-3 block font-medium">Investment Timeline</label>
                      <div className="space-y-3">
                        {['1-3 years', '3-5 years', '5-10 years', '10+ years'].map((timeline) => (
                          <button
                            key={timeline}
                            onClick={() => setFormData({ ...formData, investmentHorizon: timeline })}
                            className={`w-full px-6 py-4 rounded-2xl text-left transition-all ${
                              formData.investmentHorizon === timeline
                                ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-white shadow-xl'
                                : 'bg-white/10 border border-white/20 text-white hover:bg-white/20'
                            }`}
                          >
                            {timeline}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {step === 4 && (
                  <div>
                    <label className="text-white mb-3 block font-medium">
                      How much can you invest monthly?
                    </label>
                    <div className="relative">
                      <span className="absolute left-6 top-1/2 -translate-y-1/2 text-white text-xl">$</span>
                      <input
                        type="number"
                        placeholder="500"
                        value={formData.monthlyInvestment}
                        onChange={(e) => setFormData({ ...formData, monthlyInvestment: e.target.value })}
                        className="w-full pl-12 pr-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400 backdrop-blur-sm text-xl"
                      />
                    </div>
                    <p className="text-blue-200 text-sm mt-3">
                      Don't worry, you can always adjust this amount later
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8">
            {step > 0 && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={handleBack}
                className="px-6 py-3 rounded-2xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all flex items-center gap-2"
              >
                <ArrowLeft className="w-5 h-5" />
                Back
              </motion.button>
            )}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleNext}
              disabled={!isStepValid()}
              className="flex-1 px-6 py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-semibold hover:shadow-2xl hover:shadow-blue-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {step === steps.length - 1 ? 'Complete Setup' : 'Continue'}
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
