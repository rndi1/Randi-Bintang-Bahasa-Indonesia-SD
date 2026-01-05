import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface CharacterCardProps {
  name: string;
  element: string;
  description: string;
  color: 'purple' | 'cyan' | 'gold' | 'green';
  icon: string;
  isSelected?: boolean;
  onClick?: () => void;
}

const colorClasses = {
  purple: {
    border: 'border-cosmic-purple',
    glow: 'shadow-[0_0_30px_hsl(280_100%_70%_/_0.5)]',
    bg: 'from-cosmic-purple/20 to-transparent',
    text: 'text-cosmic-purple',
  },
  cyan: {
    border: 'border-cosmic-cyan',
    glow: 'shadow-[0_0_30px_hsl(190_100%_60%_/_0.5)]',
    bg: 'from-cosmic-cyan/20 to-transparent',
    text: 'text-cosmic-cyan',
  },
  gold: {
    border: 'border-cosmic-gold',
    glow: 'shadow-[0_0_30px_hsl(45_100%_60%_/_0.5)]',
    bg: 'from-cosmic-gold/20 to-transparent',
    text: 'text-cosmic-gold',
  },
  green: {
    border: 'border-cosmic-green',
    glow: 'shadow-[0_0_30px_hsl(160_100%_50%_/_0.5)]',
    bg: 'from-cosmic-green/20 to-transparent',
    text: 'text-cosmic-green',
  },
};

export const CharacterCard = ({
  name,
  element,
  description,
  color,
  icon,
  isSelected,
  onClick,
}: CharacterCardProps) => {
  const colors = colorClasses[color];

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        'relative cursor-pointer overflow-hidden rounded-2xl border-2 p-6 transition-all duration-300',
        'bg-gradient-to-b from-card to-background',
        colors.border,
        isSelected && colors.glow,
        isSelected && 'ring-2 ring-offset-2 ring-offset-background',
        isSelected && `ring-${color === 'purple' ? 'cosmic-purple' : color === 'cyan' ? 'cosmic-cyan' : color === 'gold' ? 'cosmic-gold' : 'cosmic-green'}`
      )}
    >
      {/* Glow effect */}
      <div
        className={cn(
          'absolute inset-0 bg-gradient-to-b opacity-50',
          colors.bg
        )}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Icon */}
        <div className="mb-4 text-5xl">{icon}</div>

        {/* Element badge */}
        <span
          className={cn(
            'mb-2 inline-block rounded-full px-3 py-1 text-xs font-display uppercase tracking-wider',
            'bg-muted/50 backdrop-blur-sm',
            colors.text
          )}
        >
          {element}
        </span>

        {/* Name */}
        <h3 className="mb-2 font-display text-xl font-bold text-foreground">
          {name}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground">{description}</p>

        {/* Selection indicator */}
        {isSelected && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className={cn(
              'absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full',
              'bg-gradient-to-br',
              color === 'purple' && 'from-cosmic-purple to-cosmic-blue',
              color === 'cyan' && 'from-cosmic-cyan to-cosmic-blue',
              color === 'gold' && 'from-cosmic-gold to-cosmic-pink',
              color === 'green' && 'from-cosmic-green to-cosmic-cyan'
            )}
          >
            <span className="text-background">✓</span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};
