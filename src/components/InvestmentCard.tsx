'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Shield, Clock, DollarSign } from 'lucide-react';
import { InvestmentRecommendation } from '@/types/chat';

interface InvestmentCardProps {
  recommendation: InvestmentRecommendation;
}

export default function InvestmentCard({ recommendation }: InvestmentCardProps) {
  const getRiskColor = (risk: string) => {
    switch (risk.toLowerCase()) {
      case 'low':
        return 'from-green-500 to-emerald-500';
      case 'medium':
        return 'from-yellow-500 to-orange-500';
      case 'high':
        return 'from-orange-500 to-red-500';
      default:
        return 'from-blue-500 to-purple-500';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card rounded-2xl overflow-hidden border border-white/30 shadow-2xl mt-3"
    >
      <div className={`bg-gradient-to-r ${getRiskColor(recommendation.risk)} p-4`}>
        <h3 className="text-white font-bold text-lg flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          {recommendation.type}
        </h3>
      </div>
      <div className="p-4 space-y-3 bg-white/5 backdrop-blur-md">
        <p className="text-white">{recommendation.description}</p>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${getRiskColor(recommendation.risk)} flex items-center justify-center`}>
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-xs text-blue-200">Risk Level</p>
              <p className="font-semibold text-white">{recommendation.risk}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
              <Clock className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-xs text-blue-200">Timeline</p>
              <p className="font-semibold text-white">{recommendation.timeline}</p>
            </div>
          </div>
        </div>

        {recommendation.allocation && recommendation.allocation.length > 0 && (
          <div className="mt-4">
            <p className="text-sm font-semibold text-white mb-2">
              Suggested Allocation:
            </p>
            <div className="space-y-2">
              {recommendation.allocation.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-2 flex-1">
                    <DollarSign className="w-4 h-4 text-cyan-400" />
                    <span className="text-sm text-white">{item.asset}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-white w-12 text-right">
                      {item.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {recommendation.expectedReturn && (
          <div className="mt-3 p-3 glass-card rounded-lg border border-cyan-400/30">
            <p className="text-sm text-cyan-200">
              <span className="font-semibold">Expected Return:</span> {recommendation.expectedReturn}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
