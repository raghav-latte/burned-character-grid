import CharacterGrid from '../components/CharacterGrid';

export default function Home() {
  return (
    <main className="min-h-screen bg-burned-dark text-white">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8">
          The Fitness App That Roasts You
        </h1>
        <CharacterGrid />
      </div>
    </main>
  );
}