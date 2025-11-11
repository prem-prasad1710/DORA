'use client';

import { useEffect, useState } from 'react';
import { Bot, User } from 'lucide-react';
import { Message } from '@/types/chat';

interface ChatMessageProps {
  message: Message;
  index: number;
}

export default function ChatMessage({ message, index }: ChatMessageProps) {
  const isUser = message.role === 'user';
  const [formattedTime, setFormattedTime] = useState<string>('');

  // Format time only on client side
  useEffect(() => {
    if (message.timestamp) {
      const time = new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setFormattedTime(time);
    }
  }, [message.timestamp]);

  return (
    <div
      className={`flex gap-4 md:gap-5 lg:gap-6 mb-8 md:mb-10 lg:mb-12 ${
        isUser ? 'flex-row-reverse' : 'flex-row'
      } animate-slideUp`}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {/* Avatar */}
      <div
        className={`flex-shrink-0 w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-2xl lg:rounded-3xl flex items-center justify-center shadow-xl ring-2 ring-white/10 ${
          isUser
            ? 'bg-gradient-to-br from-purple-500 to-pink-500 shadow-purple-500/50'
            : 'bg-gradient-to-br from-blue-500 to-cyan-500 shadow-blue-500/50'
        }`}
      >
        {isUser ? (
          <User className="w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-white" />
        ) : (
          <Bot className="w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-white" />
        )}
      </div>

      {/* Message Content */}
      <div
        className={`max-w-[85%] md:max-w-[75%] lg:max-w-[70%] px-5 md:px-6 lg:px-7 py-4 md:py-5 lg:py-6 rounded-3xl lg:rounded-[2rem] backdrop-blur-md shadow-xl ${
          isUser
            ? 'bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 shadow-purple-500/10'
            : 'bg-white/10 border border-white/20 shadow-black/10'
        }`}
      >
        <p className="text-white text-base md:text-lg lg:text-xl leading-relaxed whitespace-pre-wrap">
          {message.content}
        </p>
        {formattedTime && (
          <span className="text-xs md:text-sm text-white/40 mt-3 block">
            {formattedTime}
          </span>
        )}
      </div>
    </div>
  );
}
