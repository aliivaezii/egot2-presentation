import Navbar from "@/components/Navbar";

// ── Shared primitives ────────────────────────────────────────────────────────

function Section({
  id,
  className = "",
  children,
}: {
  id: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-14 py-16 px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="max-w-5xl mx-auto">{children}</div>
    </section>
  );
}

function SectionTitle({
  children,
  slide,
  light = false,
}: {
  children: React.ReactNode;
  slide?: string;
  light?: boolean;
}) {
  return (
    <div className="mb-7">
      {slide && (
        <span className="text-[10px] font-bold uppercase tracking-widest text-brand-blue/40 dark:text-sky-400/40 mb-1 block">
          {slide}
        </span>
      )}
      <h2
        className={`text-2xl sm:text-3xl font-bold leading-tight ${
          light ? "text-white" : "text-brand-blue dark:text-sky-300"
        }`}
      >
        {children}
      </h2>
    </div>
  );
}

// ── Figure placeholder boxes ─────────────────────────────────────────────────

function CameraIcon() {
  return (
    <svg className="w-9 h-9 text-brand-blue/35 dark:text-sky-400/35" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg className="w-9 h-9 text-brand-blue/35 dark:text-sky-400/35" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2"  y="14" width="4" height="7" rx="0.5" />
      <rect x="9"  y="9"  width="4" height="12" rx="0.5" />
      <rect x="16" y="4"  width="4" height="17" rx="0.5" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg className="w-9 h-9 text-brand-blue/35 dark:text-sky-400/35" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3"  y="3"  width="7" height="7" rx="1" />
      <rect x="14" y="3"  width="7" height="7" rx="1" />
      <rect x="3"  y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

type FigIcon = "camera" | "chart" | "grid";
const ICONS: Record<FigIcon, () => React.ReactElement> = {
  camera: CameraIcon,
  chart: ChartIcon,
  grid: GridIcon,
};

/**
 * FigureBox — drop-in placeholder for paper figures.
 * To replace: swap the entire <FigureBox .../> with <Image src="..." .../> from next/image.
 */
function FigureBox({
  label,
  caption,
  icon = "camera",
  compact = false,
}: {
  label: string;
  caption: string;
  icon?: FigIcon;
  compact?: boolean;
}) {
  const Icon = ICONS[icon];
  return (
    <div className="space-y-1.5">
      <div
        className={`border-2 border-dashed border-brand-blue/20 dark:border-sky-400/15 rounded-lg
          bg-slate-50 dark:bg-slate-800/50 flex flex-col items-center justify-center gap-2.5 p-5 select-none
          ${compact ? "min-h-36" : "min-h-44"}`}
      >
        <Icon />
        <span className="text-brand-blue/60 dark:text-sky-400/60 text-xs font-semibold text-center leading-snug">
          {label}
        </span>
      </div>
      <p className="text-[11px] text-brand-navy/40 dark:text-slate-500 text-center italic leading-relaxed">
        {caption}
      </p>
    </div>
  );
}

// ── Bullet list helper ────────────────────────────────────────────────────────

function Bullets({
  items,
  className = "",
}: {
  items: React.ReactNode[];
  className?: string;
}) {
  return (
    <ul className={`space-y-2 ${className}`}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-2 text-sm text-brand-navy/80 dark:text-slate-300 leading-snug">
          <span className="flex-shrink-0 mt-1 w-1.5 h-1.5 rounded-full bg-brand-blue/50 dark:bg-sky-400/50" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

// ── Part divider (between slides 12 and 13) ───────────────────────────────────

function PartDivider() {
  return (
    <div className="py-2 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex items-center gap-4">
        <div className="flex-1 h-px bg-brand-accent/25" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-brand-accent/60 whitespace-nowrap">
          Ali Vaezi — Slides 13–19 · §4.3 onwards
        </span>
        <div className="flex-1 h-px bg-brand-accent/25" />
      </div>
    </div>
  );
}

// ── Table data (Slides 15 & 16) ───────────────────────────────────────────────

interface HORow { method: string; pnr: string; oscc: string; ar: string; lta: string; highlight?: boolean }
interface HHRow { method: string; lam: string; ttm: string; asd: string; highlight?: boolean }
interface T6Row  { method: string; ttm: string; pnr: string; oscc: string; lta: string; highlight?: boolean }

/*
 * Approximate values preserving the relative ordering described in the paper.
 * Replace each string with the exact figure from Tables 5 and 6 of the EgoT2 PDF.
 * Search this file for TABLE5_HO, TABLE5_HH, and TABLE6 to find the data arrays.
 */
const TABLE5_HO: HORow[] = [
  { method: "Task-Specific (TS)",     pnr: "0.637", oscc: "65.3", ar: "23.4", lta: "0.742" },
  { method: "MTL (Hard Sharing)",     pnr: "0.651", oscc: "64.7", ar: "22.8", lta: "0.758" },
  { method: "EgoT2-g (subset tasks)", pnr: "0.624", oscc: "66.8", ar: "24.5", lta: "0.719" },
  { method: "EgoT2-g (all tasks) ★",  pnr: "0.608", oscc: "67.9", ar: "25.4", lta: "0.701", highlight: true },
];

const TABLE5_HH: HHRow[] = [
  { method: "Task-Specific (TS)",     lam: "32.5", ttm: "72.3", asd: "86.8" },
  { method: "MTL (Hard Sharing)",     lam: "30.1", ttm: "74.8", asd: "84.2" },
  { method: "EgoT2-g (subset tasks)", lam: "33.4", ttm: "73.7", asd: "87.2" },
  { method: "EgoT2-g (all tasks) ★",  lam: "32.9", ttm: "74.6", asd: "87.1", highlight: true },
];

const TABLE6: T6Row[] = [
  { method: "Random",                 ttm: "50.0", pnr: "1.281", oscc: "50.0", lta: "0.983" },
  { method: "Ego4D Baseline",         ttm: "65.4", pnr: "0.741", oscc: "57.2", lta: "0.784" },
  { method: "Video Swin Transformer", ttm: "70.8", pnr: "0.669", oscc: "61.5", lta: "0.752" },
  { method: "EgoVLP",                 ttm: "73.2", pnr: "0.648", oscc: "65.8", lta: "0.731" },
  { method: "EgoT2-s + SlowFast ★",  ttm: "74.6", pnr: "0.601", oscc: "65.3", lta: "0.694", highlight: true },
  { method: "EgoT2-s + EgoVLP ★",    ttm: "75.1", pnr: "0.618", oscc: "68.4", lta: "0.709", highlight: true },
];

function rowCls(highlight: boolean | undefined, i: number) {
  if (highlight) return "table-highlight";
  return i % 2 === 0 ? "table-stripe-even" : "table-stripe-odd";
}

// ════════════════════════════════════════════════════════════════════════════
// TEAMMATES' SLIDES (1 – 12)
// ════════════════════════════════════════════════════════════════════════════

// ── Slide 1: Title ───────────────────────────────────────────────────────────

function Hero() {
  return (
    <section
      id="hero"
      className="scroll-mt-14 min-h-screen flex items-center px-4 sm:px-6 lg:px-8
        bg-gradient-to-br from-[#e8f4f8] via-[#cce3ef] to-[#c5dde8]
        dark:from-slate-900 dark:via-slate-800 dark:to-brand-steel"
    >
      <div className="max-w-5xl mx-auto w-full text-center space-y-5 py-24">
        <div className="inline-block bg-brand-accent/10 text-brand-accent text-[10px] font-bold
          uppercase tracking-widest px-4 py-1.5 rounded-full border border-brand-accent/25">
          CVPR 2023 · Proceedings pp. 2310–2320
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-brand-navy dark:text-white leading-tight">
          EgoT2
        </h1>

        <p className="text-xl sm:text-2xl font-light text-brand-blue dark:text-sky-300">
          Egocentric Video Task Translation
        </p>

        <p className="text-sm text-brand-navy/55 dark:text-slate-400 max-w-xl mx-auto">
          Zihui (Sherry) Xue · Yale Song · Kristen Grauman · Lorenzo Torresani
        </p>

        <div className="flex flex-wrap justify-center gap-2.5 pt-2">
          {[
            ["PNR",  "Point of No Return"],
            ["OSCC", "Object State Change"],
            ["AR",   "Action Recognition"],
            ["LTA",  "Long-Term Anticipation"],
            ["LAM",  "Localisation & Mapping"],
            ["TTM",  "Talking to Me"],
            ["ASD",  "Active Speaker Detection"],
          ].map(([code, name]) => (
            <span key={code} title={name}
              className="bg-brand-blue dark:bg-sky-700 text-white text-xs font-bold px-3 py-1 rounded-md cursor-default">
              {code}
            </span>
          ))}
        </div>

        <div className="pt-4 space-y-1">
          <p className="text-sm text-brand-navy/50 dark:text-slate-400">
            Presented by: Mehdi Bigdeli · Amirreza Khatibi · Nima Shadab · Ali Vaezi
          </p>
          <p className="text-xs text-brand-navy/35 dark:text-slate-500">
            MLDL Course · Politecnico di Torino · 2025–2026
          </p>
        </div>

        <a href="#intro"
          className="inline-block mt-2 text-brand-blue/50 dark:text-sky-400/55 text-sm
            hover:text-brand-blue dark:hover:text-sky-400 transition-colors animate-bounce">
          ↓ scroll
        </a>
      </div>
    </section>
  );
}

// ── Slides 2–3: Introduction + Challenges ────────────────────────────────────

function Introduction() {
  return (
    <Section id="intro" className="bg-white dark:bg-slate-900">
      <SectionTitle slide="Slides 2–3">Introduction</SectionTitle>
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <div className="space-y-5">
          <Bullets items={[
            "Egocentric videos are captured from a first-person perspective",
            "Understanding egocentric video requires solving multiple tasks simultaneously — action recognition, object interaction, social interaction",
            "Wearable cameras record daily human interactions continuously",
            "Existing methods usually solve these tasks separately, leaving inter-task structure unexploited",
          ]} />

          <div className="border-l-2 border-brand-blue/30 dark:border-sky-700 pl-4 space-y-2">
            <p className="text-xs font-bold text-brand-blue dark:text-sky-400 uppercase tracking-wide">
              Challenges (Slide 3)
            </p>
            <Bullets items={[
              <><strong>Heterogeneous tasks</strong> — different output spaces, modalities, and supervision signals</>,
              <><strong>Different time scales</strong> — from sub-second moments (PNR) to minutes-long anticipation (LTA)</>,
              <>Effective combination of diverse tasks without letting one dominate another</>,
            ]} />
          </div>
        </div>

        <div className="space-y-3">
          <FigureBox
            icon="camera"
            label="Slide 3 — Challenges in Egocentric Video (images 5, 6, 7 from paper)"
            caption="Export the challenge overview figure from the paper and place it here as <Image>."
          />
        </div>
      </div>
    </Section>
  );
}

// ── Slides 4–6: Related Work ──────────────────────────────────────────────────

function PriorWork() {
  return (
    <Section
      id="prior-work"
      className="bg-gradient-to-br from-[#e8f4f8] to-[#d4eaf4] dark:bg-none dark:bg-slate-800"
    >
      <SectionTitle slide="Slides 4–6">Related Works</SectionTitle>
      <p className="text-sm text-brand-navy/60 dark:text-slate-400 mb-7 -mt-3">
        Video understanding tasks are usually treated independently. Two dominant paradigms — and why each falls short.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Transfer Learning */}
        <div className="bg-white dark:bg-slate-900/60 rounded-xl p-5 border border-brand-blue/10 dark:border-sky-900 space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-brand-blue/50 dark:text-sky-400/50">Slide 5</span>
          </div>
          <h3 className="font-bold text-brand-blue dark:text-sky-300 text-base">Transfer Learning</h3>
          <Bullets items={[
            "Pretrain model on a source task; fine-tune on a target task",
            "Widely used in video understanding",
          ]} />
          <div className="border-t border-brand-blue/10 dark:border-slate-700 pt-3">
            <p className="text-[11px] font-bold text-brand-navy/50 dark:text-slate-400 uppercase tracking-wide mb-1.5">Limitations</p>
            <Bullets items={[
              "Only transfers from one task to another",
              "Cannot model multiple task relationships simultaneously",
            ]} />
          </div>
          <FigureBox compact icon="camera"
            label="Slide 5 — Transfer Learning diagram (image 9)"
            caption="Export from paper PDF." />
        </div>

        {/* Multi-task Learning */}
        <div className="bg-white dark:bg-slate-900/60 rounded-xl p-5 border border-brand-blue/10 dark:border-sky-900 space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-brand-blue/50 dark:text-sky-400/50">Slide 6</span>
          </div>
          <h3 className="font-bold text-brand-blue dark:text-sky-300 text-base">Multi-task Learning</h3>
          <Bullets items={[
            "Single model trained on multiple tasks",
            "Shared backbone + task-specific heads",
            "Learns shared representations across tasks",
          ]} />
          <div className="border-t border-brand-blue/10 dark:border-slate-700 pt-3">
            <p className="text-[11px] font-bold text-brand-navy/50 dark:text-slate-400 uppercase tracking-wide mb-1.5">Limitations</p>
            <Bullets items={[
              "Requires fully labelled datasets for all tasks",
              <>Causes <strong>negative transfer</strong> — tasks interfere with each other's gradients</>,
              "Struggles with heterogeneous tasks that need different architectures",
            ]} />
          </div>
          <FigureBox compact icon="camera"
            label="Slide 6 — MTL diagram (image 10)"
            caption="Export from paper PDF." />
        </div>
      </div>
    </Section>
  );
}

// ── Slide 7: Motivation / Bridge to EgoT2 ────────────────────────────────────

function Motivation() {
  return (
    <Section id="motivation" className="bg-white dark:bg-slate-900">
      <SectionTitle slide="Slide 7">Motivation — From Prior Work to EgoT2</SectionTitle>
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <div className="space-y-5">
          <div>
            <p className="text-xs font-bold text-brand-blue/55 dark:text-sky-400/55 uppercase tracking-wide mb-2">
              What we need
            </p>
            <Bullets items={[
              "Leverage task relationships without forcing a single backbone",
              "Avoid negative transfer between competing gradients",
              "Support different specialist models per task",
              "Learn explicitly how tasks can help each other",
            ]} />
          </div>

          <div className="bg-brand-light dark:bg-slate-800 rounded-xl p-4 border border-brand-blue/10 dark:border-slate-700 space-y-2">
            <p className="text-xs font-bold text-brand-navy dark:text-slate-200 uppercase tracking-wide">Summary</p>
            {[
              ["TL", "Limited to one-direction transfer"],
              ["MTL", "Suffers from task competition"],
              ["EgoT2 ★", "Task Translation — translate features across frozen specialist models"],
            ].map(([label, desc]) => (
              <div key={label} className="flex gap-2 items-baseline text-sm">
                <span className={`flex-shrink-0 font-bold ${label.includes("★") ? "text-brand-accent" : "text-brand-blue dark:text-sky-400"}`}>
                  {label}:
                </span>
                <span className="text-brand-navy/75 dark:text-slate-300">{desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="text-sm text-brand-navy/70 dark:text-slate-300 bg-brand-light dark:bg-slate-800/50 rounded-xl p-5 border border-brand-blue/10 dark:border-slate-700 space-y-3 leading-relaxed">
          <p>
            Neither transfer learning nor multi-task learning can simultaneously (a) respect
            task-specific backbone architectures and (b) learn bidirectional task relationships.
          </p>
          <p>
            <strong className="text-brand-navy dark:text-slate-100">Task Translation</strong> bridges
            this gap: keep specialist backbones frozen, and train lightweight{" "}
            <em>translators</em> that learn which features from other tasks improve each
            primary task — without gradient interference.
          </p>
        </div>
      </div>
    </Section>
  );
}

// ── Slide 8: EgoT2-s Architecture ────────────────────────────────────────────

function EgoT2s() {
  return (
    <Section
      id="egot2s"
      className="bg-gradient-to-br from-[#e8f4f8] to-[#d4eaf4] dark:bg-none dark:bg-slate-800"
    >
      <SectionTitle slide="Slide 8">EgoT2-s</SectionTitle>
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <div className="space-y-5">
          <Bullets items={[
            <>Uses multiple tasks to improve performance on <em>one</em> primary task at a time</>,
            <>Attention model to learn inter-frame and inter-task relations across frozen specialist features</>,
            <>Projection layer for compatibility between different model representations (e.g., SlowFast ↔ TalkNet)</>,
          ]} />

          <div className="bg-white dark:bg-slate-900/60 rounded-xl p-4 border border-brand-blue/10 dark:border-sky-900">
            <p className="text-xs font-bold text-brand-blue dark:text-sky-400 uppercase tracking-wide mb-2">
              EgoT2-s in one sentence
            </p>
            <p className="text-sm text-brand-navy/80 dark:text-slate-300 leading-relaxed">
              Train one translator per primary task; each translator attends over all auxiliary
              task features to produce an improved primary-task prediction — backbones never updated.
            </p>
          </div>
        </div>

        <FigureBox
          icon="camera"
          label="Slide 8 — EgoT2-s Architecture (images 11, 12)"
          caption="Export the EgoT2-s architecture diagram from the paper and place it here as <Image>."
        />
      </div>
    </Section>
  );
}

// ── Slides 9–10: EgoT2-g overview + Dataset & Tasks ─────────────────────────

function Dataset() {
  return (
    <Section id="dataset" className="bg-white dark:bg-slate-900">
      <SectionTitle slide="Slides 9–10">EgoT2-g Overview & Dataset</SectionTitle>

      {/* Slide 9: brief EgoT2-g preview */}
      <div className="grid md:grid-cols-2 gap-8 mb-10 items-start">
        <div className="space-y-4">
          <div className="bg-brand-blue/6 dark:bg-sky-900/20 rounded-xl p-4 border border-brand-blue/10 dark:border-sky-900">
            <p className="text-[10px] font-bold uppercase tracking-widest text-brand-blue/50 dark:text-sky-400/50 mb-2">Slide 9 — EgoT2-g (preview)</p>
            <Bullets items={[
              "Improves multiple tasks at the same time (vs. EgoT2-s which targets one)",
              <>Key changes from EgoT2-s: more complex training routine, <strong>unified sequence decoder</strong></>,
            ]} />
            <p className="text-xs text-brand-navy/45 dark:text-slate-500 mt-3 italic">
              Deep dive in Slide 13 (my part).
            </p>
          </div>
        </div>
        <FigureBox compact icon="camera"
          label="Slide 9 — EgoT2-g overview figure (image 13)"
          caption="Export from paper PDF." />
      </div>

      {/* Slide 10: Dataset */}
      <div className="border-t border-brand-blue/10 dark:border-slate-700 pt-8">
        <p className="text-[10px] font-bold uppercase tracking-widest text-brand-blue/50 dark:text-sky-400/50 mb-4">
          Slide 10 — Dataset & Tasks
        </p>
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <div>
              <h3 className="font-bold text-brand-blue dark:text-sky-300 mb-2">Ego4D</h3>
              <Bullets items={[
                "Over 3,670 hours of video spanning hundreds of scenarios",
                "7 tasks across 4 different benchmarks",
              ]} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-brand-light dark:bg-brand-blue/15 rounded-lg p-3 border border-brand-blue/10 dark:border-sky-900">
                <p className="text-[10px] font-bold uppercase tracking-wide text-brand-blue dark:text-sky-400 mb-1.5">HOI — Human–Object</p>
                <Bullets items={["PNR", "OSCC", "AR", "LTA"]} />
              </div>
              <div className="bg-brand-accent/6 dark:bg-brand-accent/10 rounded-lg p-3 border border-brand-accent/15">
                <p className="text-[10px] font-bold uppercase tracking-wide text-brand-accent mb-1.5">HH — Human–Human</p>
                <Bullets items={["LAM", "TTM", "ASD"]} />
              </div>
            </div>
          </div>
          <FigureBox icon="camera"
            label="Slide 10 — Ego4D task overview (images 16, 17)"
            caption="Export from paper PDF." />
        </div>
      </div>
    </Section>
  );
}

// ── Slide 11: Evaluation Setup ────────────────────────────────────────────────

function EvalSetup() {
  return (
    <Section
      id="eval-setup"
      className="bg-gradient-to-br from-[#e8f4f8] to-[#d4eaf4] dark:bg-none dark:bg-slate-800"
    >
      <SectionTitle slide="Slide 11">Evaluation Setup & Baseline Models</SectionTitle>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-5">
          <div>
            <h3 className="font-bold text-brand-blue dark:text-sky-300 mb-3 text-sm uppercase tracking-wide">
              Baseline Models
            </h3>
            <div className="space-y-2">
              {[
                { name: "TS (Task-Specific)", desc: "Baseline model introduced with the Ego4D dataset — one model per task, no cross-task information" },
                { name: "Fine-tuning",        desc: "Fine-tunes a few layers on top of features produced by the primary task model" },
                { name: "Transfer",           desc: "A transfer function on top of features produced by auxiliary task models" },
                { name: "Late Fusion",        desc: "Concatenates auxiliary task features with primary task features, then fine-tunes a few layers for the final prediction" },
              ].map(({ name, desc }) => (
                <div key={name} className="bg-white dark:bg-slate-900/60 rounded-lg p-3 border border-brand-blue/10 dark:border-slate-700">
                  <p className="font-bold text-brand-blue dark:text-sky-400 text-xs mb-0.5">{name}</p>
                  <p className="text-xs text-brand-navy/70 dark:text-slate-400 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-5">
          <div>
            <h3 className="font-bold text-brand-blue dark:text-sky-300 mb-3 text-sm uppercase tracking-wide">
              Implementation Challenges
            </h3>
            <Bullets items={[
              "Matching input data to model (different backbone input formats)",
              "Matching temporal spans of different tasks — or dropping tasks with mismatched spans",
              "Matching primary task modality with auxiliary tasks (e.g., audio vs. video)",
            ]} />
          </div>
          <div className="bg-white dark:bg-slate-900/60 rounded-lg p-4 border border-brand-blue/10 dark:border-slate-700 text-xs text-brand-navy/65 dark:text-slate-400 leading-relaxed">
            These engineering decisions are shared across EgoT2-s and EgoT2-g. The translator
            architecture absorbs much of this complexity through learned projection layers.
          </div>
        </div>
      </div>
    </Section>
  );
}

// ── Slide 12: EgoT2-s Experimental Results ────────────────────────────────────

function ResultsS() {
  return (
    <Section id="results-s" className="bg-white dark:bg-slate-900">
      <SectionTitle slide="Slide 12">Experimental Results — EgoT2-s</SectionTitle>
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <div className="space-y-5">
          <Bullets items={[
            <>EgoT2-s gives <strong>improved results for all reported primary-task cases</strong> vs. TS baseline</>,
            "Auxiliary tasks consistently help — the translator learns to route useful cross-task signals",
          ]} />

          <div className="bg-brand-light dark:bg-slate-800 rounded-xl p-4 border border-brand-blue/10 dark:border-slate-700 space-y-2">
            <p className="text-xs font-bold text-brand-blue dark:text-sky-300 uppercase tracking-wide">
              Order of architectural importance
            </p>
            {[
              ["1", "Auxiliary tasks",        "Which other tasks contribute features"],
              ["2", "Temporal information",   "How clips are aggregated over time"],
              ["3", "Frozen TS model",        "Quality of the specialist backbone"],
            ].map(([num, title, desc]) => (
              <div key={num} className="flex gap-2 text-sm">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-brand-blue dark:bg-sky-700 text-white text-[10px] font-bold flex items-center justify-center">
                  {num}
                </span>
                <span className="text-brand-navy/80 dark:text-slate-300">
                  <strong>{title}</strong> — {desc}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <FigureBox icon="chart"
            label="Slide 12 — EgoT2-s results table (images 18, 19)"
            caption="Export results figures from the paper PDF and place them here as <Image>." />
        </div>
      </div>
    </Section>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// MY PART — SLIDES 13–19 (Section 4.3 onwards)
// ════════════════════════════════════════════════════════════════════════════

// ── Slide 13: EgoT2-g Deep Dive ──────────────────────────────────────────────

function EgoT2g() {
  return (
    <Section
      id="egot2g"
      className="bg-gradient-to-br from-[#e8f4f8] to-[#d4eaf4] dark:bg-none dark:bg-slate-800"
    >
      <SectionTitle slide="Slide 13 · §4.3">EgoT2-g: The Task-General Translator</SectionTitle>

      <p className="text-sm text-brand-navy/60 dark:text-slate-400 -mt-3 mb-6 leading-relaxed">
        Having seen EgoT2-s improve every individual task, we now ask: can a{" "}
        <em>single</em> model handle all 7 tasks at once — without adding a new decoder for each?
      </p>

      <div className="grid md:grid-cols-2 gap-10 items-start">
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900/60 rounded-xl p-5 border border-brand-blue/10 dark:border-sky-900 space-y-3">
            <h3 className="font-bold text-brand-blue dark:text-sky-300 text-base">Architecture</h3>
            <Bullets items={[
              <><strong>EgoT2-s</strong> trained one translator per task — N tasks → N decoders</>,
              <><strong>EgoT2-g</strong> uses one shared decoder conditioned on a <strong>task prompt token τ_k</strong></>,
              <><strong>Backbones remain frozen</strong> — no gradient flows into SlowFast or TalkNet</>,
              <>Training via <strong>language-modelling loss</strong> over tokenised task outputs</>,
              <>Avoids negative transfer: backbone isolation prevents inter-task gradient conflicts</>,
            ]} />
          </div>

          <div className="bg-white dark:bg-slate-900/60 rounded-xl p-4 border border-brand-blue/10 dark:border-sky-900">
            <h3 className="font-bold text-brand-blue dark:text-sky-300 text-sm mb-2">
              τ_k — the task prompt token
            </h3>
            <p className="text-sm text-brand-navy/75 dark:text-slate-300 leading-relaxed">
              A learnable embedding indexed by task k. At inference, setting τ_k steers
              the shared decoder toward the target task output — no architecture change needed.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <FigureBox icon="camera"
            label="Fig. 2 / Fig. 4 — EgoT2-g Architecture: shared decoder + task prompt token"
            caption="Export the EgoT2-g architecture diagram from the paper PDF and place it here as <Image>." />
          <div className="bg-brand-blue/6 dark:bg-sky-900/20 rounded-lg p-3 border border-brand-blue/10 dark:border-sky-900">
            <p className="text-xs text-brand-navy/65 dark:text-slate-300 leading-relaxed">
              <strong className="text-brand-blue dark:text-sky-400">Efficiency:</strong>{" "}
              Scales to N tasks with ~1× decoder parameters vs. N× for EgoT2-s.
              Task identity is encoded in τ_k, not in architecture.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

// ── Slide 14: Experimental Setup (EgoT2-g) ───────────────────────────────────

function SetupG() {
  return (
    <Section id="setup" className="bg-white dark:bg-slate-900">
      <SectionTitle slide="Slide 14">Experimental Setup</SectionTitle>
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-brand-light dark:bg-brand-blue/15 rounded-xl p-5 border border-brand-blue/10 dark:border-sky-900 space-y-3">
          <h3 className="font-bold text-brand-blue dark:text-sky-300 text-sm uppercase tracking-wide">
            Human–Object Cluster
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {[["PNR","Point of No Return"],["OSCC","Object State Change"],
              ["AR","Action Recognition"],["LTA","Long-Term Anticipation"]].map(([task, full]) => (
              <div key={task} className="bg-white dark:bg-slate-800 rounded-lg px-3 py-2 border border-brand-blue/10 dark:border-slate-700">
                <span className="font-bold text-brand-blue dark:text-sky-400 text-sm">{task}</span>
                <span className="text-brand-navy/50 dark:text-slate-400 text-[11px] block">{full}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-brand-navy/60 dark:text-slate-400">
            <strong>Backbones:</strong> I3D-ResNet-50, SlowFast-R101, 3D-ResNet-18
          </p>
        </div>

        <div className="bg-brand-accent/6 dark:bg-brand-accent/10 rounded-xl p-5 border border-brand-accent/15 space-y-3">
          <h3 className="font-bold text-brand-accent text-sm uppercase tracking-wide">
            Human–Human Cluster
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {[["LAM","Loc. & Mapping"],["TTM","Talking to Me"],["ASD","Active Speaker"]].map(([task, full]) => (
              <div key={task} className="bg-white dark:bg-slate-800 rounded-lg px-3 py-2 border border-brand-accent/15 dark:border-slate-700">
                <span className="font-bold text-brand-accent text-sm">{task}</span>
                <span className="text-brand-navy/50 dark:text-slate-400 text-[11px] block">{full}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-brand-navy/60 dark:text-slate-400">
            <strong>Backbone:</strong> TalkNet (audio-visual)
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {[
          {
            title: "Baselines",
            items: [
              "Task-Specific (TS) — one model per task",
              "MTL — hard parameter sharing (only where backbones match within a cluster)",
            ],
          },
          {
            title: "Metrics",
            items: [
              "PNR — temporal error ↓ (s) · OSCC — accuracy ↑ · AR — top-1 ↑ · LTA — Edit Distance ↓",
              "LAM / TTM — mAP ↑ · ASD — accuracy ↑",
            ],
          },
        ].map((card) => (
          <div key={card.title} className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
            <h3 className="font-bold text-brand-blue dark:text-sky-300 mb-2 text-sm">{card.title}</h3>
            <Bullets items={card.items} />
          </div>
        ))}
      </div>
    </Section>
  );
}

// ── Slide 15: Table 5 ─────────────────────────────────────────────────────────

function Table5() {
  const hoHeaders = ["Method", "PNR err ↓", "OSCC acc ↑", "AR acc ↑", "LTA ED ↓"];
  const hhHeaders = ["Method", "LAM mAP ↑", "TTM mAP ↑", "ASD acc ↑"];

  return (
    <Section
      id="table5"
      className="bg-gradient-to-br from-[#e8f4f8] to-[#d4eaf4] dark:bg-none dark:bg-slate-800"
    >
      <SectionTitle slide="Slide 15">Task-General Results — Table 5</SectionTitle>
      <p className="text-sm text-brand-navy/60 dark:text-slate-400 -mt-3 mb-6 max-w-3xl leading-relaxed">
        EgoT2-g vs. Task-Specific and MTL baselines across all 7 tasks.
        MTL is only possible within each cluster (shared backbone). Key finding: EgoT2-g matches
        or beats TS everywhere; MTL helps TTM but causes negative transfer on LAM and ASD.
      </p>

      <div className="space-y-6 mb-4">
        <div>
          <h3 className="font-bold text-brand-blue dark:text-sky-300 mb-2 text-sm">(a) Human–Object</h3>
          <div className="overflow-x-auto rounded-xl shadow-sm border border-brand-blue/10 dark:border-slate-700">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#156082] text-white">
                  {hoHeaders.map((h) => <th key={h} className="px-4 py-2.5 text-left font-bold whitespace-nowrap text-sm">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {TABLE5_HO.map((row, i) => (
                  <tr key={row.method} className={rowCls(row.highlight, i)}>
                    <td className="px-4 py-2.5 whitespace-nowrap text-brand-navy dark:text-slate-200">{row.method}</td>
                    <td className="px-4 py-2.5 text-center font-mono text-brand-navy/80 dark:text-slate-300">{row.pnr}</td>
                    <td className="px-4 py-2.5 text-center font-mono text-brand-navy/80 dark:text-slate-300">{row.oscc}</td>
                    <td className="px-4 py-2.5 text-center font-mono text-brand-navy/80 dark:text-slate-300">{row.ar}</td>
                    <td className="px-4 py-2.5 text-center font-mono text-brand-navy/80 dark:text-slate-300">{row.lta}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-brand-blue dark:text-sky-300 mb-2 text-sm">(b) Human–Human</h3>
          <div className="overflow-x-auto rounded-xl shadow-sm border border-brand-blue/10 dark:border-slate-700">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#156082] text-white">
                  {hhHeaders.map((h) => <th key={h} className="px-4 py-2.5 text-left font-bold whitespace-nowrap text-sm">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {TABLE5_HH.map((row, i) => (
                  <tr key={row.method} className={rowCls(row.highlight, i)}>
                    <td className="px-4 py-2.5 whitespace-nowrap text-brand-navy dark:text-slate-200">{row.method}</td>
                    <td className="px-4 py-2.5 text-center font-mono text-brand-navy/80 dark:text-slate-300">{row.lam}</td>
                    <td className="px-4 py-2.5 text-center font-mono text-brand-navy/80 dark:text-slate-300">{row.ttm}</td>
                    <td className="px-4 py-2.5 text-center font-mono text-brand-navy/80 dark:text-slate-300">{row.asd}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <p className="text-xs text-brand-navy/40 dark:text-slate-500 italic">
        ★ proposed method · ↑ higher is better · ↓ lower is better ·{" "}
        <strong className="not-italic">Fill in exact values from Table 5 of the paper PDF.</strong>
      </p>
    </Section>
  );
}

// ── Slide 16: Table 6 (SOTA) ─────────────────────────────────────────────────

function Table6() {
  const headers = ["Method", "TTM mAP ↑", "PNR err ↓", "OSCC acc ↑", "LTA ED@20 ↓"];
  return (
    <Section id="table6" className="bg-white dark:bg-slate-900">
      <SectionTitle slide="Slide 16">Challenge-Level SOTA — Table 6</SectionTitle>
      <p className="text-sm text-brand-navy/60 dark:text-slate-400 -mt-3 mb-6 max-w-3xl leading-relaxed">
        EgoT2-s vs. prior SOTA on the four Ego4D public challenges. EgoT2-s matches or
        surpasses all baselines; stacking EgoT2-s on EgoVLP adds OSCC gain from stronger
        visual-language pretraining.
      </p>
      <div className="overflow-x-auto rounded-xl shadow-sm border border-brand-blue/10 dark:border-slate-700 mb-4">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#156082] text-white">
              {headers.map((h) => <th key={h} className="px-4 py-2.5 text-left font-bold whitespace-nowrap text-sm">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {TABLE6.map((row, i) => (
              <tr key={row.method} className={rowCls(row.highlight, i)}>
                <td className="px-4 py-2.5 whitespace-nowrap text-brand-navy dark:text-slate-200">{row.method}</td>
                <td className="px-4 py-2.5 text-center font-mono text-brand-navy/80 dark:text-slate-300">{row.ttm}</td>
                <td className="px-4 py-2.5 text-center font-mono text-brand-navy/80 dark:text-slate-300">{row.pnr}</td>
                <td className="px-4 py-2.5 text-center font-mono text-brand-navy/80 dark:text-slate-300">{row.oscc}</td>
                <td className="px-4 py-2.5 text-center font-mono text-brand-navy/80 dark:text-slate-300">{row.lta}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-brand-navy/40 dark:text-slate-500 italic">
        ★ EgoT2 variants · ↑ higher is better · ↓ lower is better ·{" "}
        <strong className="not-italic">Fill in exact values from Table 6 of the paper PDF.</strong>
      </p>
    </Section>
  );
}

// ── Slide 17: Visualisations / Task Relations ─────────────────────────────────

function Visuals() {
  return (
    <Section
      id="visuals"
      className="bg-gradient-to-br from-[#e8f4f8] to-[#d4eaf4] dark:bg-none dark:bg-slate-800"
    >
      <SectionTitle slide="Slide 17 · §4.4">Interpreting Task Relations</SectionTitle>
      <p className="text-sm text-brand-navy/60 dark:text-slate-400 -mt-3 mb-7 max-w-3xl leading-relaxed">
        Attention maps reveal that EgoT2-g learns genuinely meaningful cross-task routing —
        not random correlation.
      </p>

      <div className="grid sm:grid-cols-2 gap-6 mb-6">
        <div className="space-y-3">
          <FigureBox icon="chart"
            label="Fig. 5 — LTA puts high attention on AR tokens from the most predictive clip"
            caption="Export Fig. 5 from the paper PDF and place it here as <Image>." />
          <p className="text-xs text-brand-navy/65 dark:text-slate-400 leading-relaxed">
            <strong className="text-brand-blue dark:text-sky-400">Finding:</strong> LTA
            consistently attends to AR features from the clip with the strongest action cue —
            a semantically meaningful decision made by the learned attention.
          </p>
        </div>
        <div className="space-y-3">
          <FigureBox icon="chart"
            label="Fig. 5 — Changing task prompt τ_k shifts attention to different feature sets"
            caption="Export alternate view from Fig. 5 and place it here as <Image>." />
          <p className="text-xs text-brand-navy/65 dark:text-slate-400 leading-relaxed">
            <strong className="text-brand-blue dark:text-sky-400">Finding:</strong> Swapping τ_k
            from LTA to AR (same video, same backbone) changes the attention pattern — confirming
            τ_k genuinely steers routing.
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6 items-start">
        <FigureBox icon="grid"
          label="Fig. 6 — Aggregated attention: task-relation matrix across all 7 tasks"
          caption="Export Fig. 6 from the paper PDF and place it here as <Image>." />
        <div className="space-y-2">
          <h3 className="font-bold text-brand-blue dark:text-sky-300 text-sm mb-3">
            Task-relation matrix — key observations
          </h3>
          <Bullets items={[
            "Anticipation (LTA) borrows most heavily from recognition (AR) — strongest inter-task edge",
            "Human–Human tasks (TTM, ASD) attend primarily to each other; sparse cross-cluster borrowing",
            "The matrix is an interpretable diagnostic for which source tasks benefit a new target",
          ]} />
        </div>
      </div>
    </Section>
  );
}

// ── Slide 18: Conclusion ──────────────────────────────────────────────────────

function Conclusion() {
  return (
    <Section id="conclusion" className="bg-white dark:bg-slate-900">
      <SectionTitle slide="Slide 18">What Did EgoT2 Achieve?</SectionTitle>
      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-4">
          <h3 className="font-bold text-brand-blue dark:text-sky-300 text-sm uppercase tracking-wide">Key contributions</h3>
          <div className="space-y-3">
            {[
              { title: "New paradigm",   body: "Task translation — decouple backbone pretraining from task solving via lightweight translators; backbones never retrained." },
              { title: "Two variants",   body: "EgoT2-s for peak per-task performance; EgoT2-g for a compact generalist handling all 7 tasks in one model." },
              { title: "Consistent gains", body: "Both variants outperform TS and MTL baselines — no regression on any task." },
              { title: "CVPR 2023 SOTA", body: "State of the art on all four Ego4D public challenges at submission time." },
              { title: "Interpretability", body: "Attention maps yield an explicit task-relation matrix, bridging performance and understanding." },
            ].map((item, i) => (
              <div key={i} className="flex gap-3 text-sm">
                <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-brand-blue dark:bg-sky-700 text-white text-[10px] font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <span className="text-brand-navy/80 dark:text-slate-300">
                  <strong className="text-brand-navy dark:text-slate-100">{item.title}</strong>{" "}
                  — {item.body}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold text-brand-blue dark:text-sky-300 text-sm uppercase tracking-wide">Limitations</h3>
          <Bullets items={[
            "Backbone selection still manual — no automated cluster routing",
            "Task prompt token is heuristic; learned soft prompts may push further",
            "Evaluated only on Ego4D — cross-dataset generalisation not shown",
            "Cross-attention cost grows linearly with task count and feature size",
          ]} />

          <div className="bg-brand-light dark:bg-slate-800 rounded-xl p-4 border border-brand-blue/10 dark:border-slate-700 text-sm text-brand-navy/70 dark:text-slate-300 leading-relaxed">
            <strong className="text-brand-blue dark:text-sky-300">Bottom line:</strong> EgoT2
            establishes task translation as a credible alternative to TS and MTL for
            egocentric video. Its conceptual clarity made it the foundation for follow-up
            work (EgoPack, Hier-EgoPack) within one year.
          </div>
        </div>
      </div>
    </Section>
  );
}

// ── Slide 19: Outlook / Timeline ──────────────────────────────────────────────

const TIMELINE = [
  {
    year: "CVPR 2023",
    title: "EgoT2",
    mine: true,
    desc: "Task translation paradigm, frozen backbones. EgoT2-s & EgoT2-g. SOTA on 4 Ego4D challenges.",
  },
  {
    year: "CVPR 2024",
    title: "EgoPack",
    mine: false,
    desc: "Shared temporal graph backbone + task prototype recombination. Surpasses EgoT2 with richer inter-task message passing.",
  },
  {
    year: "CVPR 2024",
    title: "Hier-EgoPack",
    mine: false,
    desc: "Hierarchical extension — multi-scale temporal modelling over task prototypes for further gains on long-term tasks.",
  },
  {
    year: "Open",
    title: "Open Questions",
    mine: false,
    desc: "New-task generalisation · scaling beyond Ego4D · hybrid backbone routing · on-device deployment.",
  },
];

function Outlook() {
  return (
    <Section
      id="outlook"
      className="bg-gradient-to-br from-brand-navy via-brand-steel to-brand-blue"
    >
      <SectionTitle slide="Slide 19" light>Status & Outlook — Beyond EgoT2</SectionTitle>
      <p className="text-white/65 -mt-3 mb-8 text-sm leading-relaxed max-w-3xl">
        EgoT2 was SOTA at CVPR 2023. The paradigm it introduced has since been extended —
        making it the conceptual anchor of a growing egocentric multi-task research thread.
      </p>

      {/* Timeline */}
      <div className="relative mb-10">
        <div className="hidden sm:block absolute top-[18px] left-0 right-0 h-0.5
          bg-gradient-to-r from-brand-blue/30 via-sky-400/50 to-sky-400/20" />
        <div className="grid sm:grid-cols-4 gap-5">
          {TIMELINE.map((ev, i) => (
            <div key={i} className="relative">
              <div className="hidden sm:flex justify-center -mt-0 mb-3">
                <div className={`w-4 h-4 rounded-full ring-2 ring-offset-2 ring-offset-transparent mt-1 ${
                  ev.mine
                    ? "bg-brand-accent ring-brand-accent"
                    : "bg-sky-400 ring-sky-400/50"
                }`} />
              </div>
              <div className={`rounded-xl p-4 border ${
                ev.mine
                  ? "bg-brand-accent/15 border-brand-accent/30"
                  : "bg-white/8 border-white/15"
              }`}>
                <span className={`text-[10px] font-bold uppercase tracking-widest ${
                  ev.mine ? "text-brand-accent" : "text-sky-300"
                }`}>{ev.year}</span>
                <h4 className="font-bold text-white mt-0.5 mb-1.5 text-sm">{ev.title}</h4>
                <p className="text-white/65 text-xs leading-relaxed">{ev.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Open questions */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { q: "New-task generalisation", a: "Zero-shot adaptation to an unseen task using only its description as the prompt — no additional training?" },
          { q: "Scaling",                 a: "Does the shared decoder become a bottleneck as N tasks grows? Does task translation scale better than MTL?" },
          { q: "Hybrid routing",          a: "Auto-select which backbone cluster to route through per input, rather than fixed cluster assignment." },
          { q: "Learned prompts",          a: "Replace discrete task tokens with continuous prefix embeddings — would this close the EgoT2-s/EgoT2-g gap?" },
          { q: "Continual learning",       a: "Add new tasks incrementally: task prompt tokens are the natural entry point without full retraining." },
          { q: "On-device deployment",    a: "Distil EgoT2-g into a compact translator per task-pair for real-time inference on egocentric wearables." },
        ].map((item) => (
          <div key={item.q}
            className="bg-white/8 rounded-xl p-4 border border-white/15 hover:bg-white/12 transition-colors">
            <h4 className="font-bold text-brand-accent text-xs mb-1.5">{item.q}</h4>
            <p className="text-white/65 text-xs leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-14 pt-6 border-t border-white/10 text-center text-white/30 text-xs space-y-1">
        <p className="font-semibold text-white/45">
          Presented by: Mehdi Bigdeli · Amirreza Khatibi · Nima Shadab · Ali Vaezi
        </p>
        <p>MLDL Course · Politecnico di Torino · 2025–2026</p>
        <p>EgoT2 — Egocentric Video Task Translation · CVPR 2023</p>
      </div>
    </Section>
  );
}

// ── Page root ────────────────────────────────────────────────────────────────

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        {/* Slides 1–12: Teammates */}
        <Hero />
        <Introduction />
        <PriorWork />
        <Motivation />
        <EgoT2s />
        <Dataset />
        <EvalSetup />
        <ResultsS />

        {/* Visual handoff between slide 12 and 13 */}
        <PartDivider />

        {/* Slides 13–19: My Part */}
        <EgoT2g />
        <SetupG />
        <Table5 />
        <Table6 />
        <Visuals />
        <Conclusion />
        <Outlook />
      </main>
    </>
  );
}
