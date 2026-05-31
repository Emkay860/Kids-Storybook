import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, ArrowRight, Play, Pause, RotateCcw, 
  Volume2, VolumeX, Eye, BookOpen, Sparkles, CheckCircle2, ChevronRight, HelpCircle
} from "lucide-react";
import { Story, StoryPage } from "../types";
import MagicIllustrator from "./MagicIllustrator";

const GEMINI_VOICES = [
  { id: "Aoede", label: "🎀 Aoede (Gentle & Dreamy Female)", desc: "Warm, soft, soothing female voice - perfect for bedtime stories." },
  { id: "Kore", label: "🍎 Kore (Bright & Clear Female)", desc: "Cheerful and expressive female voice - like an enthusiastic library storyteller." },
  { id: "Zephyr", label: "🍃 Zephyr (Warm & Helpful Male)", desc: "Calm, gentle, and friendly male companion voice." },
  { id: "Charon", label: "📖 Charon (Wise & Cozy Male)", desc: "Rich, soothing storybook cadence, excellent for bedtime." },
  { id: "Fenrir", label: "🏔️ Fenrir (Resonant & Calm Male)", desc: "Deep, comfortable male storyteller voice." },
  { id: "Puck", label: "🎈 Puck (Playful & Lively Child-like)", desc: "High-spirited, animated, and child-like voice - great for fun toddler adventures." },
];

interface StoryReaderProps {
  story: Story;
  onBack: () => void;
  onUpdateStory: (updatedStory: Story) => void;
}

