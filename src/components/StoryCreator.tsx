import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, ArrowRight, Wand2, RefreshCw, AlertCircle, Smile } from "lucide-react";
import { StoryConfig } from "../types";
import {
  SUGGESTED_CHARACTER_TYPES,
  SUGGESTED_ATTRIBUTES,
  SUGGESTED_GENRES,
  SUGGESTED_THEMES
} from "../data";

interface StoryCreatorProps {
  onGenerate: (config: StoryConfig) => void;
  isGenerating: boolean;
  error: string | null;
}

export default function StoryCreator({ onGenerate, isGenerating, error }: StoryCreatorProps) {
  // Config state
  const [protagonistName, setProtagonistName] = useState("Pip");
  const [protagonistType, setProtagonistType] = useState("Squirrel");
  const [protagonistAttribute, setProtagonistAttribute] = useState("who lost their favorite red balloon");
  const [genre, setGenre] = useState("Magical Whispering Forest");
  const [theme, setTheme] = useState("learning that sharing makes everyone happy");
  const [ageGroup, setAgeGroup] = useState<'toddler' | 'preschool' | 'school_age'>("preschool");
  const [tone, setTone] = useState<'funny' | 'calm' | 'adventurous' | 'whimsical'>("whimsical");

  // Generate random kids parameters to create instant sparks
  const randomizeConfig = () => {
    // Random names list
    const randomNames = [
      "Pip", "Luna", "Olli", "Ziggy", "Pippin", "Barnaby", "Bella", "Toby", 
      "Squeak", "Milo", "Coco", "Sparky", "Finley", "Roxy", "Noodle"
    ];
    const newName = randomNames[Math.floor(Math.random() * randomNames.length)];
    const randomChar = SUGGESTED_CHARACTER_TYPES[Math.floor(Math.random() * SUGGESTED_CHARACTER_TYPES.length)];
    const randomAttr = SUGGESTED_ATTRIBUTES[Math.floor(Math.random() * SUGGESTED_ATTRIBUTES.length)];
    const randomGenre = SUGGESTED_GENRES[Math.floor(Math.random() * SUGGESTED_GENRES.length)];
    const randomTheme = SUGGESTED_THEMES[Math.floor(Math.random() * SUGGESTED_THEMES.length)];
    
    const ageGroups: ("toddler" | "preschool" | "school_age")[] = ["toddler", "preschool", "school_age"];
    const randomAge = ageGroups[Math.floor(Math.random() * ageGroups.length)];
    
    const tones: ("funny" | "calm" | "adventurous" | "whimsical")[] = ["funny", "calm", "adventurous", "whimsical"];
    const randomTone = tones[Math.floor(Math.random() * tones.length)];

    setProtagonistName(newName);
    setProtagonistType(randomChar.value);
    setProtagonistAttribute(randomAttr.value);
    setGenre(randomGenre.value);
    setTheme(randomTheme.value);
    setAgeGroup(randomAge);
    setTone(randomTone);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!protagonistName.trim()) return;

    onGenerate({
      protagonistName: protagonistName.trim(),
      protagonistType,
      protagonistAttribute,
      genre,
      theme,
      ageGroup,
      tone
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 sm:py-6" id="story-creator-interface">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-[24px] sm:rounded-[40px] border-4 border-[#4A4E69] p-4 sm:p-6 md:p-10 shadow-[6px_6px_0px_0px_rgba(74,78,105,1)] sm:shadow-[12px_12px_0px_0px_rgba(74,78,105,1)] relative overflow-visible"
      >
        {/* Playful Floating Starlight Stamps - Hidden on small screen viewports to avoid out-of-bounds horizontal scrollbars */}
        <div className="hidden sm:block absolute -top-4 -left-4 w-12 h-12 bg-[#6BCB77] border-4 border-[#4A4E69] rounded-lg rotate-12 z-10" />
        <div className="hidden sm:block absolute -bottom-4 -right-4 w-12 h-12 bg-[#FF6B6B] border-4 border-[#4A4E69] rounded-full -rotate-12 z-10" />

        <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center mb-6 sm:mb-8 gap-4 pb-5 sm:pb-6 border-b-4 border-[#4A4E69]/10">
          <div className="text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#4A4E69] tracking-tight flex items-center justify-center md:justify-start gap-2">
              <span>🪄 Paint Your Adventure!</span>
            </h2>
            <p className="text-[#4A4E69]/80 mt-2 font-bold text-xs sm:text-sm">Design your custom storybook character and watch as the magical paintbrush paints custom illustrations!</p>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={randomizeConfig}
            className="flex items-center justify-center gap-2 bg-[#FFD93D] hover:bg-[#ffe16b] text-[#4A4E69] font-black px-4 sm:px-5 py-2.5 sm:py-3 rounded-full shadow-[2px_2px_0px_0px_rgba(74,78,105,1)] sm:shadow-[3px_3px_0px_0px_rgba(74,78,105,1)] cursor-pointer transition-all border-4 border-[#4A4E69] text-xs select-none shrink-0"
            type="button"
          >
            <Sparkles className="w-4 h-4 text-[#FF6B6B] stroke-[3px]" />
            Surprise Me Spark!
          </motion.button>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-rose-50 border-4 border-[#4A4E69] text-[#4A4E69] p-4 sm:p-5 rounded-[20px] sm:rounded-[24px] mb-6 sm:mb-8 flex items-start gap-3 text-xs sm:text-sm font-bold shadow-[3px_3px_0px_0px_rgba(74,78,105,1)] sm:shadow-[4px_4px_0px_0px_rgba(74,78,105,1)]"
          >
            <AlertCircle className="w-5 h-5 shrink-0 text-[#FF6B6B] mt-0.5" />
            <div>
              <p className="font-extrabold text-[#FF6B6B]">Magical Quill Glitch</p>
              <p className="opacity-90 mt-1">{error}</p>
            </div>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
          {/* STEP 1: PROTAGONIST SECTION */}
          <div className="bg-[#FFF8E7] rounded-[20px] sm:rounded-[28px] p-4 sm:p-6 border-4 border-[#4A4E69] space-y-4 sm:space-y-5 shadow-[3px_3px_0px_0px_rgba(74,78,105,1)] sm:shadow-[4px_4px_0px_0px_rgba(74,78,105,1)]">
            <h3 className="text-base sm:text-lg font-black text-[#4A4E69] flex items-center gap-2 border-b-2 border-[#4A4E69]/10 pb-3">
              <span className="text-lg sm:text-xl">🌟</span> Step 1: Who is the Adventure's Hero?
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:grid-cols-2">
              {/* Name */}
              <div>
                <label className="block text-[#4A4E69] font-black text-xs uppercase tracking-wider mb-2">Hero's Name</label>
                <input
                  type="text"
                  maxLength={15}
                  value={protagonistName}
                  onChange={(e) => setProtagonistName(e.target.value)}
                  placeholder="Give them a cute name..."
                  className="w-full bg-white border-4 border-[#4A4E69] rounded-2xl px-4 py-3 font-extrabold focus:outline-none focus:bg-white text-[#4A4E69] text-sm placeholder:text-[#4A4E69]/40"
                  required
                />
              </div>

              {/* Character Type (Visual selectors) */}
              <div>
                <label className="block text-[#4A4E69] font-black text-xs uppercase tracking-wider mb-2">Species / Magic Shape</label>
                <select
                  value={protagonistType}
                  onChange={(e) => setProtagonistType(e.target.value)}
                  className="w-full bg-white border-4 border-[#4A4E69] rounded-2xl px-4 py-3 font-extrabold focus:outline-none text-[#4A4E69] text-sm"
                >
                  {SUGGESTED_CHARACTER_TYPES.map((char) => (
                    <option key={char.value} value={char.value}>
                      {char.emoji} {char.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quick-choice custom buttons */}
            <div>
              <label className="block text-[#4A4E69] font-black text-xs uppercase tracking-wider mb-2">Personality Trait or Quirk</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SUGGESTED_ATTRIBUTES.map((attr) => (
                  <button
                    key={attr.value}
                    type="button"
                    onClick={() => setProtagonistAttribute(attr.value)}
                    className={`text-left p-3.5 rounded-xl border-4 font-black text-xs cursor-pointer transition-all ${
                      protagonistAttribute === attr.value
                        ? "bg-[#FF6B6B] border-[#4A4E69] text-white shadow-[2px_2px_0px_0px_rgba(74,78,105,1)]"
                        : "bg-white border-[#4A4E69]/10 text-[#4A4E69] hover:border-[#4A4E69] hover:bg-white"
                    }`}
                  >
                    {attr.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* STEP 2: WORLD & SETTING */}
          <div className="bg-[#FFF8E7] rounded-[20px] sm:rounded-[28px] p-4 sm:p-6 border-4 border-[#4A4E69] space-y-4 shadow-[3px_3px_0px_0px_rgba(74,78,105,1)] sm:shadow-[4px_4px_0px_0px_rgba(74,78,105,1)]">
            <h3 className="text-base sm:text-lg font-black text-[#4A4E69] flex items-center gap-2 border-b-2 border-[#4A4E69]/10 pb-3">
              <span className="text-lg sm:text-xl">✈️</span> Step 2: Where is the Magical Setting?
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {SUGGESTED_GENRES.map((g) => (
                <button
                  key={g.value}
                  type="button"
                  onClick={() => setGenre(g.value)}
                  className={`flex items-center gap-3 sm:gap-3.5 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border-4 font-black text-xs cursor-pointer transition-all ${
                    genre === g.value
                      ? "bg-[#4D96FF] border-[#4A4E69] text-white shadow-[2px_2px_0px_0px_rgba(74,78,105,1)] sm:shadow-[3px_3px_0px_0px_rgba(74,78,105,1)]"
                      : "bg-white border-[#4A4E69]/10 text-[#4A4E69] hover:border-[#4A4E69] hover:bg-white"
                  }`}
                >
                  <span className="text-xl sm:text-2xl">{g.emoji}</span>
                  <span className="text-left leading-tight">{g.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* STEP 3: MORAL LESSON / THEME */}
          <div className="bg-[#FFF8E7] rounded-[20px] sm:rounded-[28px] p-4 sm:p-6 border-4 border-[#4A4E69] space-y-4 shadow-[3px_3px_0px_0px_rgba(74,78,105,1)] sm:shadow-[4px_4px_0px_0px_rgba(74,78,105,1)]">
            <h3 className="text-base sm:text-lg font-black text-[#4A4E69] flex items-center gap-2 border-b-2 border-[#4A4E69]/10 pb-3">
              <span className="text-lg sm:text-xl">❤️</span> Step 3: What Core Virtue or Heart?
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pb-1">
              {SUGGESTED_THEMES.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setTheme(t.value)}
                  className={`text-left p-3.5 sm:p-4 rounded-xl border-4 font-black transition-all ${
                    theme === t.value
                      ? "bg-[#6BCB77] border-[#4A4E69] text-white shadow-[2px_2px_0px_0px_rgba(74,78,105,1)] sm:shadow-[3px_3px_0px_0px_rgba(74,78,105,1)]"
                      : "bg-white border-[#4A4E69]/10 text-[#4A4E69] hover:border-[#4A4E69] hover:bg-white"
                  }`}
                >
                  <span className="text-xs line-clamp-2 leading-relaxed">{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* STEP 4: AGE GROUP & TONE CONTROLS */}
          <div className="bg-[#FFF8E7] rounded-[20px] sm:rounded-[28px] p-4 sm:p-6 border-4 border-[#4A4E69] shadow-[3px_3px_0px_0px_rgba(74,78,105,1)] sm:shadow-[4px_4px_0px_0px_rgba(74,78,105,1)]">
            <h3 className="text-base sm:text-lg font-black text-[#4A4E69] flex items-center gap-2 border-b-2 border-[#4A4E69]/10 pb-3 mb-4 sm:mb-5">
              <span className="text-lg sm:text-xl">🎒</span> Step 4: Tailor Vocabulary & Book Vibe
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {/* Age Groups */}
              <div>
                <label className="block text-[#4A4E69] font-black text-xs uppercase tracking-wider mb-2">Age / Reading Level</label>
                <div className="grid grid-cols-3 gap-1 bg-white p-1 rounded-xl border-4 border-[#4A4E69]">
                  {(["toddler", "preschool", "school_age"] as const).map((ag) => (
                    <button
                      key={ag}
                      type="button"
                      onClick={() => setAgeGroup(ag)}
                      className={`py-2 px-1 rounded-lg font-black text-[9px] sm:text-xs cursor-pointer capitalize transition-all ${
                        ageGroup === ag
                          ? "bg-[#4D96FF] text-white shadow-sm"
                          : "text-[#4A4E69] hover:bg-slate-50"
                      }`}
                    >
                      {ag === "toddler" ? "👶 Toddler" : ag === "preschool" ? "🧸 Kids" : "🎒 Explorers"}
                    </button>
                  ))}
                </div>
                <p className="text-[10px] sm:text-[11px] text-[#4A4E69]/70 mt-2 italic px-1 font-bold">
                  {ageGroup === "toddler" && "⭐ Toddler level uses repeating rhythmic rhymes, cute onomatopoeias, and ultra sensory words."}
                  {ageGroup === "preschool" && "⭐ Preschool level uses sweet sentences, educational terms, and rich rhythmic dialogue."}
                  {ageGroup === "school_age" && "⭐ Explorer level features complex plots, rich vocabulary development, and vibrant idioms."}
                </p>
              </div>

              {/* Story Tone */}
              <div>
                <label className="block text-[#4A4E69] font-black text-xs uppercase tracking-wider mb-2">Artistic Vibe / Tone</label>
                <div className="grid grid-cols-2 xs:grid-cols-4 md:grid-cols-2 gap-1 bg-white p-1 rounded-xl border-4 border-[#4A4E69]">
                  {(["whimsical", "funny", "calm", "adventurous"] as const).map((tn) => (
                    <button
                      key={tn}
                      type="button"
                      onClick={() => setTone(tn)}
                      className={`py-2 px-1 rounded-lg font-black text-[9px] sm:text-xs cursor-pointer capitalize transition-all text-center ${
                        tone === tn
                          ? "bg-[#4D96FF] text-white shadow-sm"
                          : "text-[#4A4E69] hover:bg-slate-50"
                      }`}
                    >
                      {tn === "whimsical" && "🎈 Magic"}
                      {tn === "funny" && "🤪 Giggly"}
                      {tn === "calm" && "🌙 Sleepy"}
                      {tn === "adventurous" && "⚔️ Brave"}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ACTION BUTTON */}
          <div className="pt-4 text-center">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isGenerating}
              type="submit"
              className={`w-full sm:w-auto sm:min-w-[320px] bg-[#6BCB77] hover:bg-[#5fc06c] text-white font-black text-base sm:text-lg px-6 sm:px-8 py-3.5 sm:py-4.5 rounded-full shadow-[3px_3px_0px_0px_#4A4E69] sm:shadow-[5px_5px_0px_0px_#4A4E69] border-4 border-[#4A4E69] flex items-center justify-center gap-3 cursor-pointer select-none transition-all ${
                isGenerating ? "opacity-60 cursor-not-allowed shadow-none translate-y-1" : ""
              }`}
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-5 h-5 sm:w-6 sm:h-6 animate-spin text-white stroke-[3px]" />
                  Mixing Magic Inks...
                </>
              ) : (
                <>
                  <Wand2 className="w-5 h-5 sm:w-6 sm:h-6 text-white stroke-[3px]" />
                  Generate Storybook!
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-white stroke-[3px]" />
                </>
              )}
            </motion.button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
export type { StoryCreatorProps };
