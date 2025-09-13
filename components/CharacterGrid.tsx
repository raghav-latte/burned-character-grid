'use client';

import { characters, Character } from '../app/characters';
import { useState } from 'react';
import CharacterCard from './CharacterCard';

export default function CharacterGrid() {
  const [recentlyPlayed, setRecentlyPlayed] = useState<string[]>([]);

  const handleCharacterPlayed = (characterId: string) => {
    setRecentlyPlayed(prev => {
      const updated = [characterId, ...prev.filter(id => id !== characterId)];
      return updated.slice(0, 3); // Keep only last 3 played
    });
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Choose Your Motivation</h2>
        <p className="text-gray-400">Click on any character to hear their unique encouragement</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {characters.map((character) => (
          <CharacterCard
            key={character.id}
            character={character}
            recentlyPlayed={recentlyPlayed.includes(character.id)}
            onPlayed={handleCharacterPlayed}
          />
        ))}
      </div>
      
      {recentlyPlayed.length > 0 && (
        <div className="text-center text-sm text-gray-400">
          Recently played: {characters.find(c => c.id === recentlyPlayed[0])?.name}
          {recentlyPlayed[1] && `, ${characters.find(c => c.id === recentlyPlayed[1])?.name}`}
          {recentlyPlayed[2] && `, ${characters.find(c => c.id === recentlyPlayed[2])?.name}`}
        </div>
      )}
    </div>
  );
}