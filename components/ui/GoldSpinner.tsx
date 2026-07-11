export function GoldSpinner({ size = 96 }: { size?: number }) {
  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
      role="status"
      aria-hidden="true"
    >
      <span className="absolute inset-0 rounded-full border-2 border-gold/60 animate-pulseRing" />
      <span
        className="absolute inset-0 rounded-full border-2 border-gold/60 animate-pulseRing"
        style={{ animationDelay: "0.6s" }}
      />
      <span className="absolute inset-3 rounded-full bg-gradient-to-br from-gold-light to-gold-dim shadow-goldGlowStrong" />
    </div>
  );
}
