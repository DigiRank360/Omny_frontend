import { useEffect, useState } from "react";
import {
  ArrowRight,
  Zap,
  Target,
  Handshake,
  Cpu,
  Battery,
  HardDrive,
  Monitor,
  Keyboard,
  Wifi,
  Check,
  BadgeCheck,
  ScanLine,
  CalendarCheck,
  Building2,
  Laptop,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const reduceMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/* Counts up from 0 to `to` once on mount */
function useCountUp(to, duration = 1400, delay = 600) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (reduceMotion()) {
      setValue(to);
      return;
    }
    let raf;
    const timer = setTimeout(() => {
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [to, duration, delay]);

  return value;
}

/* Icons that orbit the laptop (each one is a part we inspect) */
const ORBIT_R = 164; // px
const orbitIcons = [
  { icon: Cpu, label: "Processor" },
  { icon: Battery, label: "Battery" },
  { icon: HardDrive, label: "Storage" },
  { icon: Monitor, label: "Display" },
  { icon: Keyboard, label: "Keyboard" },
  { icon: Wifi, label: "Connectivity" },
];

/* Rows shown on the laptop screen while it "inspects" */
const checks = [
  "Battery health",
  "Display",
  "Keyboard",
  "Storage",
  "Ports",
  "Wi-Fi",
];
const grades = ["A+", "A", "B", "C"];

export default function AboutOmnyx() {
  const highlights = [
    { icon: Zap, label: "Quality Inspection" },
    { icon: Target, label: "Transparent Grading" },
    { icon: Handshake, label: "Dealer Support" },
  ];

  const points = useCountUp(32);
  const days = useCountUp(30, 1400, 900);

  /* step drives the inspection checklist on the laptop screen; gradeIdx cycles the grade chips */
  const [step, setStep] = useState(reduceMotion() ? checks.length + 2 : 0);
  const [gradeIdx, setGradeIdx] = useState(0);

  useEffect(() => {
    if (reduceMotion()) return;
    const a = setInterval(
      () => setStep((s) => (s >= checks.length + 3 ? 0 : s + 1)),
      650,
    );
    const b = setInterval(
      () => setGradeIdx((g) => (g + 1) % grades.length),
      1800,
    );
    return () => {
      clearInterval(a);
      clearInterval(b);
    };
  }, []);

  const passed = step >= checks.length;

  return (
    <section className="ox-about relative flex min-h-screen items-center overflow-hidden bg-gradient-to-b from-slate-50 to-white py-10">
      <style>{`
        @keyframes ox-rise   { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
        @keyframes ox-grow   { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes ox-pop    { from { opacity: 0; transform: scale(.85) translateY(12px); } to { opacity: 1; transform: none; } }
        @keyframes ox-float  { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-9px); } }
        @keyframes ox-spin   { to { transform: rotate(360deg); } }
        @keyframes ox-wave   { 0% { transform: scale(.55); opacity: .5; } 100% { transform: scale(1.5); opacity: 0; } }
        @keyframes ox-drift  { 0%,100% { transform: translate(0,0); } 50% { transform: translate(-18px, 14px); } }
        @keyframes ox-scan   { 0% { top: -2rem; } 100% { top: 100%; } }
        @keyframes ox-shine  { from { transform: translateX(-150%) skewX(-20deg); } to { transform: translateX(450%) skewX(-20deg); } }
        @keyframes ox-dots   { from { background-position: 0 0; } to { background-position: 22px 22px; } }
        @keyframes ox-arrive {
          0%   { opacity: 0; transform: translateX(-44px) scale(.94); filter: blur(10px); clip-path: inset(0 100% 0 0); }
          55%  { filter: blur(0); }
          100% { opacity: 1; transform: none; filter: blur(0); clip-path: inset(0 0 0 0); }
        }
        @keyframes ox-icon-in {
          0%   { opacity: 0; transform: scale(0) rotate(-180deg); }
          70%  { opacity: 1; transform: scale(1.15) rotate(8deg); }
          100% { opacity: 1; transform: none; }
        }

        .ox-about .ox-rise   { opacity: 0; animation: ox-rise .7s cubic-bezier(.2,.7,.2,1) forwards; }
        .ox-about .ox-shine  { animation: ox-shine 3.8s ease-in-out infinite; }
        .ox-about .ox-arrive { opacity: 0; animation: ox-arrive 1s .25s cubic-bezier(.2,.8,.2,1) forwards; }
        .ox-about .ox-icon-in { opacity: 0; animation: ox-icon-in .8s cubic-bezier(.3,1.4,.5,1) forwards; }
        .ox-about .ox-bar    { transform-origin: left; animation: ox-grow .8s .25s ease-out both; }
        .ox-about .ox-card   { opacity: 0; animation: ox-pop .7s cubic-bezier(.2,.8,.2,1) forwards; }
        .ox-about .ox-float  { animation: ox-float 5s ease-in-out infinite; }
        .ox-about .ox-orbit  { animation: ox-spin 36s linear infinite; }
        .ox-about .ox-orbit-in { animation: ox-spin 36s linear infinite reverse; }
        .ox-about .ox-ring-s { animation: ox-spin 12s linear infinite; }
        .ox-about .ox-wave   { animation: ox-wave 3.6s ease-out infinite; }
        .ox-about .ox-blob   { animation: ox-drift 14s ease-in-out infinite; }
        .ox-about .ox-scan   { animation: ox-scan 2.8s ease-in-out infinite; }
        .ox-about .ox-dots   {
          background-image: radial-gradient(rgba(15,23,42,.10) 1px, transparent 1px);
          background-size: 22px 22px;
          animation: ox-dots 8s linear infinite;
          -webkit-mask-image: radial-gradient(ellipse at 70% 50%, #000 15%, transparent 70%);
                  mask-image: radial-gradient(ellipse at 70% 50%, #000 15%, transparent 70%);
        }
        .ox-about .ox-stage:hover .ox-orbit,
        .ox-about .ox-stage:hover .ox-orbit-in { animation-play-state: paused; }

        @media (prefers-reduced-motion: reduce) {
          .ox-about .ox-rise, .ox-about .ox-card, .ox-about .ox-arrive, .ox-about .ox-icon-in { opacity: 1; animation: none; }
          .ox-about .ox-bar, .ox-about .ox-float, .ox-about .ox-orbit, .ox-about .ox-orbit-in,
          .ox-about .ox-ring-s, .ox-about .ox-wave, .ox-about .ox-blob,
          .ox-about .ox-scan, .ox-about .ox-dots, .ox-about .ox-shine { animation: none; }
        }
      `}</style>

      {/* Background decoration */}
      <div className="ox-dots absolute inset-0" />
      <div className="ox-blob absolute top-0 right-0 -mr-32 -mt-32 h-96 w-96 rounded-full bg-brand-50 opacity-40 blur-3xl" />
      <div
        className="ox-blob absolute bottom-0 left-0 -ml-32 -mb-32 h-96 w-96 rounded-full bg-blue-50 opacity-40 blur-3xl"
        style={{ animationDelay: "-7s" }}
      />

      <div className="relative mx-auto w-full max-w-6xl px-4">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-10">
          {/* ───────── Left: content ───────── */}
          <div>
            {/* Premium tag: gradient border, glass-white inner, icon medallion, shine sweep, live dot */}
            <div
              className="ox-rise mb-3 inline-block rounded-full bg-gradient-to-r from-brand to-brand-dark p-px shadow shadow-brand/20"
              style={{ animationDelay: "0s" }}
            >
              <div className="relative flex items-center gap-1.5 overflow-hidden rounded-full bg-gradient-to-r from-white to-brand-50 py-0.5 pl-0.5 pr-2.5">
                <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4">
                  <span className="ox-shine block h-full w-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-brand/25 to-transparent" />
                </span>
                <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand-dark text-white">
                  <Building2 className="h-3 w-3" />
                </span>
                <span className="relative text-[10px] font-bold uppercase tracking-[0.14em] text-navy-950">
                  Section 2 - About Us
                </span>
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-brand opacity-60 animate-ping motion-reduce:animate-none" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <h2 className="ox-arrive bg-gradient-to-r from-navy-950 via-navy-950 to-brand bg-clip-text text-5xl font-extrabold leading-none tracking-tight text-transparent sm:text-6xl">
                OMNYX GLOBAL
              </h2>
            </div>

            <div className="ox-bar mt-3 mb-4 h-1 w-24 rounded-full bg-gradient-to-r from-brand to-brand-dark" />

            <h3
              className="ox-rise mb-3 flex items-center gap-2.5 text-xl font-semibold leading-snug text-brand sm:text-2xl"
              style={{ animationDelay: ".3s" }}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand">
                <ShieldCheck className="h-5 w-5" />
              </span>
              Your Reliable B2B Refurbished Laptop Supply Partner
            </h3>

            <div className="mb-5 space-y-2">
              <p
                className="ox-rise text-sm font-medium leading-snug text-slate-700"
                style={{ animationDelay: ".4s" }}
              >
                At{" "}
                <span className="font-semibold text-navy-950">
                  OMNYX IT Global Pvt. Ltd.
                </span>
                , we understand that a successful laptop business depends on
                consistent product quality, reliable sourcing and competitive
                pricing.
              </p>

              <p
                className="ox-rise text-[13px] leading-snug text-slate-700"
                style={{ animationDelay: ".5s" }}
              >
                As a{" "}
                <span className="font-semibold text-brand">
                  refurbished laptop wholesale supplier in India
                </span>
                , we focus on helping dealers and resellers source laptops that
                meet their business requirements.
              </p>

              <p
                className="ox-rise text-[13px] leading-snug text-slate-700"
                style={{ animationDelay: ".6s" }}
              >
                Our approach combines{" "}
                <span className="font-semibold text-navy-950">
                  structured quality inspection, transparent product grading,
                  wholesale inventory and professional after-sales support.
                </span>
              </p>

              <p
                className="ox-rise text-[13px] leading-snug text-slate-700"
                style={{ animationDelay: ".7s" }}
              >
                Whether you operate a laptop retail store, manage an IT resale
                business or purchase laptops in bulk,{" "}
                <span className="font-semibold text-brand">
                  OMNYX Global helps simplify your sourcing process.
                </span>
              </p>
            </div>

            {/* Highlights: 3 icon tiles */}
            <div className="mb-5 grid grid-cols-3 gap-3">
              {highlights.map((item, i) => (
                <div
                  key={item.label}
                  className="ox-rise group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-3 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-lg"
                  style={{ animationDelay: `${0.85 + i * 0.1}s` }}
                >
                  <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-brand to-brand-dark transition-transform duration-500 group-hover:scale-x-100" />
                  <span className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-brand group-hover:to-brand-dark group-hover:text-white">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <p className="text-xs font-semibold leading-tight text-slate-600">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="ox-rise" style={{ animationDelay: "1.15s" }}>
              <Link to="/about-us" className="btn-primary group inline-flex">
                Learn More About OMNYX{" "}
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          {/* ───────── Right: animated inspection stage ───────── */}
          <div className="relative h-[17.5rem] sm:h-[24rem] lg:h-[26rem]">
            <div className="ox-stage absolute left-1/2 top-0 h-[26rem] w-[30rem] origin-top -translate-x-1/2 scale-[.65] sm:scale-90 lg:scale-100">
              {/* expanding pulse rings from the center */}
              <div className="ox-wave absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand/30" />
              <div
                className="ox-wave absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand/30"
                style={{ animationDelay: "-1.8s" }}
              />

              {/* static orbit track */}
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-brand/25"
                style={{ width: ORBIT_R * 2, height: ORBIT_R * 2 }}
              />

              {/* inner ring with a travelling dot */}
              <div className="ox-ring-s absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-100">
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-brand shadow-[0_0_12px] shadow-brand" />
              </div>

              {/* orbiting component icons */}
              <div className="ox-orbit absolute left-1/2 top-1/2 h-0 w-0">
                {orbitIcons.map(({ icon: Icon, label }, i) => {
                  const angle = i * 60;
                  return (
                    <div
                      key={label}
                      className="absolute -ml-[22px] -mt-[22px]"
                      style={{
                        transform: `rotate(${angle}deg) translateY(-${ORBIT_R}px) rotate(${-angle}deg)`,
                      }}
                    >
                      <div
                        title={label}
                        className="ox-orbit-in flex h-11 w-11 items-center justify-center rounded-full border border-brand-50 bg-white text-brand shadow-lg transition-colors duration-300 hover:bg-brand hover:text-white"
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* centre: laptop with live inspection */}
              <div
                className="ox-card absolute left-1/2 top-1/2 z-10 w-52 -translate-x-1/2 -translate-y-[55%]"
                style={{ animationDelay: ".4s" }}
              >
                <div className="relative overflow-hidden rounded-xl border-[5px] border-navy-950 bg-navy-950 shadow-2xl">
                  {/* title bar */}
                  <div className="flex items-center gap-1 px-2.5 pt-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                    <span className="ml-auto text-[8px] font-bold uppercase tracking-widest text-brand">
                      32-point check
                    </span>
                  </div>

                  {/* checklist */}
                  <div className="space-y-1.5 px-2.5 py-2.5">
                    {checks.map((c, i) => {
                      const done = step > i;
                      return (
                        <div
                          key={c}
                          className={`flex items-center gap-2 transition-opacity duration-300 ${done ? "opacity-100" : "opacity-40"}`}
                        >
                          <span
                            className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                              done
                                ? "scale-100 bg-brand"
                                : "scale-90 bg-white/15"
                            }`}
                          >
                            {done && (
                              <Check
                                className="h-2.5 w-2.5 text-white"
                                strokeWidth={3}
                              />
                            )}
                          </span>
                          <span className="w-14 shrink-0 text-[9px] font-medium text-slate-300">
                            {c}
                          </span>
                          <span className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                            <span
                              className="block h-full rounded-full bg-gradient-to-r from-brand to-brand-dark transition-all duration-500"
                              style={{ width: done ? "100%" : "0%" }}
                            />
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* result bar */}
                  <div
                    className={`mx-2.5 mb-2.5 flex items-center justify-center gap-1.5 rounded-md py-1 text-[9px] font-bold uppercase tracking-wider transition-all duration-500 ${
                      passed
                        ? "bg-gradient-to-r from-brand to-brand-dark text-white"
                        : "bg-white/10 text-slate-400"
                    }`}
                  >
                    <BadgeCheck className="h-3 w-3" />
                    {passed ? "Passed · Graded" : "Inspecting…"}
                  </div>

                  {/* scanning beam */}
                  <div className="ox-scan pointer-events-none absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-brand/30 to-transparent" />
                </div>
                {/* laptop base */}
                <div className="-mx-3 h-2.5 rounded-b-2xl bg-gradient-to-b from-slate-300 to-slate-200 shadow-lg" />
              </div>

              {/* floating stat: 32-point */}
              <div
                className="ox-card absolute right-0 top-2 z-20"
                style={{ animationDelay: ".7s" }}
              >
                <div className="ox-float flex items-center gap-2.5 rounded-xl border-2 border-brand-50 bg-white p-3 shadow-lg">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-brand to-brand-dark text-white">
                    <ScanLine className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xl font-extrabold leading-none text-brand">
                      {points}-Point
                    </div>
                    <p className="mt-1 text-[11px] font-semibold text-slate-600">
                      Quality Inspection Process
                    </p>
                  </div>
                </div>
              </div>

              {/* floating stat: grading chips */}
              <div
                className="ox-card absolute bottom-6 left-0 z-20"
                style={{ animationDelay: ".95s" }}
              >
                <div
                  className="ox-float rounded-xl border-2 border-brand bg-gradient-to-br from-brand-50 to-blue-50 p-3 shadow-lg"
                  style={{ animationDelay: "-1.7s" }}
                >
                  <div className="flex items-center gap-1.5">
                    {grades.map((g, i) => (
                      <span
                        key={g}
                        className={`flex h-7 min-w-[1.75rem] items-center justify-center rounded-md px-1.5 text-xs font-extrabold transition-all duration-500 ${
                          i === gradeIdx
                            ? "scale-110 bg-gradient-to-br from-brand to-brand-dark text-white shadow-md"
                            : "bg-white text-slate-500"
                        }`}
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2 text-[11px] font-semibold text-slate-700">
                    Transparent Laptop Grading
                  </p>
                </div>
              </div>

              {/* floating stat: warranty */}
              <div
                className="ox-card absolute bottom-0 right-2 z-20"
                style={{ animationDelay: "1.2s" }}
              >
                <div
                  className="ox-float flex items-center gap-2.5 rounded-xl border-2 border-blue-100 bg-white p-3 shadow-lg"
                  style={{ animationDelay: "-3.2s" }}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <CalendarCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xl font-extrabold leading-none text-blue-600">
                      {days} Days
                    </div>
                    <p className="mt-1 text-[11px] font-semibold text-slate-600">
                      Dealer Warranty Coverage
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
