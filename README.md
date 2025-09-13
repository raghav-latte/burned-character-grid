# Burned Character Grid App

A Next.js + Tailwind CSS starter with a working character grid and clickable audio phrases.

## Features

- **Responsive Character Grid**: Displays 6 fitness motivator characters
- **Interactive Audio**: Click characters to hear motivational catchphrases using text-to-speech
- **Visual Feedback**: Characters show when recently played with orange border
- **Modern Design**: Dark theme with character-specific color accents
- **Mobile Responsive**: Works great on all screen sizes

## Tech Stack

- **Next.js 14** (React framework)
- **Tailwind CSS** (Styling)
- **TypeScript** (Type safety)
- **Web Speech API** (Audio synthesis)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
character-grid-app/
├── app/
│   ├── characters.ts      # Character data and types
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page
├── components/
│   ├── CharacterCard.tsx  # Individual character component
│   └── CharacterGrid.tsx  # Grid layout component
├── styles/
│   └── globals.css       # Global styles
└── ... config files
```

## Customization

### Adding New Characters

Edit `app/characters.ts` to add new characters with:
- `id`: Unique identifier
- `name`: Character name
- `description`: Short description
- `avatar`: Image path (not implemented yet)
- `audioFile`: Audio file path (not implemented yet)
- `catchphrases`: Array of motivational phrases
- `color`: Character-specific accent color

### Styling

Modify `tailwind.config.js` to customize colors and themes.

### Audio Implementation

Currently uses Web Speech API for text-to-speech. To use actual audio files:

1. Add audio files to `public/audio/`
2. Modify `CharacterCard.tsx` to use `<audio>` element instead of speech synthesis

## Deployment

Deploy to Vercel:
```bash
npm run build
vercel --prod
```