import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Search,
  Cpu,
  Award,
  ClipboardList,
  Truck,
  ShieldCheck,
} from 'lucide-react';

/* Returns [ref, inView] – flips to true once when the element scrolls into view */
function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, inView];
}

export default function QualityProcess() {
  const steps = [
    { step: '1', icon: Search, title: 'Product Inspection', description: 'Initial assessment of laptop condition and configuration.' },
    { step: '2', icon: Cpu, title: 'Hardware & Functional Testing', description: 'Inspection of key components and essential laptop functions.' },
    { step: '3', icon: Award, title: 'Condition Grading', description: 'Classification based on the applicable grading standards.' },
    { step: '4', icon: ClipboardList, title: 'Inventory Information', description: 'Sharing available product specifications and grading details.' },
    { step: '5', icon: Truck, title: 'Order Coordination', description: 'Dealer assistance with stock confirmation and dispatch.' },
  ];

  const [sectionRef, inView] = useInView(0.15);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  /* Highlight walks through the 5 steps to show the process flow */
  useEffect(() => {
    if (!inView || paused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % steps.length), 2200);
    return () => clearInterval(id);
  }, [inView, paused, steps.length]);

  const reveal = inView ? 'qp-rise' : 'opacity-0';

  return (
    <section
      ref={sectionRef}
      className="qp relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white py-16 sm:py-20 lg:py-24"
    >
      <style>{`
        @keyframes qp-rise   { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
        @keyframes qp-spin   { to { transform: rotate(360deg); } }
        @keyframes qp-wave   { 0% { transform: scale(1); opacity: .45; } 100% { transform: scale(1.7); opacity: 0; } }
        @keyframes qp-drift  { 0%,100% { transform: translate(0,0); } 50% { transform: translate(24px,-18px); } }
        @keyframes qp-shine  { from { transform: translateX(-120%); } to { transform: translateX(220%); } }
        @keyframes qp-grid   { from { background-position: 0 0; } to { background-position: 48px 48px; } }

        .qp .qp-rise  { opacity: 0; animation: qp-rise .8s cubic-bezier(.2,.7,.2,1) forwards; }
        .qp .qp-ring  { animation: qp-spin 14s linear infinite; }
        .qp .qp-wave  { animation: qp-wave 2.2s ease-out infinite; }
        .qp .qp-blob  { animation: qp-drift 16s ease-in-out infinite; }
        .qp .qp-shine { animation: qp-shine 3.6s ease-in-out infinite; }
        .qp .qp-grid  {
          background-image:
            linear-gradient(to right, rgba(15,23,42,.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(15,23,42,.05) 1px, transparent 1px);
          background-size: 48px 48px;
          animation: qp-grid 9s linear infinite;
          -webkit-mask-image: radial-gradient(ellipse at center, #000 30%, transparent 75%);
                  mask-image: radial-gradient(ellipse at center, #000 30%, transparent 75%);
        }

        @media (prefers-reduced-motion: reduce) {
          .qp .qp-rise { opacity: 1; animation: none; }
          .qp .qp-ring, .qp .qp-wave, .qp .qp-blob,
          .qp .qp-shine, .qp .qp-grid { animation: none; }
        }
      `}</style>

      {/* Background: moving grid + soft blobs */}
      <div className="qp-grid absolute inset-0" />
      <div className="qp-blob absolute -top-32 -right-24 h-96 w-96 rounded-full bg-brand-50 opacity-60 blur-3xl" />
      <div className="qp-blob absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-blue-50 opacity-60 blur-3xl" style={{ animationDelay: '-8s' }} />

      <div className="relative mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="mb-14 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div className={reveal}>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-brand">
              <ShieldCheck className="h-3.5 w-3.5" />
              Quality process
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-navy-950 sm:text-4xl lg:text-[2.75rem]">
              Quality-Checked Refurbished Laptops for Confident Reselling
            </h2>
            <div className="mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-brand to-brand-dark" />
          </div>

          <div className={reveal} style={{ animationDelay: '.15s' }}>
            <p className="text-base leading-7 text-slate-700">
              Every refurbished laptop purchase should begin with clarity about product condition and functionality.
            </p>
            <p className="mt-3 text-base leading-7 text-slate-700">
              Our structured inspection process is designed to evaluate important laptop components and functions before wholesale supply.
            </p>
          </div>
        </div>

        {/* Process */}
        <div className="mb-12">
          <h3 className={`mb-8 text-2xl font-bold text-navy-950 ${reveal}`} style={{ animationDelay: '.25s' }}>
            Our Quality-Focused Process:
          </h3>

          <div
            className="relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* Connector line (desktop) – fills up to the active step */}
            <div className="absolute left-[10%] right-[10%] top-[3.5rem] hidden h-0.5 bg-slate-200 lg:block">
              <div
                className="h-full bg-gradient-to-r from-brand to-brand-dark shadow-[0_0_12px] shadow-brand/50 transition-all duration-700 ease-out"
                style={{ width: `${(active / (steps.length - 1)) * 100}%` }}
              />
            </div>

            <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {steps.map((item, index) => {
                const isActive = active === index;
                const isDone = index < active;
                const Icon = item.icon;

                return (
                  <div
                    key={item.step}
                    onMouseEnter={() => setActive(index)}
                    className={`${reveal} group relative z-10 cursor-default overflow-hidden rounded-2xl border bg-white p-6 transition-all duration-500 ${
                      isActive
                        ? '-translate-y-2 border-brand shadow-2xl shadow-brand/20'
                        : 'border-slate-200 shadow-sm hover:border-brand/50 hover:shadow-md'
                    }`}
                    style={{ animationDelay: `${0.35 + index * 0.12}s` }}
                  >
                    {/* Soft tint overlay */}
                    <div
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-50 to-transparent transition-opacity duration-500 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />

                    {/* Shine sweep on the active card */}
                    {isActive && (
                      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3">
                        <div className="qp-shine h-full w-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-brand/10 to-transparent" />
                      </div>
                    )}

                    {/* Big watermark number */}
                    <span className="pointer-events-none absolute -right-1 -top-3 select-none text-7xl font-extrabold text-slate-100">
                      {item.step}
                    </span>

                    {/* Icon badge */}
                    <div className="relative mb-5 h-16 w-16">
                      {isActive && <span className="qp-wave absolute inset-0 rounded-full bg-brand" />}
                      <span
                        className={`qp-ring absolute -inset-1.5 rounded-full border-2 border-dashed transition-colors duration-500 ${
                          isActive ? 'border-brand' : 'border-slate-200'
                        }`}
                      />
                      <div
                        className={`relative flex h-16 w-16 items-center justify-center rounded-full shadow-lg transition-all duration-500 ${
                          isActive || isDone
                            ? 'bg-gradient-to-br from-brand to-brand-dark'
                            : 'bg-brand-50'
                        } ${isActive ? 'scale-110' : 'group-hover:scale-105'}`}
                      >
                        {isDone ? (
                          <Check className="h-7 w-7 text-white" />
                        ) : (
                          <Icon className={`h-7 w-7 transition-colors duration-500 ${isActive ? 'text-white' : 'text-brand'}`} />
                        )}
                      </div>
                    </div>

                    <p className="relative text-xs font-bold uppercase tracking-widest text-brand">
                      Step {item.step}
                    </p>
                    <h4 className="relative mt-1 text-lg font-bold leading-snug text-navy-950">{item.title}</h4>
                    <p className="relative mt-2 text-sm leading-6 text-slate-600">{item.description}</p>

                    {/* Bottom progress accent */}
                    <div
                      className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r from-brand to-brand-dark transition-all duration-700 ${
                        isActive ? 'w-full' : 'w-0'
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Closing objective */}
        <div
          className={`${reveal} relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand to-brand-dark p-px shadow-lg shadow-brand/10`}
          style={{ animationDelay: '1.1s' }}
        >
          <div className="relative flex items-center gap-4 overflow-hidden rounded-2xl bg-gradient-to-r from-white to-brand-50 p-6 sm:p-7">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4">
              <div className="qp-shine h-full w-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-brand/10 to-transparent" />
            </div>
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand-dark shadow-lg">
              <span className="qp-wave absolute inset-0 rounded-full bg-brand" />
              <Check className="relative h-6 w-6 text-white" />
            </div>
            <p className="relative text-base font-medium leading-7 text-navy-950 sm:text-lg">
              Our objective is to help dealers make informed purchasing decisions with greater confidence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}