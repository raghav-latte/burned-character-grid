# Audio Files Directory

This directory contains the audio catchphrases for each character.

## File Naming Convention

- `[character-id].mp3` - Main catchphrase audio file
- `[character-id]-1.mp3`, `[character-id]-2.mp3`, etc. - Additional catchphrase variations

## Example Files

For the Drill Sergeant character:
- `sergeant.mp3` - "GET THOSE PUSH-UPS DOWN, MAGGOT!"
- `sergeant-1.mp3` - "YOU THINK YOUR ARMS ARE MADE OF JELLY?"
- `sergeant-2.mp3` - "MOVE FASTER, YOU SLOTH!"

## Current Implementation

The app currently uses Web Speech API for text-to-speech synthesis. To use actual audio files instead:

1. Add your MP3 files here
2. Update `CharacterCard.tsx` to load and play audio files
3. Update `characters.ts` to reference correct file paths