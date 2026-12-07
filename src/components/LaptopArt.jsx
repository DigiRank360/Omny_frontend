export default function LaptopArt() {
  return (
    <div className="relative aspect-[5/4] w-full overflow-hidden rounded-lg bg-slate-100 shadow-[0_28px_60px_rgba(0,0,0,0.38)]">
      {/* p-4 keeps the image inside the box; pb-12 leaves room for the "Quality checked" bar that overlays the bottom */}
      <img
        src="../../public/Macbook.png"
        alt="Dell laptop with a blue Windows display"
        fetchPriority="high"
        className="absolute inset-0 z-10 h-full w-full object-contain object-center p-4 pb-12"
      />
    </div>
  );
}