# What Did I Pack?

A beautiful, minimalist mobile-first packing list app with Apple-inspired design.

## Features

- Ultra-minimalist black & white UI
- Mobile-first responsive design
- AI-generated packing lists based on destination
- Large tappable buttons with smooth animations
- Sticky passport location tracker
- Local storage persistence
- PWA support (installable on mobile devices)
- Offline capable

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Lucide React (icons)
- localStorage for data persistence

## Getting Started

```bash
npm install
npm run dev
```

## Integrating OpenAI

The app currently uses a placeholder AI function in `src/services/ai.ts`. To integrate with OpenAI:

1. Install the OpenAI SDK:
```bash
npm install openai
```

2. Replace the `generatePackingList` function in `src/services/ai.ts`:

```typescript
import OpenAI from 'openai';
import { PackingItem } from '../types';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
});

export const generatePackingList = async (destination: string): Promise<PackingItem[]> => {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful travel packing assistant. Generate a comprehensive packing list based on the destination. Return ONLY a JSON array of item names as strings, no additional text.',
        },
        {
          role: 'user',
          content: `Generate a packing list for: ${destination}`,
        },
      ],
      temperature: 0.7,
    });

    const content = response.choices[0].message.content;
    const itemNames: string[] = JSON.parse(content || '[]');

    return itemNames.map((name, index) => ({
      id: `item-${index}-${Date.now()}`,
      name,
      checked: false,
    }));
  } catch (error) {
    console.error('Error generating packing list:', error);
    throw error;
  }
};
```

3. Add your OpenAI API key to `.env`:
```
VITE_OPENAI_API_KEY=your_api_key_here
```

## PWA Installation

The app is installable as a PWA:

1. Visit the app on your mobile device
2. Tap "Add to Home Screen" (iOS) or "Install" (Android)
3. Use it like a native app

## Project Structure

```
src/
├── components/
│   ├── ItemButton.tsx
│   ├── PrimaryButton.tsx
│   ├── PassportBanner.tsx
│   ├── PackingList.tsx
│   └── SuggestionsSection.tsx
├── pages/
│   ├── LandingPage.tsx
│   ├── PackingListPage.tsx
│   └── SuggestionsPage.tsx
├── services/
│   ├── ai.ts
│   └── storage.ts
├── types/
│   └── index.ts
└── App.tsx
```

## Design Philosophy

- No shadows or gradients
- Black & white only
- Inter font family
- 8-12px border radius
- Generous whitespace
- Mobile-first approach
- Smooth, purposeful animations
