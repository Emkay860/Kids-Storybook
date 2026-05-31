import { useState } from "react";
import { motion } from "motion/react";
import { Plus, Trash2, Library, Star, ChevronRight, Bookmark } from "lucide-react";
import { Story } from "../types";

interface BookshelfProps {
  stories: Story[];
  onSelectStory: (story: Story) => void;
  onDeleteStory: (id: string) => void;
  onNavigateToCreator: () => void;
}

export default function Bookshelf({ stories, onSelectStory, onDeleteStory, onNavigateToCreator }: BookshelfProps) {
  const [filter, setFilter] = useState<string>("all");

  // Filter book lists
  const filteredStories = stories.filter((story) => {
    if (filter === "all") return true;
    const genre = story.config.genre.toLowerCase();
    if (filter === "forest" && genre.includes("forest")) return true;
    if (filter === "ocean" && (genre.includes("sea") || genre.includes("reef") || genre.includes("underwater"))) return true;
    if (filter === "space" && (genre.includes("space") || genre.includes("cosmic") || genre.includes("cloud"))) return true;
    return false;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6" id="virtual-library-bookshelf">
      {/* BRIEF WELCOME BANNER */}
      <div className="text-center mb-6 sm:mb-12 max-w-2xl mx-auto relative px-1">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1.5 bg-[#FFD93D] border-4 border-[#4A4E69] text-[#4A4E69] px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs font-black uppercase tracking-wider mb-3 sm:mb-4 shadow-[2px_2px_0px_0px_rgba(74,78,105,1)]"
        >
          <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-[#FF6B6B] stroke-[#4A4E69] stroke-2" />
          <span>Magic Story Corner</span>
        </motion.div>
        
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#4A4E69] tracking-tight leading-tight">
          Read, Listen & Learn!
        </h1>
        <p className="text-[#4A4E69]/80 font-bold mt-2 sm:mt-3 leading-relaxed text-xs sm:text-sm md:text-base">
          Pick a cozy book from the shelf below to look at pictures, listen to magical text-to-speech, and expand your vocabulary, or paint your own custom starry adventure!
        </p>
      </div>

      {/* CATEGORY FILTER SHELF & WRITE BUTTON */}
      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center bg-white border-4 border-[#4A4E69] rounded-[20px] sm:rounded-[28px] p-3 sm:p-4 mb-6 sm:mb-10 gap-3 sm:gap-4 shadow-[4px_4px_0px_0px_rgba(74,78,105,1)] sm:shadow-[6px_6px_0px_0px_rgba(74,78,105,1)]">
        <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-center md:justify-start">
          {[
            { value: "all", label: "📚 All Books" },
            { value: "forest", label: "🌲 Whispering Forest" },
            { value: "ocean", label: "🐠 Ocean Reef" },
            { value: "space", label: "🚀 Outer Space" }
          ].map((cat) => (
            <button
              key={cat.value}
              onClick={() => setFilter(cat.value)}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-black cursor-pointer transition-all border-2 border-[#4A4E69] ${
                filter === cat.value
                  ? "bg-[#FF6B6B] text-white shadow-[2px_2px_0px_0px_rgba(74,78,105,1)]"
                  : "bg-[#FFF8E7] hover:bg-[#FFF] text-[#4A4E69] shadow-[1px_1px_0px_0px_rgba(74,78,105,0.5)] sm:shadow-[2px_2px_0px_0px_rgba(74,78,105,0.5)]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onNavigateToCreator}
          className="w-full md:w-auto bg-[#6BCB77] hover:bg-[#5bba67] text-white font-black text-xs sm:text-sm px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-full shadow-[3px_3px_0px_0px_rgba(74,78,105,1)] sm:shadow-[4px_4px_0px_0px_rgba(74,78,105,1)] cursor-pointer border-4 border-[#4A4E69] flex items-center justify-center gap-2 select-none"
        >
          <Plus className="w-4 h-4 text-white stroke-[3px]" />
          Write a New Book!
        </motion.button>
      </div>

      {/* BOOKSHELF GRID */}
      {filteredStories.length === 0 ? (
        <div className="text-center py-16 bg-white border-4 border-[#4A4E69] rounded-[36px] shadow-[8px_8px_0px_0px_rgba(74,78,105,0.15)]">
          <p className="text-5xl mb-4">🔮</p>
          <h3 className="font-black text-[#4A4E69] text-xl">Your shelf looks empty...</h3>
          <p className="text-[#4A4E69]/75 text-sm mt-1 font-semibold">There are no books matching your magic spell filter!</p>
          <button
            onClick={() => setFilter("all")}
            className="text-[#FF6B6B] hover:text-[#e55a5a] font-black text-xs mt-4 underline inline-block"
          >
            Show all books & try again
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredStories.map((story, i) => {
            const firstPageImage = story.pages[0]?.imageUrl;
            const ageTag = story.config.ageGroup === 'toddler' ? "👶 Toddlers" : story.config.ageGroup === 'preschool' ? "🧸 Kids" : "🎒 Big Kids";
            
            // Choose colors based on genre
            let sideSpineColor = "bg-[#FFD93D]";
            let coverGradient = "from-[#FFD93D] to-[#FFF8E7]";
            const genre = story.config.genre.toLowerCase();
            if (genre.includes("forest") || genre.includes("wood")) {
              sideSpineColor = "bg-[#6BCB77]";
              coverGradient = "from-[#6BCB77] to-[#FFF8E7]";
            } else if (genre.includes("sea") || genre.includes("ocean") || genre.includes("water")) {
              sideSpineColor = "bg-[#4D96FF]";
              coverGradient = "from-[#4D96FF] to-[#FFF8E7]";
            } else if (genre.includes("space") || genre.includes("cosmic") || genre.includes("rocket")) {
              sideSpineColor = "bg-indigo-600";
              coverGradient = "from-indigo-500 to-[#FFF8E7]";
            } else if (genre.includes("rainbow") || genre.includes("valley") || genre.includes("flower")) {
              sideSpineColor = "bg-[#FF6B6B]";
              coverGradient = "from-[#FF6B6B] to-[#FFF8E7]";
            }
 
            // Detect if this is a custom-written story
            const isCustom = story.id !== "luna-jellyfish" && story.id !== "olli-robot";
 
            return (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-[24px] sm:rounded-[32px] border-4 border-[#4A4E69] p-4 transition-all shadow-[4px_4px_0px_0px_rgba(74,78,105,1)] sm:shadow-[8px_8px_0px_0px_rgba(74,78,105,1)] flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Book Cover mock-3D panel */}
                <div 
                  onClick={() => onSelectStory(story)}
                  className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-100 relative border-2 border-[#4A4E69] cursor-pointer mb-4"
                >
                  <div className="absolute inset-0 flex">
                    {/* Spinal Binding Margin */}
                    <div className={`w-5 h-full ${sideSpineColor} border-r-2 border-[#4A4E69] z-10 flex flex-col items-center pt-4 text-[7px] text-[#4A4E69] font-sans tracking-widest leading-none select-none uppercase`} style={{ writingMode: 'vertical-lr' }}>
                      <Bookmark className="w-2.5 h-2.5 text-[#4A4E69] shrink-0" />
                    </div>

                    {/* Cover Art and Backdrop overlay */}
                    <div className="flex-1 h-full bg-slate-100 relative flex items-center justify-center">
                      {firstPageImage ? (
                        <img
                          src={firstPageImage}
                          alt={story.title}
                          className="w-full h-full object-cover select-none filter group-hover:brightness-105 transition-all"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className={`w-full h-full bg-gradient-to-tr ${coverGradient} flex flex-col items-center justify-center p-4 text-center relative`}>
                          <p className="text-4xl">📖</p>
                          <p className="font-serif text-[#4A4E69] text-sm font-extrabold mt-2 line-clamp-2 px-2 leading-tight">{story.title}</p>
                        </div>
                      )}
                      
                      {/* Age group badge floating on cover */}
                      <span className="absolute top-2.5 right-2.5 bg-[#4A4E69] text-white text-[9px] font-black px-2.5 py-1 rounded-full border border-white">
                        {ageTag}
                      </span>

                      {/* Cover Glass Reflection Glare */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/20 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Cover Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2.5">
                      <h3 
                        onClick={() => onSelectStory(story)}
                        className="font-serif text-[#4A4E69] text-base md:text-lg font-black leading-tight cursor-pointer hover:text-[#FF6B6B] transition-colors line-clamp-1 flex-1"
                      >
                        {story.title}
                      </h3>

                      {isCustom && (
                        <button
                          onClick={() => onDeleteStory(story.id)}
                          className="text-[#4A4E69]/60 hover:text-[#FF6B6B] p-1 rounded-lg border-2 border-transparent hover:border-[#4A4E69] hover:bg-[#FFF8E7] cursor-pointer self-start transition-colors"
                          title="Erase from shelf"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    
                    <p className="text-[#4A4E69]/80 text-xs font-bold leading-relaxed line-clamp-2 mt-1.5">
                      {story.summary}
                    </p>
                  </div>

                  {/* Character species tags */}
                  <div className="mt-4 pt-3 border-t-2 border-[#4A4E69]/15 flex items-center justify-between">
                    <span className="bg-[#FFF8E7] text-[#4A4E69] border border-[#4A4E69] text-[10px] font-black px-2.5 py-1 rounded-full capitalize">
                      ✨ {story.config.protagonistType}
                    </span>
                    
                    <button
                      onClick={() => onSelectStory(story)}
                      className="text-[#FF6B6B] group-hover:text-[#4D96FF] text-xs font-extrabold flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      Read Now
                      <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
export type { BookshelfProps };
