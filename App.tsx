import React, { useState, useEffect, useRef } from 'react';
import Sidebar from './components/Sidebar';
import ChatMessage from './components/ChatMessage';
import { Message, Sender, ReleafTopic } from './types';
import { initializeChat, sendMessageToGemini, getInitialGreeting } from './services/geminiService';
import { TOPICS } from './constants';
import { Send, Menu, Loader2, RefreshCw } from 'lucide-react';

const App: React.FC = () => {
  const [currentTopic, setCurrentTopic] = useState<ReleafTopic>('general');
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize chat on topic change
  useEffect(() => {
    initializeChat(currentTopic);
    setMessages([
      {
        id: 'init',
        text: getInitialGreeting(currentTopic),
        sender: Sender.BOT,
        timestamp: new Date(),
      }
    ]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTopic]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    const userText = inputText;
    setInputText(''); // Clear input immediately
    
    // Add user message
    const userMsg: Message = {
      id: Date.now().toString(),
      text: userText,
      sender: Sender.USER,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const responseText = await sendMessageToGemini(userText, currentTopic);
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: Sender.BOT,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: "Sorry, I encountered an error communicating with the server.",
        sender: Sender.BOT,
        timestamp: new Date(),
        isError: true,
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleTopicSelect = (topic: ReleafTopic) => {
    setCurrentTopic(topic);
    setIsSidebarOpen(false);
  };

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const activeTopicConfig = TOPICS[currentTopic];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar 
        currentTopic={currentTopic} 
        onSelectTopic={handleTopicSelect} 
        isOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
      />

      <div className="flex-1 flex flex-col h-full relative">
        {/* Header */}
        <header className="h-16 bg-white border-b border-emerald-100 flex items-center px-4 justify-between flex-shrink-0 z-10">
          <div className="flex items-center gap-3">
             <button 
               onClick={toggleSidebar}
               className="md:hidden p-2 text-emerald-800 hover:bg-emerald-50 rounded-lg"
             >
               <Menu size={24} />
             </button>
             <div className="flex items-center gap-2">
               <div className={`w-3 h-3 rounded-full ${activeTopicConfig.color}`}></div>
               <h2 className="font-bold text-slate-800 text-lg">{activeTopicConfig.label}</h2>
             </div>
          </div>
          
          <div className="hidden md:flex items-center gap-4 text-sm text-slate-500">
             <span>Releaf Game Assistant</span>
          </div>
        </header>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
           <div className="max-w-3xl mx-auto">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              {isLoading && (
                <div className="flex justify-start mb-6">
                    <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-4 py-3 rounded-xl rounded-tl-none border border-emerald-100">
                        <Loader2 size={18} className="animate-spin" />
                        <span className="text-xs font-medium">Leafy is thinking...</span>
                    </div>
                </div>
              )}
              <div ref={messagesEndRef} />
           </div>
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-emerald-100 flex-shrink-0">
            <div className="max-w-3xl mx-auto flex items-end gap-3">
                <div className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-emerald-500 transition-all shadow-inner">
                    <input
                        ref={inputRef}
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={`Message about ${activeTopicConfig.label}...`}
                        className="w-full bg-transparent border-none p-4 text-slate-800 placeholder-slate-400 focus:ring-0"
                        disabled={isLoading}
                        autoComplete="off"
                    />
                </div>
                <button
                    onClick={handleSendMessage}
                    disabled={!inputText.trim() || isLoading}
                    className={`
                        p-4 rounded-xl shadow-lg flex items-center justify-center transition-all
                        ${!inputText.trim() || isLoading 
                            ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                            : 'bg-emerald-600 text-white hover:bg-emerald-700 hover:scale-105'
                        }
                    `}
                >
                    <Send size={20} />
                </button>
            </div>
            <p className="text-center text-[10px] text-slate-400 mt-2">
                Releaf AI can make mistakes. Consider checking important info.
            </p>
        </div>
      </div>
    </div>
  );
};

export default App;