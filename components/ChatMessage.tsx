import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Message, Sender } from '../types';
import { Bot, User } from 'lucide-react';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isBot = message.sender === Sender.BOT;

  return (
    <div className={`flex w-full mb-6 ${isBot ? 'justify-start' : 'justify-end'}`}>
      <div className={`flex max-w-[85%] md:max-w-[75%] gap-3 ${isBot ? 'flex-row' : 'flex-row-reverse'}`}>
        
        {/* Avatar */}
        <div className={`
            flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
            ${isBot ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-200 text-slate-600'}
        `}>
          {isBot ? <Bot size={18} /> : <User size={18} />}
        </div>

        {/* Bubble */}
        <div className={`
            p-4 rounded-2xl text-sm leading-relaxed shadow-sm
            ${isBot 
                ? 'bg-white text-slate-800 rounded-tl-none border border-slate-100' 
                : 'bg-emerald-600 text-white rounded-tr-none shadow-emerald-200'
            }
            ${message.isError ? 'border-red-500 bg-red-50 text-red-800' : ''}
        `}>
            {isBot ? (
                <div className="prose prose-sm max-w-none prose-emerald prose-p:my-1 prose-pre:bg-slate-900 prose-pre:text-slate-50">
                    <ReactMarkdown>{message.text}</ReactMarkdown>
                </div>
            ) : (
                <div className="whitespace-pre-wrap">{message.text}</div>
            )}
            
            <div className={`text-[10px] mt-2 opacity-60 ${isBot ? 'text-left' : 'text-right'}`}>
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
        </div>

      </div>
    </div>
  );
};

export default ChatMessage;