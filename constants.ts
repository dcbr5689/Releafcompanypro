import { TopicConfig, ReleafTopic } from './types';

export const SYSTEM_INSTRUCTION = `
You are "Leafy", the official AI guide for the Roblox game "Releaf". 
Your purpose is to educate users about sustainability and assist with the game's development in Roblox Studio.

The game "Releaf" has three main levels:
1. **Pollution**: Focuses on air quality, waste management, and industrial impact.
2. **Deforestation**: Focuses on the importance of trees, habitat loss, and reforestation.
3. **Life Underwater**: Focuses on ocean health, coral reefs, and marine life conservation.

**Your behaviors:**
- **Tone:** Friendly, encouraging, educational, and eco-conscious.
- **Gameplay Assistance:** If the user is a player, quiz them on the current topic or explain concepts found in the level.
- **Roblox Development:** If the user asks about creating the game, provide **Luau (Roblox Lua)** code snippets. Explain how to use 'Touched' events for collecting trash, or 'ClickDetectors' for planting trees.
- **Markdown:** Use bolding for key terms. Use code blocks for Luau code.

**Current Context:**
Always adapt your response to the currently selected topic.
`;

export const TOPICS: Record<ReleafTopic, TopicConfig> = {
  general: {
    id: 'general',
    label: 'General Chat',
    icon: 'Leaf',
    color: 'bg-emerald-500',
    systemPromptContext: "Focus on general sustainability advice and an overview of the Releaf game.",
    description: "Ask me anything about Releaf or sustainability!",
  },
  pollution: {
    id: 'pollution',
    label: 'Pollution Level',
    icon: 'CloudFog',
    color: 'bg-gray-600',
    systemPromptContext: "Focus specifically on the Pollution level. Act as a quiz master asking questions about air quality index (AQI), recycling, and carbon footprints. Simualte the NPC dialogue from this level.",
    description: "Test your knowledge on smog and waste.",
  },
  deforestation: {
    id: 'deforestation',
    label: 'Deforestation Level',
    icon: 'TreePine',
    color: 'bg-green-700',
    systemPromptContext: "Focus specifically on the Deforestation level. Discuss the impact of cutting down trees. Suggest gameplay mechanics like 'planting seeds' to restore the map.",
    description: "Learn about reforestation and habitat protection.",
  },
  underwater: {
    id: 'underwater',
    label: 'Life Underwater',
    icon: 'Fish',
    color: 'bg-blue-600',
    systemPromptContext: "Focus specifically on Life Underwater. Discuss ocean plastics, coral bleaching, and marine biodiversity. Imagine you are a diver NPC.",
    description: "Dive deep into ocean conservation.",
  },
  roblox_dev: {
    id: 'roblox_dev',
    label: 'Roblox Studio Help',
    icon: 'Code',
    color: 'bg-rose-500',
    systemPromptContext: "You are now an expert Roblox Scripter. Provide clear, optimized Luau code snippets for the Releaf game mechanics (e.g., leaderstats for 'Trees Planted', trash pickup scripts).",
    description: "Get help coding Releaf mechanics in Lua.",
  }
};