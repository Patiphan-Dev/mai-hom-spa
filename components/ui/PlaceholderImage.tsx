const GRADIENTS = [
  "from-terracotta/70 via-cream-deep to-moss/40",
  "from-moss/60 via-cream-deep to-terracotta/40",
  "from-gold/60 via-cream-deep to-terracotta/50",
  "from-terracotta/60 via-cream-deep to-gold/40",
  "from-moss/70 via-cream-deep to-gold/30",
  "from-gold/50 via-cream-deep to-moss/50",
  "from-terracotta/50 via-cream-deep to-moss/60",
  "from-moss/50 via-cream-deep to-terracotta/60",
] as const;

function pickGradient(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % GRADIENTS.length;
  }
  return GRADIENTS[hash];
}

interface PlaceholderImageProps {
  seed: string;
}

/** Decorative gradient fill used when a media file is not available yet. */
export function PlaceholderImage({ seed }: PlaceholderImageProps) {
  return (
    <div aria-hidden="true" className={`absolute inset-0 bg-gradient-to-br ${pickGradient(seed)}`}>
      <div className="absolute inset-0 bg-organic-texture opacity-60" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(58,50,44,0.06) 0px, rgba(58,50,44,0.06) 2px, transparent 2px, transparent 12px)",
        }}
      />
    </div>
  );
}
