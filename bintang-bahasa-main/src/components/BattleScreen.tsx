import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  topic: string;
}

const questions: Question[] = [
  {
    id: 1,
    question: 'Manakah yang merupakan kata baku?',
    options: ['Aktifitas', 'Aktivitas', 'Aktipitas', 'Aktiivitas'],
    correctIndex: 1,
    topic: 'Ejaan',
  },
  {
    id: 2,
    question: 'Siapakah penulis novel "Laskar Pelangi"?',
    options: ['Pramoedya Ananta Toer', 'Andrea Hirata', 'Tere Liye', 'Dee Lestari'],
    correctIndex: 1,
    topic: 'Sastra',
  },
  {
    id: 3,
    question: 'Apa sinonim dari kata "cantik"?',
    options: ['Buruk', 'Jelek', 'Elok', 'Seram'],
    correctIndex: 2,
    topic: 'Kosakata',
  },
  {
    id: 4,
    question: 'Manakah kalimat yang menggunakan tanda baca dengan benar?',
    options: [
      'Ibu pergi kepasar.',
      'Ibu pergi ke pasar.',
      'ibu pergi ke pasar',
      'Ibu, pergi ke pasar',
    ],
    correctIndex: 1,
    topic: 'Ejaan',
  },
  {
    id: 5,
    question: 'Apa antonim dari kata "pandai"?',
    options: ['Pintar', 'Cerdas', 'Bodoh', 'Genius'],
    correctIndex: 2,
    topic: 'Kosakata',
  },
  {
    id: 6,
    question: 'Manakah yang termasuk majas perbandingan?',
    options: ['Hiperbola', 'Personifikasi', 'Ironi', 'Pleonasme'],
    correctIndex: 1,
    topic: 'Sastra',
  },
  {
    id: 7,
    question: 'Kata "berkobar-kobar" termasuk jenis kata...',
    options: ['Kata dasar', 'Kata ulang', 'Kata majemuk', 'Kata serapan'],
    correctIndex: 1,
    topic: 'Tata Bahasa',
  },
  {
    id: 8,
    question: 'Novel "Tenggelamnya Kapal Van Der Wijck" ditulis oleh...',
    options: ['Chairil Anwar', 'Hamka', 'W.S. Rendra', 'Sapardi Djoko Damono'],
    correctIndex: 1,
    topic: 'Sastra',
  },
];

interface BattleScreenProps {
  characterName: string;
  characterColor: 'purple' | 'cyan' | 'gold' | 'green';
  onBack: () => void;
}

