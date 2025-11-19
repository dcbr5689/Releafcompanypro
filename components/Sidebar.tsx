import React from 'react';
import { TOPICS } from '../constants';
import { ReleafTopic } from '../types';
import { Leaf, CloudFog, TreePine, Fish, Code, Menu, X } from 'lucide-react';

interface SidebarProps {
  currentTopic: ReleafTopic;
  onSelectTopic: (topic: ReleafTopic) => void;
  isOpen: boolean;
  toggleSidebar: () => void;
}

const iconMap: Record<string, React.ElementType> = {
  Leaf,
  CloudFog,
  TreePine,
  Fish,
  Code
};

const Sidebar: React.FC<SidebarProps> = ({ currentTopic, onSelectTopic, isOpen, toggleSidebar }) => {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar Content */}
      <div className={`
        fixed top-0 left-0 h-full bg-white shadow-xl z-30 transition-transform duration-300 ease-in-out w-72
        md:translate-x-0 md:relative md:w-80 md:flex-shrink-0 border-r border-emerald-100
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 flex items-center justify-between border-b border-emerald-100">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
                    <Leaf size={24} />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-emerald-900">Releaf</h1>
                    <p className="text-xs text-emerald-600 font-medium tracking-wider uppercase">AI Companion</p>
                </div>
            </div>
            <button onClick={toggleSidebar} className="md:hidden text-emerald-800">
                <X size={24} />
            </button>
        </div>

        <div className="p-4 overflow-y-auto h-[calc(100%-88px)]">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-2">Game Levels & Tools</p>
            <div className="space-y-2">
                {(Object.keys(TOPICS) as ReleafTopic[]).map((topicKey) => {
                    const topic = TOPICS[topicKey];
                    const Icon = iconMap[topic.icon];
                    const isActive = currentTopic === topicKey;

                    return (
                        <button
                            key={topicKey}
                            onClick={() => {
                                onSelectTopic(topicKey);
                                if (window.innerWidth < 768) toggleSidebar();
                            }}
                            className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all duration-200 text-left group
                                ${isActive 
                                    ? `${topic.color} text-white shadow-md` 
                                    : 'hover:bg-emerald-50 text-slate-600'
                                }
                            `}
                        >
                            <div className={`
                                p-2 rounded-lg
                                ${isActive ? 'bg-white/20' : 'bg-emerald-100 text-emerald-700 group-hover:bg-emerald-200'}
                            `}>
                                <Icon size={20} />
                            </div>
                            <div>
                                <span className={`block font-semibold ${isActive ? 'text-white' : 'text-slate-700'}`}>
                                    {topic.label}
                                </span>
                                <span className={`text-xs truncate block max-w-[150px] ${isActive ? 'text-white/80' : 'text-slate-400'}`}>
                                    {topic.description}
                                </span>
                            </div>
                        </button>
                    );
                })}
            </div>

            <div className="mt-8 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                <h3 className="text-sm font-bold text-emerald-800 mb-2">About Releaf</h3>
                <p className="text-xs text-emerald-700 leading-relaxed">
                    Explore sustainability through interactive levels in Roblox. Use this bot to learn about the environment or get help building the game!
                </p>
            </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;