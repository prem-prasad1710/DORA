'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  icon: LucideIcon;
  title: string;
  value: string;
  gradient: string;
  delay: number;
}

export default function StatsCard({ icon: Icon, title, value, gradient, delay }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="glass-card p-6 rounded-3xl group cursor-pointer hover:shadow-2xl transition-all"
    >
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 shadow-lg group-hover:shadow-xl transition-shadow`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <p className="text-blue-200 text-sm mb-1">{title}</p>
      <p className="text-white text-2xl font-bold">{value}</p>
    </motion.div>
  );
}