export const BattleScreen = ({ characterName, characterColor, onBack }: BattleScreenProps) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [playerHP, setPlayerHP] = useState(100);
  const [enemyHP, setEnemyHP] = useState(100);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [victory, setVictory] = useState(false);
  const [attackAnimation, setAttackAnimation] = useState(false);
  const [damageAnimation, setDamageAnimation] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];

  const colorClasses = {
    purple: 'from-cosmic-purple to-cosmic-blue',
    cyan: 'from-cosmic-cyan to-cosmic-blue',
    gold: 'from-cosmic-gold to-cosmic-pink',
    green: 'from-cosmic-green to-cosmic-cyan',
  };

  const handleAnswer = (index: number) => {
    if (showResult) return;

    setSelectedAnswer(index);
    const correct = index === currentQuestion.correctIndex;
    setIsCorrect(correct);
    setShowResult(true);

    if (correct) {
      setAttackAnimation(true);
      const damage = 15 + combo * 5;
      setTimeout(() => {
        setEnemyHP((prev) => Math.max(0, prev - damage));
        setScore((prev) => prev + 100 + combo * 50);
        setCombo((prev) => prev + 1);
        setAttackAnimation(false);
      }, 500);
    } else {
      setDamageAnimation(true);
      setTimeout(() => {
        setPlayerHP((prev) => Math.max(0, prev - 20));
        setCombo(0);
        setDamageAnimation(false);
      }, 500);
    }

    setTimeout(() => {
      if (enemyHP - (correct ? 15 + combo * 5 : 0) <= 0) {
        setVictory(true);
        setGameOver(true);
      } else if (playerHP - (!correct ? 20 : 0) <= 0) {
        setGameOver(true);
      } else if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex((prev) => prev + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        setVictory(true);
        setGameOver(true);
      }
    }, 2000);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-background p-4 md:p-8">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-cosmic-purple/10 via-transparent to-cosmic-blue/10" />
      <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-cosmic-purple/20 blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-cosmic-cyan/20 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <Button variant="cosmic-outline" size="sm" onClick={onBack}>
            ← Kembali
          </Button>
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Pertanyaan</p>
            <p className="font-display text-2xl font-bold text-foreground">
              {currentQuestionIndex + 1}/{questions.length}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Skor</p>
            <p className="font-display text-2xl font-bold text-cosmic-gold">{score}</p>
          </div>
        </div>

        {/* Battle Arena */}
        <div className="mb-8 grid gap-8 md:grid-cols-2">
          {/* Player */}
          <motion.div
            animate={damageAnimation ? { x: [-10, 10, -10, 10, 0] } : {}}
            className="card-cosmic p-6"
          >
            <div className="mb-4 flex items-center gap-4">
              <div
                className={cn(
                  'flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br text-2xl',
                  colorClasses[characterColor]
                )}
              >
                🧙
              </div>
              <div className="flex-1">
                <h3 className="font-display text-lg font-bold text-foreground">{characterName}</h3>
                <p className="text-sm text-muted-foreground">Level 1 • Pelajar</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">HP</span>
                <span className="font-display text-cosmic-green">{playerHP}/100</span>
              </div>
              <Progress value={playerHP} className="h-3 bg-muted" />
            </div>
            {combo > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="mt-4 rounded-lg bg-cosmic-gold/20 p-2 text-center"
              >
                <span className="font-display text-cosmic-gold">🔥 Combo x{combo}</span>
              </motion.div>
            )}
          </motion.div>

          {/* Enemy */}
          <motion.div
            animate={attackAnimation ? { x: [-10, 10, -10, 10, 0] } : {}}
            className="card-cosmic p-6"
          >
            <div className="mb-4 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-destructive to-cosmic-pink text-2xl">
                👾
              </div>
              <div className="flex-1">
                <h3 className="font-display text-lg font-bold text-foreground">Monster Bahasa</h3>
                <p className="text-sm text-muted-foreground">Boss • Pengganggu</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">HP</span>
                <span className="font-display text-destructive">{enemyHP}/100</span>
              </div>
              <Progress value={enemyHP} className="h-3 bg-muted [&>div]:bg-destructive" />
            </div>
          </motion.div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          {!gameOver && (
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="card-cosmic p-8"
            >
              <div className="mb-6">
                <span className="mb-4 inline-block rounded-full bg-cosmic-purple/20 px-4 py-1 font-display text-sm text-cosmic-purple">
                  {currentQuestion.topic}
                </span>
                <h2 className="font-display text-xl font-bold text-foreground md:text-2xl">
                  {currentQuestion.question}
                </h2>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {currentQuestion.options.map((option, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: showResult ? 1 : 1.02 }}
                    whileTap={{ scale: showResult ? 1 : 0.98 }}
                    onClick={() => handleAnswer(index)}
                    disabled={showResult}
                    className={cn(
                      'relative overflow-hidden rounded-xl border-2 p-4 text-left transition-all',
                      'bg-muted/50 backdrop-blur-sm',
                      !showResult && 'hover:border-cosmic-purple hover:bg-muted cursor-pointer',
                      showResult && index === currentQuestion.correctIndex && 'border-cosmic-green bg-cosmic-green/20',
                      showResult && selectedAnswer === index && index !== currentQuestion.correctIndex && 'border-destructive bg-destructive/20',
                      !showResult && 'border-border'
                    )}
                  >
                    <span className="font-body text-lg text-foreground">{option}</span>
                    {showResult && index === currentQuestion.correctIndex && (
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl">✓</span>
                    )}
                    {showResult && selectedAnswer === index && index !== currentQuestion.correctIndex && (
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl">✗</span>
                    )}
                  </motion.button>
                ))}
              </div>

              {showResult && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    'mt-6 rounded-xl p-4 text-center',
                    isCorrect ? 'bg-cosmic-green/20' : 'bg-destructive/20'
                  )}
                >
                  <p className={cn('font-display text-xl', isCorrect ? 'text-cosmic-green' : 'text-destructive')}>
                    {isCorrect ? '🎉 Benar! Serangan berhasil!' : '💔 Salah! Kamu terkena serangan!'}
                  </p>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Game Over Screen */}
        <AnimatePresence>
          {gameOver && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="card-cosmic p-12 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="mb-6 text-8xl"
              >
                {victory ? '🏆' : '💀'}
              </motion.div>
              <h2 className={cn('mb-4 font-display text-4xl font-bold', victory ? 'text-cosmic-gold' : 'text-destructive')}>
                {victory ? 'KEMENANGAN!' : 'KALAH!'}
              </h2>
              <p className="mb-8 text-xl text-muted-foreground">
                Skor Akhir: <span className="font-display text-cosmic-gold">{score}</span>
              </p>
              <div className="flex justify-center gap-4">
                <Button variant="cosmic" size="lg" onClick={() => window.location.reload()}>
                  Main Lagi
                </Button>
                <Button variant="cosmic-outline" size="lg" onClick={onBack}>
                  Menu Utama
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