export default function StoryReader({ story, onBack, onUpdateStory }: StoryReaderProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [voiceType, setVoiceType] = useState<'device' | 'magic'>('magic');
  const [currentWordIndex, setCurrentWordIndex] = useState<number | null>(null);
  const [selectedAiVoice, setSelectedAiVoice] = useState<string>('Aoede');
  
  // Audio playback speed (for Toddlers to Schoolers)
  const [speed, setSpeed] = useState<number>(1); // 0.8: Turtle, 1.0: Normal, 1.2: Rabbit
  const [autoAdvance, setAutoAdvance] = useState(true);

  // States for dynamic image loading
  const [loadingImages, setLoadingImages] = useState<{ [key: number]: boolean }>({});
  const [imageErrors, setImageErrors] = useState<{ [key: number]: string | null }>({});

  // Audio References
  const speechUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const activeAudioSourceRef = useRef<AudioBufferSourceNode | null>(null);

  const pages = story.pages;
  const activePage = pages[currentPage];

  // Clean values
  const words = activePage.text.split(/\s+/);

  // 1. BACKGROUND PRE-FETCHING SYSTEM
  useEffect(() => {
    // Generate current page illustration if empty
    if (!activePage.imageUrl && !loadingImages[activePage.pageNumber]) {
      handleGenerateIllustration(currentPage);
    }

    // Pre-fetch next page illustration in the background for zero-wait scrolling!
    const nextPage = currentPage + 1;
    if (nextPage < pages.length) {
      const nextStoryPage = pages[nextPage];
      if (!nextStoryPage.imageUrl && !loadingImages[nextStoryPage.pageNumber]) {
        console.log(`Pre-fetching next page illustration for Page ${nextPage + 1} background...`);
        handleGenerateIllustration(nextPage);
      }
    }
  }, [currentPage, story]);

  // Cleanup speak when leaving page
  useEffect(() => {
    stopNarration();
    return () => {
      stopNarration();
    };
  }, [currentPage]);

  // 2. FETCH ILLUSTRATION FROM EXPRESS API
  const handleGenerateIllustration = async (pageIdx: number) => {
    const pageObj = story.pages[pageIdx];
    if (!pageObj) return;

    setLoadingImages(prev => ({ ...prev, [pageObj.pageNumber]: true }));
    setImageErrors(prev => ({ ...prev, [pageObj.pageNumber]: null }));

    try {
      const response = await fetch("/api/stories/illustration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: pageObj.illustrationPrompt })
      });

      if (!response.ok) {
        throw new Error("Spell failed to summon image");
      }

      const data = await response.json();
      
      // Update story with the imageURL (even if null to fall back to magic vector)
      const updatedPages = [...story.pages];
      updatedPages[pageIdx] = {
        ...updatedPages[pageIdx],
        imageUrl: data.imageUrl // base64 or null
      };

      onUpdateStory({
        ...story,
        pages: updatedPages
      });

    } catch (err: any) {
      console.error("Illustration build error:", err);
      setImageErrors(prev => ({ ...prev, [pageObj.pageNumber]: err.message }));
    } finally {
      setLoadingImages(prev => ({ ...prev, [pageObj.pageNumber]: false }));
    }
  };

  // 3. START NARRATION BASED ON MODE SELECTOR
  const startNarration = async () => {
    stopNarration();

    if (voiceType === 'device') {
      runDeviceSpeechSynthesis();
    } else {
      await runMagicGeminiVoice();
    }
  };

  // 4. STOP NARRATION
  const stopNarration = () => {
    // Stop local SpeechSynthesis
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    // Stop server Audio Nodes
    if (activeAudioSourceRef.current) {
      try {
        activeAudioSourceRef.current.stop();
      } catch (e) {}
      activeAudioSourceRef.current = null;
    }
    setIsPlaying(false);
    setCurrentWordIndex(null);
  };

  // 5. LOCAL BROWSER SPEECH SYNTHESIS ENGINE (WITH HIGHLIGHTING)
  const runDeviceSpeechSynthesis = () => {
    if (!window.speechSynthesis) {
      alert("Uh oh! Your device does not support Web Speech, please turn on cloud voice.");
      return;
    }

    const utterance = new SpeechSynthesisUtterance(activePage.text);
    speechUtteranceRef.current = utterance;

    // Pick a cute child-like or storytelling voice
    const voices = window.speechSynthesis.getVoices();
    const storytellingVoice = voices.find(v => 
      v.name.includes("Google US English") || 
      v.name.includes("Natural") || 
      v.name.includes("Samantha") ||
      v.name.includes("Daniel")
    );
    if (storytellingVoice) {
      utterance.voice = storytellingVoice;
    }

    // Set interactive speed matching selected multipliers
    utterance.rate = speed; 
    utterance.pitch = 1.15; // slightly higher pitch for lively cartoon children vibes!

    // Track word-boundaries in real-time
    utterance.onboundary = (event) => {
      if (event.name === 'word') {
        const charIdx = event.charIndex;
        const leftSide = activePage.text.substring(0, charIdx);
        // Clean multi spaces and find index
        const cleanedLeft = leftSide.trim();
        const spokenWordCount = cleanedLeft === "" ? 0 : cleanedLeft.split(/\s+/).length;
        setCurrentWordIndex(spokenWordCount);
      }
    };

    utterance.onstart = () => {
      setIsPlaying(true);
    };

    utterance.onend = () => {
      setCurrentWordIndex(null);
      setIsPlaying(false);

      // Auto-advance pages safely
      if (autoAdvance && currentPage < pages.length - 1) {
        setTimeout(() => {
          handleNextPage();
        }, 1800);
      }
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      setCurrentWordIndex(null);
    };

    window.speechSynthesis.speak(utterance);
  };

  // 6. PREMIUM GEMINI AI SPEECH ENGINE (RAW INT16 TO FLOAT32 CONVERSION)
  const runMagicGeminiVoice = async () => {
    setIsPlaying(true);
    try {
      const response = await fetch("/api/stories/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          text: activePage.text,
          voiceName: selectedAiVoice
        })
      });

      if (!response.ok) {
        throw new Error("Magical Voice channel failed");
      }

      const data = await response.json();
      if (!data.audio || data.useBrowserFallback) {
        console.warn("AI voice returned fallback, running client voice instead...");
        runDeviceSpeechSynthesis();
        return;
      }

      // Playback Raw binary PCM audio returned by Gemini
      playPcmAudio(data.audio);

    } catch (err) {
      console.error("Gemini voice failed, using browser local voice instead:", err);
      runDeviceSpeechSynthesis();
    }
  };

  const playPcmAudio = (base64Data: string) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) {
        runDeviceSpeechSynthesis();
        return;
      }

      if (!audioContextRef.current) {
        audioContextRef.current = new AudioCtx();
      }
      const ctx = audioContextRef.current;

      const binary = atob(base64Data);
      const len = binary.length;
      const arrayBuffer = new ArrayBuffer(len);
      const view = new DataView(arrayBuffer);

      for (let i = 0; i < len; i++) {
        view.setUint8(i, binary.charCodeAt(i));
      }

      const int16Array = new Int16Array(arrayBuffer);
      const audioBuffer = ctx.createBuffer(1, int16Array.length, 24000); // Gemini TTS preview uses 24000Hz
      const channelData = audioBuffer.getChannelData(0);

      // Convert Int16 range (-32768 to 32767) to Float32 range (-1.0 to 1.0)
      for (let i = 0; i < int16Array.length; i++) {
        channelData[i] = int16Array[i] / 32768.0;
      }

      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(ctx.destination);
      activeAudioSourceRef.current = source;

      source.onended = () => {
        setIsPlaying(false);
        if (autoAdvance && currentPage < pages.length - 1) {
          setTimeout(() => {
            handleNextPage();
          }, 1800);
        }
      };

      source.start(0);
      setIsPlaying(true);

    } catch (err) {
      console.error("PCM Playback crash, falling back:", err);
      runDeviceSpeechSynthesis();
    }
  };

  const handleNextPage = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(prev => prev - 1);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4" id="storybook-reader-view">
      {/* HEADER CONTROLS */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 mb-6 sm:mb-8">
        <button
          onClick={onBack}
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-white border-4 border-[#4A4E69] rounded-full font-bold text-[#4A4E69] shadow-[3px_3px_0px_0px_rgba(74,78,105,1)] hover:translate-y-0.5 active:translate-y-1 active:shadow-none transition-all cursor-pointer text-xs uppercase tracking-wider w-full sm:w-auto"
        >
          <ArrowLeft className="w-4 h-4 text-[#4A4E69] stroke-[2.5px] shrink-0" />
          Library Shelf
        </button>

        <div className="flex items-center gap-1 sm:gap-2 bg-white p-1 sm:p-1.5 rounded-full border-4 border-[#4A4E69] shadow-[3px_3px_0px_0px_rgba(74,78,105,1)] justify-center">
          <button
            onClick={() => { stopNarration(); setVoiceType('device'); }}
            className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs font-black transition-all cursor-pointer ${
              voiceType === 'device' 
                ? "bg-[#FFD93D] text-[#4A4E69]" 
                : "text-[#4A4E69]/70 hover:text-[#4A4E69]"
            }`}
          >
            🗣️ Highlight Reader
          </button>
          <button
            onClick={() => { stopNarration(); setVoiceType('magic'); }}
            className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1 sm:gap-1.5 ${
              voiceType === 'magic' 
                ? "bg-[#FF6B6B] text-white" 
                : "text-[#4A4E69]/70 hover:text-[#4A4E69]"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 fill-[#FFD93D] stroke-[#4A4E69] text-amber-300 shrink-0" />
            🪄 Magical Cloud AI
          </button>
        </div>
      </div>

      {/* DUAL PAGE OPEN STORYBOOK LAYOUT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch md:min-h-[480px]">
        {/* --- LEFT PAGE (ILLUSTRATION BOX - NEOPRUTALIST WRAPPED) --- */}
        <div className="bg-white border-4 border-[#4A4E69] rounded-[24px] sm:rounded-[40px] p-4 sm:p-6 flex flex-col justify-center items-center shadow-[6px_6px_0px_0px_rgba(74,78,105,1)] md:shadow-[10px_10px_0px_0px_rgba(74,78,105,1)] relative overflow-hidden group">
          {/* Subtle Abstract backdrop gradient to elevate drawings */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#FFD93D]/5 via-[#6BCB77]/5 to-[#4D96FF]/5 pointer-events-none" />
          
          <div className="w-full h-full aspect-[4/3] relative rounded-[18px] sm:rounded-[28px] overflow-hidden border-4 border-[#4A4E69] shadow-md bg-stone-50">
            <AnimatePresence mode="wait">
              {loadingImages[activePage.pageNumber] ? (
                <div className="absolute inset-0 z-10">
                  <MagicIllustrator 
                    key="loading" 
                    protagonistType={story.config.protagonistType} 
                    genre={story.config.genre} 
                    isLoading={true} 
                  />
                  {/* Dynamic generation footer overlay */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md border-2 border-[#4A4E69] rounded-xl p-3 shadow-md">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 bg-[#6BCB77] rounded-full animate-ping" />
                      <span className="text-[#4A4E69] font-black text-[10px] sm:text-xs">Magic brush is coloring story page...</span>
                    </div>
                  </div>
                </div>
              ) : activePage.imageUrl ? (
                <motion.div
                  key={currentPage}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  className="w-full h-full relative"
                >
                  <img
                    src={activePage.imageUrl}
                    alt={activePage.illustrationPrompt}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Small visual prompt hint button for parents */}
                  <div className="absolute bottom-3 right-3 bg-[#4A4E69] p-1.5 rounded-full text-white cursor-help group transition-all border border-white max-w-[24px] max-h-[24px] overflow-hidden hover:max-w-[250px] hover:max-h-[100px] hover:rounded-xl">
                    <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                    <span className="hidden group-hover:block ml-2 text-[9px] font-bold text-stone-200">
                      <strong>Style:</strong> Magic cartoon character, vibrant colors, child illustration
                    </span>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key={`fallback-${currentPage}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full h-full"
                >
                  <MagicIllustrator 
                    protagonistType={story.config.protagonistType} 
                    genre={story.config.genre} 
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* --- RIGHT PAGE (STORY TEXT BOX - NEOPRUTALIST WRAPPED) --- */}
        <div className="bg-white border-4 border-[#4A4E69] rounded-[24px] sm:rounded-[40px] p-5 sm:p-8 md:p-12 shadow-[6px_6px_0px_0px_rgba(74,78,105,1)] md:shadow-[10px_10px_0px_0px_rgba(74,78,105,1)] flex flex-col justify-between relative min-h-[320px] md:min-h-[380px]">
          {/* Top Stamp Ornament - Hidden on mobile screens to avoid clipping bounds */}
          <div className="hidden sm:block absolute -top-4 -left-4 w-12 h-12 bg-[#6BCB77] border-4 border-[#4A4E69] rounded-lg rotate-12 pointer-events-none" />

          {/* Text Content */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#4A4E69]/70 font-black tracking-wider uppercase mb-4 sm:mb-5 border-b border-[#4A4E69]/10 pb-3">
              <span className="text-[#FF6B6B] font-extrabold truncate max-w-[220px] text-center sm:text-left">{story.title}</span>
              <span className="bg-[#FFF8E7] px-3.5 py-1 rounded-full border border-[#4A4E69] text-xs text-center self-center sm:self-auto">Page {currentPage + 1} of {pages.length}</span>
            </div>

            {/* Giant cozy story text spread */}
            <div className="font-serif text-[#4A4E69] text-base sm:text-lg md:text-2xl leading-relaxed md:leading-extra-relaxed tracking-wide min-h-[120px] sm:min-h-[180px] flex items-center mb-4 sm:mb-0">
              <p className="w-full">
                {words.map((word, index) => {
                  const isHighlighted = voiceType === 'device' && currentWordIndex !== null && index === currentWordIndex;
                  return (
                    <motion.span
                      key={index}
                      animate={isHighlighted ? { scale: 1.05, y: -1 } : { scale: 1, y: 0 }}
                      className={`inline-block mr-1 sm:mr-1.5 px-0.5 sm:px-1 rounded-md transition-all duration-100 font-bold ${
                        isHighlighted 
                          ? "bg-[#FFD93D] text-[#4A4E69] shadow-sm transform rotate-1 scale-105" 
                          : ""
                      }`}
                    >
                      {word}
                    </motion.span>
                  );
                })}
              </p>
            </div>
          </div>

          {/* PAGE CONTROLS BAR WITH PLAY/SPEED */}
          <div className="mt-5 sm:mt-8 pt-4 sm:pt-6 border-t-4 border-[#4A4E69]/10 space-y-4">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              
              {/* Voice action and playback controls */}
              <div className="flex flex-wrap items-center gap-3">
                {isPlaying ? (
                  <button
                    onClick={stopNarration}
                    className="w-12 h-12 sm:w-14 sm:h-14 bg-[#FF6B6B] border-4 border-[#4A4E69] rounded-full flex items-center justify-center text-white shadow-[2px_2px_0px_0px_rgba(74,78,105,1)] hover:translate-y-0.5 active:translate-y-1 transition-all cursor-pointer shrink-0"
                    title="Stop Narration"
                  >
                    <Pause className="w-5 h-5 sm:w-6 sm:h-6 fill-white text-white stroke-[2.5px]" />
                  </button>
                ) : (
                  <button
                    onClick={startNarration}
                    className="w-12 h-12 sm:w-14 sm:h-14 bg-[#4D96FF] border-4 border-[#4A4E69] rounded-full flex items-center justify-center text-white shadow-[2px_2px_0px_0px_rgba(74,78,105,1)] hover:translate-y-0.5 active:translate-y-1 transition-all cursor-pointer animate-pulse shrink-0"
                    title="Listen Aloud"
                  >
                    <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-white text-white ml-0.5 stroke-[2.5px]" />
                  </button>
                )}

                {/* Speech rate toggle (Only for device synthesis engine) */}
                {voiceType === 'device' && (
                  <div className="flex bg-[#FFF8E7] p-1 rounded-full border-2 border-[#4A4E69] gap-0.5 shadow-[1px_1px_0px_0px_rgba(74,78,105,1)]">
                    <button
                      onClick={() => { stopNarration(); setSpeed(0.85); }}
                      className={`px-2 py-1 rounded-full text-[9px] font-black cursor-pointer transition-all ${
                        speed < 1 ? "bg-[#FFD93D] text-[#4A4E69]" : "text-[#4A4E69]/65"
                      }`}
                      title="Slow speak"
                    >
                      🐢 Slow
                    </button>
                    <button
                      onClick={() => { stopNarration(); setSpeed(1); }}
                      className={`px-2 py-1 rounded-full text-[9px] font-black cursor-pointer transition-all ${
                        speed === 1 ? "bg-[#FFD93D] text-[#4A4E69]" : "text-[#4A4E69]/65"
                      }`}
                    >
                      🧑 Normal
                    </button>
                    <button
                      onClick={() => { stopNarration(); setSpeed(1.2); }}
                      className={`px-2 py-1 rounded-full text-[9px] font-black cursor-pointer transition-all ${
                        speed > 1 ? "bg-[#FFD93D] text-[#4A4E69]" : "text-[#4A4E69]/65"
                      }`}
                      title="Fast speak"
                    >
                      🐰 Fast
                    </button>
                  </div>
                )}

                {/* AI Voice selector (Only for Premium AI engine) */}
                {voiceType === 'magic' && (
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <div className="relative">
                      <select
                        value={selectedAiVoice}
                        onChange={(e) => { stopNarration(); setSelectedAiVoice(e.target.value); }}
                        className="bg-white border-4 border-[#4A4E69] rounded-2xl px-4 py-2 font-black text-xs text-[#4A4E69] focus:outline-none cursor-pointer shadow-[2px_2px_0px_0px_rgba(74,78,105,1)] hover:bg-[#FFF8E7] transition-all select-none pr-8 appearance-none"
                        style={{ backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%234A4E69%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center', backgroundSize: '16px' }}
                      >
                        {GEMINI_VOICES.map((v) => (
                          <option key={v.id} value={v.id}>
                            {v.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <span className="text-[10px] text-[#4A4E69]/70 font-bold max-w-[180px] leading-tight">
                      {GEMINI_VOICES.find(v => v.id === selectedAiVoice)?.desc}
                    </span>
                  </div>
                )}
              </div>

              {/* Turning Page selectors - Full width pagination on mobile screens for finger-friendly usage */}
              <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto mt-2 sm:mt-0">
                <button
                  disabled={currentPage === 0}
                  onClick={handlePrevPage}
                  className={`flex items-center justify-center w-11 h-11 rounded-full border-4 border-[#4A4E69] font-bold transition-all shrink-0 ${
                    currentPage === 0
                      ? "opacity-40 cursor-not-allowed bg-stone-100"
                      : "bg-[#FFF8E7] text-[#4A4E69] hover:bg-white shadow-[2px_2px_0px_0px_rgba(74,78,105,1)] cursor-pointer"
                  }`}
                >
                  <ArrowLeft className="w-5 h-5 text-[#4A4E69] stroke-[2.5px]" />
                </button>
                
                <span className="font-sans text-xs text-[#4A4E69] font-black text-center whitespace-nowrap">Page {currentPage + 1}</span>

                {currentPage === pages.length - 1 ? (
                  <button
                    disabled={true}
                    className="flex items-center justify-center w-11 h-11 rounded-full border-4 border-[#4A4E69] opacity-40 cursor-not-allowed bg-stone-100 shrink-0"
                  >
                    <ArrowRight className="w-5 h-5 text-[#4A4E69] stroke-[2.5px]" />
                  </button>
                ) : (
                  <button
                    onClick={handleNextPage}
                    className="px-4 sm:px-5 py-2 sm:py-2.5 bg-[#6BCB77] text-white border-4 border-[#4A4E69] rounded-2xl font-black text-xs hover:bg-[#5fc06c] shadow-[2px_2px_0px_0px_rgba(74,78,105,1)] sm:shadow-[3px_3px_0px_0px_rgba(74,78,105,1)] flex items-center justify-center shrink-0"
                  >
                    Next Page
                  </button>
                )}
              </div>
            </div>

            {/* Checkbox triggers */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-[10px] sm:text-[11px] text-[#4A4E69]/70 font-bold pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={autoAdvance}
                  onChange={(e) => setAutoAdvance(e.target.checked)}
                  className="rounded-md accent-[#6BCB77] w-4 h-4 text-[#6BCB77] border-2 border-[#4A4E69] focus:ring-0 cursor-pointer"
                />
                <span>🔄 Turn page automatically after text voice finishes</span>
              </label>

              {currentPage === pages.length - 1 && (
                <span className="text-[#6BCB77] font-black flex items-center gap-1 justify-center sm:justify-start">
                  <CheckCircle2 className="w-4 h-4 text-[#6BCB77]" /> Book read! 🎉
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export type { StoryReaderProps };
