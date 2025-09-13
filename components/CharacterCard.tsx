'use client';

import { Character } from '../app/characters';
import { useState, useRef } from 'react';

interface CharacterCardProps {
  character: Character;
  recentlyPlayed: boolean;
  onPlayed: (characterId: string) => void;
}

export default function CharacterCard({ character, recentlyPlayed, onPlayed }: CharacterCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);

  const playAudio = () => {
    if (!audioRef.current) return;
    
    // Cycle through catchphrases
    const nextPhrase = character.catchphrases[currentPhraseIndex];
    setCurrentPhraseIndex((prev) => (prev + 1) % character.catchphrases.length);
    
    // Set the text as audio source (in real app, you'd use actual audio files)
    const utterance = new SpeechSynthesisUtterance(nextPhrase);
    utterance.rate = 0.9;
    utterance.pitch = isPlaying ? 1.1 : 1.0;
    
    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);
    
    speechSynthesis.speak(utterance);
    onPlayed(character.id);
  };

  return (
    <div
      className={`bg-burned-gray rounded-lg p-6 cursor-pointer transform transition-all duration-200 hover:scale-105 ${
        recentlyPlayed ? 'ring-2 ring-burned-orange' : ''
      }`}
      onClick={playAudio}
      style={{ borderColor: character.color }}
    >
      <div className="flex flex-col items-center space-y-4">
        {/* Avatar placeholder */}
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold"
          style={{ backgroundColor: `${character.color}20` }}
        >
          {character.name.charAt(0)}
        </div>
        
        {/* Character info */}
        <div className="text-center">
          <h3 className="text-xl font-bold">{character.name}</h3>
          <p className="text-gray-400 text-sm">{character.description}</p>
        </div>
        
        {/* Current catchphrase */}
        <div className="text-center mt-4 min-h-[3rem]">
          <p className="text-sm italic text-gray-300">
            {character.catchphrases[currentPhraseIndex]}
          </p>
        </div>
        
        {/* Play button */}
        <button
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
            isPlaying
              ? 'bg-red-500 animate-pulse'
              : 'bg-burned-orange hover:bg-orange-600'
          }`}
          onClick={(e) => {
            e.stopPropagation();
            playAudio();
          }}
        >
          {isPlaying ? (
            <span className="text-white">⏹️</span>
          ) : (
            <span className="text-white">▶️</span>
          )}
        </button>
      </div>
      
      {/* Hidden audio element for fallback */}
      <audio ref={audioRef} preload="auto" />
    </div>
  );
}