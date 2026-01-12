
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Tab, Trail, ChatMessage } from './types';
import { MOCK_TRAILS } from './constants';
import TrailCard from './components/TrailCard';
import { getHikingAdvice } from './services/geminiService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.EXPLORE);
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('All Trails');
  const [favorites, setFavorites] = useState<string[]>([]);
  
  // AI Guide State
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const filteredTrails = useMemo(() => {
    return MOCK_TRAILS.filter(trail => {
      const matchesSearch = trail.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            trail.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDifficulty = difficultyFilter === 'All Trails' || trail.difficulty === difficultyFilter;
      return matchesSearch && matchesDifficulty;
    });
  }, [searchQuery, difficultyFilter]);

  const savedTrails = useMemo(() => {
    return MOCK_TRAILS.filter(trail => favorites.includes(trail.id));
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]);
  };

  const handleSendAiMessage = async () => {
    if (!userInput.trim()) return;
    
    const newUserMessage: ChatMessage = { role: 'user', text: userInput };
    setChatHistory(prev => [...prev, newUserMessage]);
    setUserInput('');
    setIsTyping(true);

    const aiResponse = await getHikingAdvice(chatHistory, userInput);
    
    setIsTyping(false);
    setChatHistory(prev => [...prev, { role: 'model', text: aiResponse }]);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  const renderExplore = () => (
    <div className="pb-24">
      {/* Search & Header (Sticky) */}
      <header className="sticky top-0 z-50 glass-header border-b border-white/5">
        <div className="px-4 pt-6 pb-2 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">Explore</h1>
          <div className="flex gap-4">
            <button className="flex items-center justify-center size-10 rounded-full bg-white/10 active:bg-white/20">
              <span className="material-symbols-outlined text-[24px]">notifications</span>
            </button>
            <div className="size-10 rounded-full overflow-hidden border-2 border-primary">
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCskC7ikmchjoMXjOc_qAFzmoRUBOW-nKydsnFMyaYhYLNJ3rQTq6l6zwTbafYIBMZH3fT0ekTZi4Cw_s878KYw69t_gkj6v7oxignSDIpw7FI0HoO8M4c64x9di8g11jyxDTrF9DRowovchvCX4bKGlMX_Fp2jiej886UEAGNTrVZh4kC-QA7_Ri-3tzi0pKFI6anm87Pgunv14G8Lzbwlg3hnpbxHh55iky5N7lsB-jsz2EXp2GRcRkMHWFXbfDcWLHolyu9RnM4" 
                alt="User"
              />
            </div>
          </div>
        </div>
        
        <div className="px-4 py-3">
          <div className="flex w-full items-stretch rounded-xl h-12 shadow-lg bg-white/10">
            <div className="text-[#9cbaa6] flex items-center justify-center pl-4">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input 
              className="flex-1 bg-transparent border-none focus:ring-0 text-white placeholder:text-[#9cbaa6] px-4 pl-2 text-base"
              placeholder="Search trails, parks, or peaks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex gap-3 px-4 pb-4 overflow-x-auto no-scrollbar">
          {['All Trails', 'Easy', 'Moderate', 'Hard'].map(diff => (
            <button
              key={diff}
              onClick={() => setDifficultyFilter(diff)}
              className={`flex h-9 shrink-0 items-center justify-center px-5 rounded-full font-bold text-sm transition-colors ${
                difficultyFilter === diff 
                ? 'bg-primary text-background-dark' 
                : 'bg-white/10 text-white'
              }`}
            >
              {diff === 'Moderate' && <span className="material-symbols-outlined text-[18px] mr-1">bolt</span>}
              {diff}
            </button>
          ))}
        </div>
      </header>

      {/* Featured Section */}
      <div className="flex items-center justify-between px-4 pt-6 pb-2">
        <h2 className="text-xl font-bold leading-tight">Featured for you</h2>
        <button className="text-primary text-sm font-semibold">See all</button>
      </div>

      <div className="px-4 mt-2">
        {filteredTrails.length > 0 ? (
          filteredTrails.map(trail => (
            <TrailCard 
              key={trail.id} 
              trail={trail} 
              onFavoriteToggle={toggleFavorite}
              isFavorite={favorites.includes(trail.id)}
            />
          ))
        ) : (
          <div className="py-20 text-center text-white/50">
            <span className="material-symbols-outlined text-5xl mb-2">map_off</span>
            <p>No trails found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );

  const renderSaved = () => (
    <div className="pb-24 pt-10">
      <div className="px-4 mb-6">
        <h1 className="text-3xl font-bold">Saved Trails</h1>
        <p className="text-white/60">Your bucket list of adventures</p>
      </div>
      <div className="px-4">
        {savedTrails.length > 0 ? (
          savedTrails.map(trail => (
            <TrailCard 
              key={trail.id} 
              trail={trail} 
              onFavoriteToggle={toggleFavorite}
              isFavorite={true}
            />
          ))
        ) : (
          <div className="py-40 text-center text-white/50">
            <span className="material-symbols-outlined text-6xl mb-4">favorite_border</span>
            <p className="text-lg">No saved trails yet.</p>
            <button 
              onClick={() => setActiveTab(Tab.EXPLORE)}
              className="mt-4 text-primary font-bold border border-primary/30 px-6 py-2 rounded-full"
            >
              Go Explore
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const renderAiGuide = () => (
    <div className="flex flex-col h-screen pb-24">
      <div className="glass-header px-4 py-6 border-b border-white/10 flex items-center gap-3">
        <div className="bg-primary/20 p-2 rounded-full">
          <span className="material-symbols-outlined text-primary">psychology</span>
        </div>
        <div>
          <h1 className="text-xl font-bold">AI Hiking Guide</h1>
          <p className="text-[10px] text-primary font-bold uppercase tracking-wider">Powered by Gemini</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
        {chatHistory.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center px-10">
            <div className="size-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-primary text-4xl">local_guide</span>
            </div>
            <h2 className="text-xl font-bold mb-2">Ask me anything about hiking!</h2>
            <p className="text-white/60 text-sm">"What should I pack for a 5-mile day hike?"</p>
            <p className="text-white/60 text-sm mt-1">"Is Rattlesnake Ledge beginner friendly?"</p>
          </div>
        )}
        
        {chatHistory.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-2xl ${
              msg.role === 'user' 
              ? 'bg-primary text-background-dark font-medium rounded-tr-none' 
              : 'glass-card border border-white/10 text-white rounded-tl-none'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="glass-card border border-white/10 p-4 rounded-2xl rounded-tl-none">
              <div className="flex gap-1">
                <div className="size-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="size-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="size-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="p-4 glass-header border-t border-white/10">
        <div className="flex gap-2">
          <input 
            className="flex-1 bg-white/10 border-none rounded-xl text-white focus:ring-1 focus:ring-primary px-4 py-3"
            placeholder="Type your question..."
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendAiMessage()}
          />
          <button 
            onClick={handleSendAiMessage}
            disabled={!userInput.trim() || isTyping}
            className="bg-primary text-background-dark size-12 rounded-xl flex items-center justify-center active:scale-90 transition-transform disabled:opacity-50"
          >
            <span className="material-symbols-outlined">send</span>
          </button>
        </div>
      </div>
    </div>
  );

  const renderSafety = () => (
    <div className="pb-24 pt-10 px-4">
      <h1 className="text-3xl font-bold mb-6">Safety Essentials</h1>
      <div className="space-y-4">
        {[
          { icon: 'emergency_share', title: 'Location Sharing', desc: 'Keep contacts updated on your trail progress.' },
          { icon: 'medical_services', title: 'First Aid Basics', desc: 'Always carry a kit and know how to use it.' },
          { icon: 'thunderstorm', title: 'Weather Alerts', desc: 'Get real-time updates for mountain conditions.' },
          { icon: 'hiking', title: 'Leave No Trace', desc: 'Protect the trails for generations to come.' }
        ].map((item, i) => (
          <div key={i} className="glass-card p-5 rounded-2xl border border-white/5 flex gap-4">
            <div className="bg-primary/20 size-12 rounded-xl flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-primary">{item.icon}</span>
            </div>
            <div>
              <h3 className="font-bold text-lg">{item.title}</h3>
              <p className="text-white/60 text-sm">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case Tab.EXPLORE: return renderExplore();
      case Tab.SAVED: return renderSaved();
      case Tab.AIGUIDE: return renderAiGuide();
      case Tab.SAFETY: return renderSafety();
      default: return renderExplore();
    }
  };

  return (
    <div className="min-h-screen max-w-md mx-auto relative bg-background-dark">
      {renderContent()}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto glass-header border-t border-white/5 px-6 py-3 flex justify-between items-center z-[60]">
        <button 
          onClick={() => setActiveTab(Tab.EXPLORE)}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === Tab.EXPLORE ? 'text-primary' : 'text-white/50'}`}
        >
          <span className={`material-symbols-outlined ${activeTab === Tab.EXPLORE ? 'fill-current' : ''}`}>explore</span>
          <span className="text-[10px] font-bold">Explore</span>
        </button>
        
        <button 
          onClick={() => setActiveTab(Tab.SAVED)}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === Tab.SAVED ? 'text-primary' : 'text-white/50'}`}
        >
          <span className={`material-symbols-outlined ${activeTab === Tab.SAVED ? 'fill-current' : ''}`}>map</span>
          <span className="text-[10px] font-bold">Saved</span>
        </button>

        <div className="relative -top-6">
          <button className="size-14 rounded-full bg-primary text-background-dark shadow-[0_8px_24px_rgba(13,242,89,0.3)] flex items-center justify-center active:scale-90 transition-transform">
            <span className="material-symbols-outlined text-[32px]">add</span>
          </button>
        </div>

        <button 
          onClick={() => setActiveTab(Tab.AIGUIDE)}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === Tab.AIGUIDE ? 'text-primary' : 'text-white/50'}`}
        >
          <span className={`material-symbols-outlined ${activeTab === Tab.AIGUIDE ? 'fill-current' : ''}`}>psychology</span>
          <span className="text-[10px] font-bold">AI Guide</span>
        </button>

        <button 
          onClick={() => setActiveTab(Tab.SAFETY)}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === Tab.SAFETY ? 'text-primary' : 'text-white/50'}`}
        >
          <span className={`material-symbols-outlined ${activeTab === Tab.SAFETY ? 'fill-current' : ''}`}>settings</span>
          <span className="text-[10px] font-bold">Safety</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
