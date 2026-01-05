import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { StarField } from '@/components/StarField';
import { CharacterCard } from '@/components/CharacterCard';
import { BattleScreen } from '@/components/BattleScreen';
import { MusicPlayer } from '@/components/MusicPlayer';
import { GuideModal } from '@/components/GuideModal';

type GameState = 'home' | 'character-select' | 'battle';
type CharacterColor = 'purple' | 'cyan' | 'gold' | 'green';

interface Character {
  id: string;
  name: string;
  element: string;
  description: string;
  color: CharacterColor;
  icon: string;
}

const characters: Character[] = [
  {
    id: 'grammar',
    name: 'Maestro Tata',
    element: 'Tata Bahasa',
    description: 'Menguasai struktur kalimat dan aturan penulisan yang benar.',
    color: 'purple',
    icon: '📜',
  },
  {
    id: 'literature',
    name: 'Sastrawan Raja',
    element: 'Sastra',
    description: 'Ahli dalam puisi, prosa, dan karya sastra Indonesia.',
    color: 'cyan',
    icon: '📚',
  },
  {
    id: 'vocabulary',
    name: 'Kosa Bijak',
    element: 'Kosakata',
    description: 'Memiliki perbendaharaan kata yang luas dan beragam.',
    color: 'gold',
    icon: '💎',
  },
  {
    id: 'spelling',
    name: 'Ejaan Sakti',
    element: 'Ejaan',
    description: 'Master dalam penulisan baku dan tanda baca.',
    color: 'green',
    icon: '✨',
  },
];

const Index = () => {
  const [gameState, setGameState] = useState<GameState>('home');
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  const handleStartGame = () => {
    setGameState('character-select');
  };

  const handleSelectCharacter = (character: Character) => {
    setSelectedCharacter(character);
  };

  const handleStartBattle = () => {
    if (selectedCharacter) {
      setGameState('battle');
    }
  };

  const handleBackToHome = () => {
    setGameState('home');
    setSelectedCharacter(null);
  };

  const handleBackToCharacterSelect = () => {
    setGameState('character-select');
  };

  if (gameState === 'battle' && selectedCharacter) {
    return (
      <>
        <MusicPlayer />
        <BattleScreen
          characterName={selectedCharacter.name}
          characterColor={selectedCharacter.color}
          onBack={handleBackToCharacterSelect}
        />
      </>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <MusicPlayer />
      <GuideModal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
      <StarField />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-cosmic-purple/20 via-transparent to-cosmic-blue/20" />
      <div className="absolute left-0 top-0 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cosmic-purple/30 blur-[150px]" />
      <div className="absolute bottom-0 right-0 h-[500px] w-[500px] translate-x-1/2 translate-y-1/2 rounded-full bg-cosmic-cyan/30 blur-[150px]" />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        {gameState === 'home' && (
          <div className="flex flex-1 flex-col items-center justify-center px-4 text-center">
            {/* Logo/Title */}
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-4"
            >
              <span className="text-6xl">🌟</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-2 font-display text-4xl font-bold tracking-wider text-foreground md:text-6xl lg:text-7xl"
            >
              <span className="text-gradient-cosmic">BAHASA</span>
              <br />
              <span className="text-gradient-gold">RAIL</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-2 font-display text-lg tracking-widest text-cosmic-cyan md:text-xl"
            >
              PETUALANGAN EDUKASI
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mb-12 max-w-md text-muted-foreground"
            >
              Jelajahi galaksi pengetahuan Bahasa Indonesia dalam petualangan RPG yang seru!
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="flex flex-col gap-4 sm:flex-row"
            >
              <Button variant="cosmic" size="xl" onClick={handleStartGame}>
                Mulai Petualangan
              </Button>
              <Button variant="cosmic-outline" size="xl" onClick={() => setIsGuideOpen(true)}>
                Panduan
              </Button>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="mt-16 grid gap-6 sm:grid-cols-3"
            >
              {[
                { icon: '⚔️', title: 'Battle Kuis', desc: 'Bertarung dengan menjawab soal' },
                { icon: '🎭', title: '4 Karakter', desc: 'Pilih path pembelajaran' },
                { icon: '🏆', title: 'Skor & Level', desc: 'Tingkatkan kemampuanmu' },
              ].map((feature, index) => (
                <div key={index} className="text-center">
                  <span className="mb-2 block text-3xl">{feature.icon}</span>
                  <h3 className="font-display text-sm font-bold text-foreground">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground">{feature.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        )}

        {gameState === 'character-select' && (
          <div className="flex flex-1 flex-col px-4 py-8">
            {/* Header */}
            <div className="mb-8 text-center">
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={handleBackToHome}
                className="mb-4 text-muted-foreground hover:text-foreground"
              >
                ← Kembali
              </motion.button>
              <motion.h2
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-2 font-display text-3xl font-bold text-foreground md:text-4xl"
              >
                Pilih <span className="text-gradient-cosmic">Karakter</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-muted-foreground"
              >
                Setiap karakter memiliki keahlian bahasa yang berbeda
              </motion.p>
            </div>

            {/* Character Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {characters.map((character, index) => (
                <motion.div
                  key={character.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <CharacterCard
                    {...character}
                    isSelected={selectedCharacter?.id === character.id}
                    onClick={() => handleSelectCharacter(character)}
                  />
                </motion.div>
              ))}
            </motion.div>

            {/* Start Button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-12 text-center"
            >
              <Button
                variant="cosmic-gold"
                size="xl"
                onClick={handleStartBattle}
                disabled={!selectedCharacter}
                className="disabled:opacity-50"
              >
                {selectedCharacter ? `Mulai dengan ${selectedCharacter.name}` : 'Pilih Karakter Dulu'}
              </Button>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
