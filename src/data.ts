import { Story } from "./types";

export const PRELOADED_STORIES: Story[] = [
  {
    id: "luna-jellyfish",
    title: "Luna's Lost Glow",
    summary: "Luna the tiny jellyfish loses her beautiful magical light, but find it again with the help of a cheerful turtle under the sea.",
    createdAt: "2026-05-31T14:00:00Z",
    config: {
      protagonistName: "Luna",
      protagonistType: "Jellyfish",
      protagonistAttribute: "who lost her glowing bubbles",
      genre: "Underwater Discovery",
      theme: "helping friends in need",
      ageGroup: "preschool",
      tone: "whimsical"
    },
    pages: [
      {
        pageNumber: 1,
        text: "Deep in the Bubble Kingdom, Luna the tiny jellyfish was very sad. Her magical pink glow had vanished, leaving her feeling like a sleepy grey cloud.",
        illustrationPrompt: "A cute pink cartoon jellyfish under the sea looking sleepy and colorless, surrounded by bubbling water, soft coral background, children book style",
        imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80"
      },
      {
        pageNumber: 2,
        text: "Luna floated gracefully to the Golden Reef. High on a sandy hill, she met Barnaby the brave yellow turtle, who was eating tasty green sea-lettuce.",
        illustrationPrompt: "A cute smiling yellow sea turtle with a green shell on a sandy seabed under water, sea plants around him, bubbly background, cartoon children book art",
        imageUrl: "https://images.unsplash.com/photo-1591025207163-942350e47db2?auto=format&fit=crop&w=800&q=80"
      },
      {
        pageNumber: 3,
        text: "'Don't worry, Luna!' cheered Barnaby with a big turtle smile. 'Let's sail through the dancing kelp forest to find the magical Sparkling Sea-Star!'",
        illustrationPrompt: "A friendly jellyfish and a yellow turtle swimming side by side through long green seaweed lines, warm sun rays breaking through sea water, kids cartoon style",
        imageUrl: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=800&q=80"
      },
      {
        pageNumber: 4,
        text: "Together, they found the glowing star tucked safe inside a giant purple shell. When Luna touched it with her soft tickly tentacles, she felt a wonderful warm tingle!",
        illustrationPrompt: "A shining star inside a smiling giant open purple shell at the bottom of the sea, sparkling yellow particles, cute sea wildlife, magical feeling, childrens book illustration",
        imageUrl: "https://images.unsplash.com/photo-1518467166-367ae630dd57?auto=format&fit=crop&w=800&q=80"
      },
      {
        pageNumber: 5,
        text: "POP! SIZZLE! Luna's bright pink glow was back, shinier than ever! She did a joyful loop-de-loop, lighting up the dark water and making all her reef friends cheer.",
        illustrationPrompt: "A bright glowing neon pink jellyfish doing a cartoon flip under the sea, sparkling lights and bubbles around her, friendly reef fish looking happy, happy kids book style",
        imageUrl: "https://images.unsplash.com/photo-1545671913-b89ac1b4ac10?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    id: "olli-robot",
    title: "Barnaby's Golden Nut",
    summary: "Barnaby the brave squirrel loses his prized golden acorn and builds a flying cardboard glider to retrieve it from high branches.",
    createdAt: "2026-05-31T14:10:00Z",
    config: {
      protagonistName: "Barnaby",
      protagonistType: "Squirrel",
      protagonistAttribute: "who loves crafting toy gliders",
      genre: "Magical Quest",
      theme: "never giving up and using imagination",
      ageGroup: "toddler",
      tone: "adventurous"
    },
    pages: [
      {
        pageNumber: 1,
        text: "High up in the Rainbow Oak tree, Barnaby the fluffy red squirrel loved looking for shiny acorns. The forest was warm and filled with bluebird songs.",
        illustrationPrompt: "Cute fluffy red squirrel with big eyes on a tree branch, green leaves, warm sun rays, soft focus cartoon style",
        imageUrl: "https://images.unsplash.com/photo-1507666405495-423f764f1590?auto=format&fit=crop&w=800&q=80"
      },
      {
        pageNumber: 2,
        text: "Oh no! His special golden nut slipped from his paws! It bounced off three branches: Boing, Clack, and SPLASH, landing in the deep flower valley.",
        illustrationPrompt: "A golden acorn falling through tree leaves with motion lines, cute squirrel looking down surprised, vibrant watercolor illustration",
        imageUrl: "https://images.unsplash.com/photo-1504244729573-047b74bd42f3?auto=format&fit=crop&w=800&q=80"
      },
      {
        pageNumber: 3,
        text: "Barnaby gathered cardboard, bright yellow leaves, and sticky sap. He snipped, folded, and taped until he built a tiny flying glider!",
        illustrationPrompt: "Cute squirrel building a mini toy airplane out of brown tree bark and yellow leaves, small tools, craft table, playful kids style",
        imageUrl: "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=800&q=80"
      },
      {
        pageNumber: 4,
        text: "With a running leap, Barnaby soared into the sky. He zipped past curious bees and caught his golden nut mid-air! What a clever little flyer!",
        illustrationPrompt: "Cute red squirrel flying on a toy glider glider in the sky, holding a shiny golden acorn, white fluffy clouds, happy children book art",
        imageUrl: "https://images.unsplash.com/photo-1472289065668-ce650ac443d2?auto=format&fit=crop&w=800&q=80"
      }
    ]
  }
];

export const SUGGESTED_CHARACTER_TYPES = [
  { value: "Squirrel", emoji: "🐿️", label: "Squirrel" },
  { value: "Dragon", emoji: "🐉", label: "Baby Dragon" },
  { value: "Robot", emoji: "🤖", label: "Little Robot" },
  { value: "Bunny", emoji: "🐰", label: "Brave Bunny" },
  { value: "Astronaut Puppy", emoji: "🐶", label: "Space Pup" },
  { value: "Kitten", emoji: "🐱", label: "Whimsical Kitten" },
  { value: "Unicorn", emoji: "🦄", label: "Sparkly Unicorn" },
  { value: "Turtle", emoji: "🐢", label: "Wise Turtle" }
];

export const SUGGESTED_ATTRIBUTES = [
  { value: "who loves to explore dark caves", label: "Enthusiastic Explorer Explorer 🧭" },
  { value: "who is a bit clumsy but very kind", label: "Clumsy & Kind 🧸" },
  { value: "who is shy but loves singing to flowers", label: "Shy Music Lover 🌸" },
  { value: "who loves making shiny inventions", label: "Inventive Tinkerer 🛠️" },
  { value: "who is afraid of the dark but wants to be brave", label: "Seeking Bravery 🕯️" },
  { value: "who lost their favorite red balloon", label: "Lost Favorite Toy 🎈" }
];

export const SUGGESTED_GENRES = [
  { value: "Magical Whispering Forest", emoji: "🌲", label: "Forest of Whispers" },
  { value: "Floating Castle in the Clouds", emoji: "☁️", label: "Cloud Castle" },
  { value: "Sparkling Underwater Reef", emoji: "🐠", label: "Under the Sea" },
  { value: "Cosmic Rocket Ship", emoji: "🚀", label: "Spacetime Universe" },
  { value: "Rainbow Valley of Flowers", emoji: "🌈", label: "Rainbow Valley" },
  { value: "Ancient Puzzle Pyramid", emoji: "🏜️", label: "Sandy Pyramids" }
];

export const SUGGESTED_THEMES = [
  { value: "learning that sharing makes everyone happy", label: "Sharing Joy 🤝" },
  { value: "overcoming a fear of strange noises", label: "Finding Courage 🦁" },
  { value: "building a friendly surprise for a friend", label: "Crafting Kindness 💝" },
  { value: "trying a new colored vegetable at dinner time", label: "Trying New Things 🥦" },
  { value: "realizing they are loved just the way they are", label: "Self-Love & Warmth ✨" },
  { value: "the adventure of saying 'Please' and 'Thank you'", label: "Polite Magic Words 🪄" }
];
