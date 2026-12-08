import { ArrowRight, BadgeCheck, Headset, IndianRupee, ScanLine } from 'lucide-react';
import { Link } from 'react-router-dom';
import LaptopArt from './LaptopArt';

const trustHighlights = [
  { icon: ScanLine, label: '32-Point', detail: 'Quality check' },
  { icon: BadgeCheck, label: 'Transparent', detail: 'Laptop grading' },
  { icon: IndianRupee, label: 'Competitive', detail: 'Wholesale pricing' },
  { icon: Headset, label: 'Dedicated', detail: 'Dealer support' },
];

export default function Hero() {
  return (
    <section id="home" className="hero-shell relative isolate flex min-h-[calc(100vh-4rem)] flex-col overflow-hidden bg-navy-950 text-white">
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div className="hero-glow hero-glow-left absolute" aria-hidden="true" />
      <div className="hero-glow hero-glow-right absolute" aria-hidden="true" />

      {/* max-w-7xl added so content no longer stretches edge to edge; padding and gaps tightened to fit one screen */}
      <div className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-8 px-4 pb-8 pt-8 sm:px-6 sm:pb-10 sm:pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:px-8 lg:pb-10 lg:pt-10">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-light/30 bg-brand-light/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-sky-200">
            <span className="hero-status-dot h-1.5 w-1.5 rounded-full bg-sky-300" />
            OMNYX Global · B2B sourcing partner
          </div>

          <h1 className="text-[2.25rem] font-extrabold leading-[1.1] tracking-[-0.04em] sm:text-[2.75rem] lg:text-5xl xl:text-[3.4rem]">
            Trusted refurbished laptop wholesaler <span className="hero-heading-accent">in India.</span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-7 text-slate-300 sm:text-[1.0625rem]">
            Quality-checked laptops. Competitive dealer pricing. Reliable B2B supply.
          </p>
          <p className="mt-2.5 max-w-xl text-sm leading-6 text-slate-400 sm:text-[0.9375rem]">
            Grow your laptop business with OMNYX Global. We help dealers, resellers, retailers and IT businesses source refurbished laptops from leading brands, with transparent grading and dedicated dealer support.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link to="/become-a-dealer" className="btn-primary min-h-11 px-5">
              Register as a Dealer <ArrowRight size={17} />
            </Link>
            <Link to="/products" className="btn min-h-11 border border-white/25 bg-white/[0.04] px-5 text-white hover:border-white/50 hover:bg-white/10">
              Explore Wholesale Stock <ArrowRight size={16} />
            </Link>
          </div>

          <p className="mt-4 flex items-center gap-2 text-xs font-medium text-slate-400">
            <BadgeCheck size={15} className="text-emerald-300" />
            Built for laptop dealers, resellers and IT businesses
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[28rem] lg:ml-auto lg:mr-0 lg:max-w-[30rem]">
          <div className="hero-visual-halo absolute inset-[8%] rounded-full" aria-hidden="true" />
          <div className="hero-laptop-float relative z-10 rounded-[1.35rem] border border-white/15 bg-white/[0.07] p-2.5 shadow-[0_35px_100px_rgba(0,0,0,0.42)] backdrop-blur-sm sm:p-3">
            <LaptopArt />
            <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-2 rounded-b-[0.65rem] bg-navy-950/90 px-3.5 py-2.5 backdrop-blur-md sm:inset-x-3 sm:bottom-3">
              <span className="text-[11px] font-semibold tracking-wide text-white sm:text-xs">Ready for your next business order</span>
              <span className="flex shrink-0 items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                <BadgeCheck size={14} /> Quality checked
              </span>
            </div>
          </div>

          <div className="hero-float-card absolute -left-2 top-[10%] z-20 flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#101c37]/90 p-2.5 shadow-xl backdrop-blur-md sm:-left-6 sm:p-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-light/15 text-sky-200"><ScanLine size={18} /></span>
            <span><span className="block text-xs font-bold text-white">32-point check</span><span className="mt-0.5 block text-[10px] text-slate-400 sm:text-[11px]">Every device, inspected</span></span>
          </div>

          <div className="hero-float-card hero-float-card-delayed absolute -right-1 bottom-[15%] z-20 flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#101c37]/90 p-2.5 shadow-xl backdrop-blur-md sm:-right-4 sm:p-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300"><IndianRupee size={17} /></span>
            <span><span className="block text-xs font-bold text-white">Dealer-first pricing</span><span className="mt-0.5 block text-[10px] text-slate-400 sm:text-[11px]">Competitive wholesale rates</span></span>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-white/[0.025]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 px-4 py-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {trustHighlights.map(({ icon: Icon, label, detail }) => (
            <div key={label} className="flex items-center gap-3 px-1 py-1 sm:justify-center sm:px-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand-light/20 bg-brand-light/10 text-sky-200">
                <Icon size={17} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs font-bold text-white sm:text-sm">{label}</span>
                <span className="mt-0.5 block text-[10px] text-slate-400 sm:text-xs">{detail}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}