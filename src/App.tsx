import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, Sparkles, Wand2, Star, BookLock } from "lucide-react";
import { Story, StoryConfig } from "./types";
import { PRELOADED_STORIES } from "./data";
import Bookshelf from "./components/Bookshelf";
import StoryCreator from "./components/StoryCreator";
import StoryReader from "./components/StoryReader";

export default function App() {
  const [activeView, setActiveView] = useState<'bookshelf' | 'creator' | 'reader'>('bookshelf');
  const [stories, setStories] = useState<Story[]>([]);
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);

  // 1. INITIALIZE STORIES SHELF FROM PEER PRELOADS + LOCALSTORAGE
  useEffect(() => {
    const savedCustomStoriesStr = localStorage.getItem("kids_story_aloud_custom_books");
    let customStories: Story[] = [];
    if (savedCustomStoriesStr) {
      try {
        customStories = JSON.parse(savedCustomStoriesStr);
      } catch (e) {
        console.error("Local storage books parse failure", e);
      }
    }
    setStories([...PRELOADED_STORIES, ...customStories]);
  }, []);

  // 2. SPARKLING WEBAUDIO TONE SYNTHESIZER
  const playMagicSpellTone = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      
      // Sparkling rising C-Major arpeggio sound sequence
      const frequencies = [261.63, 329.63, 392.00, 523.25, 659.25]; // C4, E4, G4, C5, E5
      frequencies.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.12);
        gainNode.gain.setValueAtTime(0.12, now + idx * 0.12);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.12 + 0.45);
        osc.connect(gainNode);
        gainNode.connect(ctx.destination);
        osc.start(now + idx * 0.12);
        osc.stop(now + idx * 0.12 + 0.5);
      });
    } catch (err) {}
  };

  // 3. GENERATION TRIGGER ROUTINE
  const handleGenerateStory = async (config: StoryConfig) => {
    setIsGenerating(true);
    setGenerationError(null);

    try {
      const response = await fetch("/api/stories/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData?.message || errorData?.details || "The magical storytelling quill got stuck! Please try again.");
      }

      const data = await response.json();
      
      // Construct the full new story book object
      const newStory: Story = {
        id: `custom-book-${Date.now()}`,
        title: data.title || "A Magical Adventure",
        summary: data.summary || "A beautiful journey created by your choice.",
        config,
        createdAt: new Date().toISOString(),
        pages: data.pages.map((p: any) => ({
          pageNumber: p.pageNumber,
          text: p.text,
          illustrationPrompt: p.illustrationPrompt,
          imageUrl: null // Generated sequentially or background on the reader screen
        }))
      };

      // Play victory chime sound!
      playMagicSpellTone();

      // Save custom books to localStorage
      const savedCustomStoriesStr = localStorage.getItem("kids_story_aloud_custom_books");
      let currentCustoms: Story[] = [];
      if (savedCustomStoriesStr) {
        try {
          currentCustoms = JSON.parse(savedCustomStoriesStr);
        } catch (e) {}
      }
      
      const updatedCustoms = [newStory, ...currentCustoms];
      localStorage.setItem("kids_story_aloud_custom_books", JSON.stringify(updatedCustoms));

      // Append new storybook to overall app state
      setStories([...PRELOADED_STORIES, ...updatedCustoms]);
      
      // Instantly open the book reader!
      setActiveStory(newStory);
      setActiveView('reader');

    } catch (error: any) {
      console.error("Story creation crash:", error);
      setGenerationError(error?.message || "Spell failed to shape characters. Choose a simpler prompt and summon again!");
    } finally {
      setIsGenerating(false);
    }
  };

  // 4. ERASE CUSTOM BOOK FROM THE BOOKSHELF
  const handleDeleteStory = (id: string) => {
    const savedCustomStoriesStr = localStorage.getItem("kids_story_aloud_custom_books");
    if (!savedCustomStoriesStr) return;

    try {
      const currentCustoms: Story[] = JSON.parse(savedCustomStoriesStr);
      const filteredCustoms = currentCustoms.filter(story => story.id !== id);
      localStorage.setItem("kids_story_aloud_custom_books", JSON.stringify(filteredCustoms));
      
      setStories([...PRELOADED_STORIES, ...filteredCustoms]);
      
      if (activeStory?.id === id) {
        setActiveStory(null);
        setActiveView('bookshelf');
      }
    } catch (e) {
      console.error("Failed to delete custom storybook:", e);
    }
  };

  // 5. UPDATE IMAGE URL UPON GENERATION BACK
  const handleUpdateStory = (updatedStory: Story) => {
    // Save to overall lists
    const updatedStories = stories.map(story => 
      story.id === updatedStory.id ? updatedStory : story
    );
    setStories(updatedStories);
    setActiveStory(updatedStory);

    // If it is a custom storybook, persist to localStorage
    const isCustom = updatedStory.id !== "luna-jellyfish" && updatedStory.id !== "olli-robot";
    if (isCustom) {
      const savedCustomStoriesStr = localStorage.getItem("kids_story_aloud_custom_books");
      if (savedCustomStoriesStr) {
        try {
          const currentCustoms: Story[] = JSON.parse(savedCustomStoriesStr);
          const updatedCustoms = currentCustoms.map(story => 
            story.id === updatedStory.id ? updatedStory : story
          );
          localStorage.setItem("kids_story_aloud_custom_books", JSON.stringify(updatedCustoms));
        } catch (e) {}
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF8E7] text-[#4A4E69] flex flex-col font-sans selection:bg-[#FFD93D]">
      {/* Decorative SVGs and elements for theme */}
      <div className="absolute top-4 left-4 w-12 h-12 bg-[#6BCB77] border-4 border-[#4A4E69] rounded-lg rotate-12 opacity-10 pointer-events-none" />
      <div className="absolute bottom-6 right-6 w-16 h-16 bg-[#FF6B6B] border-4 border-[#4A4E69] rounded-full -rotate-12 opacity-15 pointer-events-none" />

      {/* --- SITE NAVIGATION HEADER BANNER --- */}
      <header className="bg-[#FFF8E7] border-b-4 border-[#4A4E69] sticky top-0 z-50 py-3.5 px-4 sm:px-6 md:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <div 
            onClick={() => { setActiveView('bookshelf'); stopSpeechIfAny(); }} 
            className="flex items-center gap-3 cursor-pointer selection:bg-transparent justify-center sm:justify-start w-full sm:w-auto"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-[#FF6B6B] rounded-full flex items-center justify-center shadow-lg border-2 border-white shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            <div className="text-left">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-[#4A4E69] tracking-tight leading-none">
                Starlight Stories
              </h1>
              <p className="text-[9px] sm:text-[10px] text-[#4A4E69] opacity-75 font-semibold tracking-widest mt-0.5 sm:mt-1 uppercase">Read Aloud & Illustrate 🪄</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 justify-center sm:justify-end w-full sm:w-auto">
            <button
              onClick={() => { setActiveView('bookshelf'); stopSpeechIfAny(); }}
              className={`flex-1 sm:flex-initial px-4 sm:px-5 py-2 font-bold text-xs sm:text-sm rounded-full art-button cursor-pointer border-4 border-[#4A4E69] ${
                activeView === 'bookshelf' 
                  ? "bg-[#FFD93D] text-[#4A4E69] shadow-[3px_3px_0px_0px_rgba(74,78,105,1)]"
                  : "bg-white text-[#4A4E69] opacity-90 shadow-[3px_3px_0px_0px_rgba(74,78,105,1)]"
              }`}
            >
              📚 Library
            </button>
            <button
              onClick={() => { setActiveView('creator'); stopSpeechIfAny(); }}
              className={`flex-1 sm:flex-initial px-4 sm:px-5 py-2 font-bold text-xs sm:text-sm rounded-full art-button cursor-pointer border-4 border-[#4A4E69] flex items-center justify-center gap-1 sm:gap-1.5 ${
                activeView === 'creator' 
                  ? "bg-[#FFD93D] text-[#4A4E69] shadow-[3px_3px_0px_0px_rgba(74,78,105,1)]"
                  : "bg-white text-[#4A4E69] opacity-90 shadow-[3px_3px_0px_0px_rgba(74,78,105,1)]"
              }`}
            >
              <Wand2 className="w-3.5 h-3.5 shrink-0" />
              Create
            </button>
          </div>
        </div>
      </header>

      {/* --- RECHARGEABLE MAIN CORE CHANNELS --- */}
      <main className="flex-1 py-8 relative">
        <AnimatePresence mode="wait">
          {activeView === 'bookshelf' && (
            <motion.div
              key="bookshelf"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <Bookshelf
                stories={stories}
                onSelectStory={(story) => {
                  setActiveStory(story);
                  setActiveView('reader');
                }}
                onDeleteStory={handleDeleteStory}
                onNavigateToCreator={() => setActiveView('creator')}
              />
            </motion.div>
          )}

          {activeView === 'creator' && (
            <motion.div
              key="creator"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <StoryCreator
                onGenerate={handleGenerateStory}
                isGenerating={isGenerating}
                error={generationError}
              />
            </motion.div>
          )}

          {activeView === 'reader' && activeStory && (
            <motion.div
              key="reader"
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <StoryReader
                story={activeStory}
                onUpdateStory={handleUpdateStory}
                onBack={() => {
                  setActiveStory(null);
                  setActiveView('bookshelf');
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* --- CUTE KIDS FOOTER MARGINS --- */}
      <footer className="bg-white border-t-4 border-[#4A4E69] py-5 text-center text-[#4A4E69] font-bold text-xs">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="flex items-center gap-1 opacity-90">
            <span>✨ Crafted with love in modern artistic style for children</span>
          </p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 font-extrabold text-[#4D96FF]">
              <Star className="w-3.5 h-3.5 fill-[#FFD93D] stroke-[#4A4E69] stroke-2" /> Powered by Gemini AI & Imagen 4
            </span>
          </div>
        </div>
      </footer>
    </div>
  );

  // Helper stopping speech when changing main view tab
  function stopSpeechIfAny() {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }
}
