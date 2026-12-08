export default function LaptopArt() {
  return (
    <div className="relative aspect-[6/5] w-full overflow-hidden rounded-lg bg-slate-100 shadow-[0_28px_60px_rgba(0,0,0,0.38)]">
      <img
        src="/MacBook.png"
        alt="MacBook laptop"
        fetchPriority="high"
        className="hero-laptop-image absolute inset-0 z-10 h-full w-full object-contain object-center p-1 pb-6"
      />
    </div>
  );
}
