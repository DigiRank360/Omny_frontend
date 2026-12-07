import { useEffect, useRef } from 'react';
import { ArrowRight, BadgeCheck, Headset, IndianRupee, ScanLine } from 'lucide-react';
import { Link } from 'react-router-dom';
import LaptopArt from './LaptopArt';

const trustHighlights = [
  { icon: ScanLine, label: '32-Point', detail: 'Quality check' },
  { icon: BadgeCheck, label: 'Transparent', detail: 'Laptop grading' },
  { icon: IndianRupee, label: 'Competitive', detail: 'Wholesale pricing' },
  { icon: Headset, label: 'Dedicated', detail: 'Dealer support' },
];


/* ───────────────────────────────────────────────────────────────
   ParticleNetwork
   Canvas background: small particles + larger "component" nodes that hold a
   laptop-part icon (CPU, battery, SSD, display, keyboard, Wi-Fi, RAM, laptop).
   Nearby nodes are joined by lines (no cursor interaction).
   Pauses off-screen and renders one static frame for reduced-motion users.
   ─────────────────────────────────────────────────────────────── */
const SKY = '125,211,252'; // sky-300 (small particles)
const NODE_BG = 'rgba(16,28,55,0.92)'; // same navy as the floating cards
// colours of the big icon nodes: sky, emerald, violet. Change here to recolour them.
const NODE_COLORS = ['125,211,252', '110,231,183', '196,181,253'];

// 24x24 stroke icons (lucide style) drawn inside the big nodes
const ICON_PATHS = [
  'M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M9 9h6v6H9z M9 2v2 M15 2v2 M9 20v2 M15 20v2 M2 9h2 M2 15h2 M20 9h2 M20 15h2', // CPU
  'M4 6h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z M22 11v2 M6 10v4 M10 10v4', // Battery
  'M22 12H2 M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z M6 16h.01 M10 16h.01', // Storage
  'M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M8 21h8 M12 17v4', // Display
  'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M6 9h.01 M10 9h.01 M14 9h.01 M18 9h.01 M7 15h10', // Keyboard
  'M5 12.55a11 11 0 0 1 14.08 0 M1.42 9a16 16 0 0 1 21.16 0 M8.53 16.11a6 6 0 0 1 6.95 0 M12 20h.01', // Wi-Fi
  'M3 8h18v8H3z M6 16v3 M10 16v3 M14 16v3 M18 16v3 M7 11h2 M11 11h2 M15 11h2', // RAM
  'M5 5h14a1 1 0 0 1 1 1v10H4V6a1 1 0 0 1 1-1z M2 20h20 M2 16h20', // Laptop
];

function ParticleNetwork() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const host = canvas.parentElement;
    const icons = ICON_PATHS.map((d) => new Path2D(d));
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let nodes = [];
    const rand = (a, b) => a + Math.random() * (b - a);

    const build = () => {
      const area = w * h;
      const dots = Math.min(70, Math.max(24, Math.round(area / 18000)));
      const big = Math.min(icons.length, Math.max(5, Math.round(area / 110000)));
      nodes = [];
      for (let i = 0; i < dots; i += 1) {
        nodes.push({ icon: -1, x: rand(0, w), y: rand(0, h), vx: rand(-0.25, 0.25), vy: rand(-0.25, 0.25), r: rand(1.2, 2.4) });
      }
      for (let i = 0; i < big; i += 1) {
        nodes.push({ icon: i, col: NODE_COLORS[i % NODE_COLORS.length], x: rand(30, w - 30), y: rand(30, h - 30), vx: rand(-0.16, 0.16), vy: rand(-0.16, 0.16), r: 15, phase: Math.random() });
      }
    };

    const frame = (t) => {
      ctx.clearRect(0, 0, w, h);

      if (!reduce) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -20 || n.x > w + 20) n.vx *= -1;
          if (n.y < -20 || n.y > h + 20) n.vy *= -1;
        }
      }

      // lines between nearby nodes (coloured by the icon node they touch)
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const bothBig = a.icon >= 0 && b.icon >= 0;
          const anyBig = a.icon >= 0 || b.icon >= 0;
          const max = bothBig ? 240 : anyBig ? 180 : 120;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < max * max) {
            const alpha = (1 - Math.sqrt(d2) / max) * (bothBig ? 0.5 : anyBig ? 0.38 : 0.26);
            if (bothBig && a.col !== b.col) {
              const g = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
              g.addColorStop(0, `rgba(${a.col},${alpha})`);
              g.addColorStop(1, `rgba(${b.col},${alpha})`);
              ctx.strokeStyle = g;
            } else {
              const col = a.icon >= 0 ? a.col : b.icon >= 0 ? b.col : SKY;
              ctx.strokeStyle = `rgba(${col},${alpha})`;
            }
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // small particles
      for (const n of nodes) {
        if (n.icon >= 0) continue;
        ctx.fillStyle = `rgba(${SKY},0.7)`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // icon nodes (drawn last so lines end at their edge)
      for (const n of nodes) {
        if (n.icon < 0) continue;

        // soft pulse ring
        const p = (t / 3200 + n.phase) % 1;
        ctx.strokeStyle = `rgba(${n.col},${(1 - p) * 0.28})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + p * 16, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = NODE_BG;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(${n.col},0.12)`;
        ctx.fill();
        ctx.strokeStyle = `rgba(${n.col},0.65)`;
        ctx.stroke();

        ctx.save();
        ctx.translate(n.x - 8, n.y - 8);
        ctx.scale(16 / 24, 16 / 24);
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = `rgba(${n.col},0.95)`;
        ctx.stroke(icons[n.icon]);
        ctx.restore();
      }
    };

    const resize = () => {
      const r = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
      if (reduce) frame(0);
    };

    const loop = (t) => {
      if (visible) frame(t);
      raf = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(host);

    resize();
    if (!reduce) {
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />;
}

export default function Hero() {
  return (
    <section id="home" className="hero-shell relative isolate flex min-h-[calc(100vh-4rem)] flex-col overflow-hidden bg-navy-950 text-white">
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div className="hero-glow hero-glow-left absolute" aria-hidden="true" />
      <div className="hero-glow hero-glow-right absolute" aria-hidden="true" />
      <ParticleNetwork />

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

        {/* Visual: smaller max width, and the square image box is made 5:4 so it takes less height */}
        <div className="relative mx-auto w-full max-w-[26rem] sm:max-w-[28rem] lg:ml-auto lg:mr-0 lg:max-w-[27rem]">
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