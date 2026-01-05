import { motion, AnimatePresence } from 'framer-motion';
import { X, Gamepad2, Target, Heart, Star, Trophy, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const guideSteps = [
  {
    icon: Gamepad2,
    title: 'Memulai Permainan',
    description: 'Klik "Mulai Petualangan" di halaman utama untuk memulai game. Kamu akan dibawa ke halaman pemilihan karakter.',
    color: 'text-cosmic-purple',
  },
  {
    icon: Target,
    title: 'Pilih Karakter',
    description: 'Pilih salah satu dari 4 karakter yang tersedia. Setiap karakter memiliki keahlian bahasa yang berbeda: Tata Bahasa, Sastra, Kosakata, atau Ejaan.',
    color: 'text-cosmic-cyan',
  },
  {
    icon: HelpCircle,
    title: 'Sistem Battle Kuis',
    description: 'Jawab soal Bahasa Indonesia yang muncul. Kamu memiliki 4 pilihan jawaban. Pilih jawaban yang benar untuk menyerang musuh!',
    color: 'text-cosmic-gold',
  },
  {
    icon: Heart,
    title: 'HP (Health Points)',
    description: 'Kamu dan musuh memiliki HP. Jawaban benar akan mengurangi HP musuh. Jawaban salah akan mengurangi HP-mu. Jaga HP-mu agar tidak habis!',
    color: 'text-red-400',
  },
  {
    icon: Star,
    title: 'Sistem Combo',
    description: 'Jawaban benar berturut-turut akan meningkatkan combo multiplier. Semakin tinggi combo, semakin besar damage yang kamu berikan!',
    color: 'text-cosmic-cyan',
  },
  {
    icon: Trophy,
    title: 'Menang atau Kalah',
    description: 'Kalahkan musuh dengan menghabiskan HP-nya untuk menang. Jika HP-mu habis duluan, kamu kalah. Terus berlatih untuk meningkatkan skor!',
    color: 'text-cosmic-gold',
  },
];

export const GuideModal = ({ isOpen, onClose }: GuideModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative z-10 max-h-[85vh] w-full max-w-2xl overflow-hidden rounded-2xl border border-cosmic-purple/30 bg-gradient-to-br from-background via-background to-cosmic-purple/10"
          >
            {/* Header */}
            <div className="relative border-b border-cosmic-purple/20 bg-cosmic-purple/10 px-6 py-4">
              <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-cosmic-cyan to-cosmic-purple" />
              <h2 className="font-display text-2xl font-bold text-foreground">
                📖 Panduan <span className="text-gradient-cosmic">Penggunaan</span>
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Pelajari cara bermain Bahasa Rail
              </p>
              <button
                onClick={onClose}
                className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground transition-colors hover:bg-cosmic-purple/20 hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content */}
            <div className="max-h-[60vh] overflow-y-auto p-6">
              <div className="space-y-4">
                {guideSteps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4 rounded-xl border border-cosmic-purple/20 bg-cosmic-purple/5 p-4 transition-colors hover:bg-cosmic-purple/10"
                  >
                    <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-cosmic-purple/20 ${step.color}`}>
                      <step.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-display font-bold text-foreground">
                        <span className="mr-2 text-cosmic-cyan">{index + 1}.</span>
                        {step.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Tips Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-6 rounded-xl border border-cosmic-gold/30 bg-cosmic-gold/10 p-4"
              >
                <h3 className="mb-2 flex items-center gap-2 font-display font-bold text-cosmic-gold">
                  💡 Tips & Trik
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-cosmic-cyan">•</span>
                    Baca soal dengan teliti sebelum menjawab
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cosmic-cyan">•</span>
                    Jaga combo untuk damage maksimal
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cosmic-cyan">•</span>
                    Pelajari dari kesalahan untuk meningkatkan pengetahuan
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cosmic-cyan">•</span>
                    Aktifkan musik untuk pengalaman bermain yang lebih seru!
                  </li>
                </ul>
              </motion.div>
            </div>

            {/* Footer */}
            <div className="border-t border-cosmic-purple/20 bg-cosmic-purple/5 px-6 py-4">
              <Button variant="cosmic" className="w-full" onClick={onClose}>
                Mengerti, Mulai Bermain!
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
