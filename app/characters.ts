export interface Character {
  id: string;
  name: string;
  description: string;
  avatar: string;
  audioFile: string;
  catchphrases: string[];
  color: string;
}

export const characters: Character[] = [
  {
    id: 'sergeant',
    name: 'Drill Sergeant',
    description: 'Tough love motivation',
    avatar: '/avatars/sergeant.png',
    audioFile: '/audio/sergeant.mp3',
    catchphrases: [
      "GET THOSE PUSH-UPS DOWN, MAGGOT!",
      "YOU THINK YOUR ARMS ARE MADE OF JELLY?",
      "MOVE FASTER, YOU SLOTH!"
    ],
    color: '#FF6B35'
  },
  {
    id: 'auntie',
    name: 'Auntie',
    description: 'Family-style encouragement',
    avatar: '/avatars/auntie.png',
    audioFile: '/audio/auntie.mp3',
    catchphrases: [
      "Sweetie, you can do it! I believe in you!",
      "Don't forget to stretch now, you hear?",
      "That's my strong boy/girl!"
    ],
    color: '#FFB6C1'
  },
  {
    id: 'ex',
    name: 'Your Ex',
    description: 'Motivation through revenge',
    avatar: '/avatars/ex.png',
    audioFile: '/audio/ex.mp3',
    catchphrases: [
      "I bet I look better than you right now...",
      "Hope you're not crying into your ice cream again!",
      "You think I miss looking at this?"
    ],
    color: '#FF1744'
  },
  {
    id: 'coach',
    name: 'Personal Coach',
    description: 'Professional training vibes',
    avatar: '/avatars/coach.png',
    audioFile: '/audio/coach.mp3',
    catchphrases: [
      "Remember your form, athlete!",
      "Breathe, hydrate, repeat.",
      "We're building greatness here!"
    ],
    color: '#4CAF50'
  },
  {
    id: 'ninja',
    name: 'Ninja Master',
    description: 'Silent deadly intensity',
    avatar: '/avatars/ninja.png',
    audioFile: '/audio/ninja.mp3',
    catchphrases: [
      "Focus... like the wind...",
      "Your body is your weapon.",
      "Weakness has no place here."
    ],
    color: '#673AB7'
  },
  {
    id: 'cheerleader',
    name: 'Cheerleader',
    description: 'Energized positivity',
    avatar: '/avatars/cheerleader.png',
    audioFile: '/audio/cheerleader.mp3',
    catchphrases: [
      "YOU GOT THIS, CHAMPION!",
      "Gimme a B! Gimme U! Gimme R-N-D!",
      "You're amazing, keep going!"
    ],
    color: '#FFEB3B'
  }
];