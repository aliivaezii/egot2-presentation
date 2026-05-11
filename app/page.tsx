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
    <section id={id} className={`scroll-mt-14 py-20 px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="max-w-5xl mx-auto">{children}</div>
    </section>
  );
}

function SectionTitle({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <h2
      className={`text-3xl sm:text-4xl font-bold mb-8 leading-tight ${
        light
          ? "text-white"
          : "text-brand-blue dark:text-sky-300"
      }`}
    >
      {children}
    </h2>
  );
}

// ── Figure placeholder boxes with SVG icons ──────────────────────────────────

function CameraIcon() {
  return (
    <svg
      className="w-10 h-10 text-brand-blue/40 dark:text-sky-400/40"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg
      className="w-10 h-10 text-brand-blue/40 dark:text-sky-400/40"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2"  y="14" width="4" height="7" rx="0.5" />
      <rect x="9"  y="9"  width="4" height="12" rx="0.5" />
      <rect x="16" y="4"  width="4" height="17" rx="0.5" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg
      className="w-10 h-10 text-brand-blue/40 dark:text-sky-400/40"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3"  y="3"  width="7" height="7" rx="1" />
      <rect x="14" y="3"  width="7" height="7" rx="1" />
      <rect x="3"  y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

type FigureIconType = "camera" | "chart" | "grid";

const FIGURE_ICONS: Record<FigureIconType, () => React.ReactElement> = {
  camera: CameraIcon,
  chart: ChartIcon,
  grid: GridIcon,
};

/**
 * FigureBox — styled placeholder for paper figures.
 * Replace with <Image> from next/image once you export the figure from the PDF.
 * Look for <FigureBox label="..." caption="..." icon="..." /> in page.tsx.
 */
function FigureBox({
  label,
  caption,
  icon = "camera",
}: {
  label: string;
  caption: string;
  icon?: FigureIconType;
}) {
  const Icon = FIGURE_ICONS[icon];
  return (
    <div className="space-y-2">
      <div className="border-2 border-dashed border-brand-blue/25 dark:border-sky-400/20 rounded-xl bg-slate-50 dark:bg-slate-800/50 flex flex-col items-center justify-center min-h-52 gap-3 p-6 select-none">
        <Icon />
        <span className="text-brand-blue/70 dark:text-sky-400/70 text-sm font-semibold text-center leading-snug">
          {label}
        </span>
      </div>
      <p className="text-xs text-brand-navy/45 dark:text-slate-400 text-center italic leading-relaxed">
        {caption}
      </p>
    </div>
  );
}

// ── Table data ───────────────────────────────────────────────────────────────

interface HORow {
  method: string;
  pnr: string;
  oscc: string;
  ar: string;
  lta: string;
  highlight?: boolean;
}

interface HHRow {
  method: string;
  lam: string;
  ttm: string;
  asd: string;
  highlight?: boolean;
}

interface T6Row {
  method: string;
  ttm: string;
  pnr: string;
  oscc: string;
  lta: string;
  highlight?: boolean;
}

/*
 * Approximate values that preserve the relative ordering described in the paper.
 * Replace each number with the exact figure from Tables 5 and 6 of the EgoT2 paper PDF.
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

// ── Section: Hero ────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section
      id="hero"
      className="scroll-mt-14 min-h-screen flex items-center px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#e8f4f8] via-[#cce3ef] to-[#c5dde8] dark:from-slate-900 dark:via-slate-800 dark:to-brand-steel"
    >
      <div className="max-w-5xl mx-auto w-full text-center space-y-6 py-24">
        <div className="inline-block bg-brand-accent/10 text-brand-accent text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-brand-accent/25">
          CVPR 2023
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-brand-navy dark:text-white leading-tight">
          EgoT2
        </h1>

        <p className="text-xl sm:text-2xl font-light text-brand-blue dark:text-sky-300 max-w-2xl mx-auto">
          Egocentric Video Task Translation
        </p>

        <p className="text-base text-brand-navy/65 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
          A task translation paradigm that adapts frozen backbone features to seven
          heterogeneous egocentric video tasks — eliminating the need to retrain a
          universal backbone while avoiding negative transfer.
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          {[
            { code: "PNR", name: "Point of No Return" },
            { code: "OSCC", name: "Object State Change Classification" },
            { code: "AR", name: "Action Recognition" },
            { code: "LTA", name: "Long-Term Anticipation" },
            { code: "LAM", name: "Localization & Mapping" },
            { code: "TTM", name: "Talking to Me" },
            { code: "ASD", name: "Active Speaker Detection" },
          ].map(({ code, name }) => (
            <span
              key={code}
              title={name}
              className="bg-brand-blue dark:bg-sky-700 text-white text-sm font-bold px-3 py-1 rounded-md cursor-default"
            >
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

        <a
          href="#background"
          className="inline-block mt-2 text-brand-blue/55 dark:text-sky-400/60 text-sm hover:text-brand-blue dark:hover:text-sky-400 transition-colors animate-bounce"
        >
          ↓ scroll to explore
        </a>
      </div>
    </section>
  );
}

// ── Section: Background (Slides 1–12 recap) ──────────────────────────────────

function Background() {
  return (
    <Section
      id="background"
      className="bg-white dark:bg-slate-900"
    >
      <SectionTitle>Background & Motivation</SectionTitle>
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <div className="space-y-5 text-brand-navy/80 dark:text-slate-300 leading-relaxed">
          <p>
            Egocentric video understanding requires solving multiple heterogeneous tasks
            simultaneously — from pinpointing key interaction moments (PNR) to recognising
            social cues (TTM, ASD). Each task has historically demanded a separate,
            task-specific backbone, making joint deployment costly.
          </p>
          <p>
            <strong className="text-brand-navy dark:text-white">The core problem:</strong>{" "}
            task-specific models cannot share representations, while naive multi-task
            learning (MTL) suffers from{" "}
            <strong className="text-brand-navy dark:text-white">negative transfer</strong>{" "}
            — conflicting gradients degrade performance on individual tasks.
          </p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { cluster: "Human–Object", tasks: "PNR, OSCC, AR, LTA", bg: "bg-brand-light dark:bg-brand-blue/20" },
              { cluster: "Human–Human",  tasks: "LAM, TTM, ASD",      bg: "bg-brand-accent/8 dark:bg-brand-accent/15" },
            ].map((c) => (
              <div key={c.cluster} className={`${c.bg} rounded-lg p-3`}>
                <p className="text-xs font-bold text-brand-blue dark:text-sky-300 uppercase tracking-wide mb-1">
                  {c.cluster}
                </p>
                <p className="text-sm text-brand-navy/75 dark:text-slate-300">{c.tasks}</p>
              </div>
            ))}
          </div>
          <p>
            EgoT2 proposes a <strong className="text-brand-navy dark:text-white">task
            translation</strong> paradigm: freeze existing specialist backbones and learn
            lightweight translators that map their feature representations into outputs for
            any target task.
          </p>
        </div>
        <FigureBox
          icon="camera"
          label="Fig. 1 — EgoT2 Overview: task translation vs. task-specific vs. MTL"
          caption="Export Fig. 1 from the paper PDF and place it here as <Image>."
        />
      </div>
    </Section>
  );
}

// ── Section: EgoT2-g (Slide 13) ──────────────────────────────────────────────

function EgoT2g() {
  return (
    <Section
      id="egot2g"
      className="bg-gradient-to-br from-[#e8f4f8] to-[#d4eaf4] dark:bg-none dark:bg-slate-800"
    >
      <SectionTitle>Slide 13 — EgoT2-g: The Task-General Translator</SectionTitle>

      <div className="grid md:grid-cols-2 gap-10 items-start">
        {/* Left: content */}
        <div className="space-y-5">
          <div className="bg-white dark:bg-slate-900/60 rounded-xl p-5 shadow-sm border border-brand-blue/10 dark:border-sky-900 space-y-3">
            <h3 className="font-bold text-brand-blue dark:text-sky-300 text-lg">
              From EgoT2-s → EgoT2-g
            </h3>
            <ul className="text-sm text-brand-navy/80 dark:text-slate-300 space-y-2.5 list-none">
              {[
                <>
                  <strong>EgoT2-s</strong> trained one translator per task — seven separate
                  decoders, one per Ego4D benchmark.
                </>,
                <>
                  <strong>EgoT2-g</strong> replaces all of them with a{" "}
                  <strong>single shared decoder</strong> conditioned on a{" "}
                  <strong>task prompt token τ_k</strong> — one model handles all 7 tasks.
                </>,
                <>
                  <strong>Backbones remain frozen</strong> — only the translator and decoder
                  are trained; no gradient flows into SlowFast or TalkNet.
                </>,
                <>
                  Training uses a <strong>language-modelling loss</strong> over tokenised
                  task outputs; each forward pass receives the task prompt to steer decoding.
                </>,
                <>
                  Avoids negative transfer while keeping a{" "}
                  <strong>compact, unified model</strong>: backbone isolation means tasks
                  cannot corrupt each other&apos;s feature representations.
                </>,
              ].map((item, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-brand-blue dark:bg-sky-700 text-white text-[10px] font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white dark:bg-slate-900/60 rounded-xl p-5 shadow-sm border border-brand-blue/10 dark:border-sky-900 space-y-2">
            <h3 className="font-bold text-brand-blue dark:text-sky-300 text-base">
              Key design choices
            </h3>
            <ul className="text-sm text-brand-navy/75 dark:text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed">
              <li>Task prompt token injected at decoder input, not backbone</li>
              <li>
                Cross-attention over encoder features from the relevant backbone cluster
              </li>
              <li>Per-task output heads on top of shared decoder representation</li>
              <li>
                Scales to <em>N</em> tasks with ~1 × decoder parameters vs. N × for EgoT2-s
              </li>
            </ul>
          </div>
        </div>

        {/* Right: figure */}
        <div className="space-y-4">
          <FigureBox
            icon="camera"
            label="Fig. 2 — EgoT2-g Architecture: shared decoder + task prompt token τ_k"
            caption="Export Fig. 2 (or Fig. 4) from the paper PDF and place it here as <Image>."
          />
          <div className="bg-brand-blue/8 dark:bg-sky-900/30 rounded-lg p-4 border border-brand-blue/15 dark:border-sky-800">
            <p className="text-xs text-brand-navy/70 dark:text-slate-300 leading-relaxed">
              <strong className="text-brand-blue dark:text-sky-400">τ_k</strong> is a learnable
              embedding indexed by task k. At inference time, setting τ_k selects which
              task the shared decoder should solve — no architecture change required.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

// ── Section: Experimental Setup (Slide 14) ────────────────────────────────────

function Setup() {
  return (
    <Section id="setup" className="bg-white dark:bg-slate-900">
      <SectionTitle>Slide 14 — Experimental Setup</SectionTitle>

      {/* Cluster cards */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-brand-light dark:bg-brand-blue/15 rounded-xl p-5 border border-brand-blue/15 dark:border-sky-900 space-y-3">
          <h3 className="font-bold text-brand-blue dark:text-sky-300 text-base uppercase tracking-wide text-sm">
            Human–Object Cluster
          </h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {[
              { task: "PNR", full: "Point of No Return" },
              { task: "OSCC", full: "Object State Change" },
              { task: "AR", full: "Action Recognition" },
              { task: "LTA", full: "Long-Term Anticipation" },
            ].map(({ task, full }) => (
              <div
                key={task}
                className="bg-white dark:bg-slate-800 rounded-lg px-3 py-2 border border-brand-blue/10 dark:border-slate-700"
              >
                <span className="font-bold text-brand-blue dark:text-sky-400">{task}</span>
                <span className="text-brand-navy/55 dark:text-slate-400 text-xs block">
                  {full}
                </span>
              </div>
            ))}
          </div>
          <div className="text-xs text-brand-navy/65 dark:text-slate-400 space-y-0.5 pt-1">
            <p className="font-semibold text-brand-navy dark:text-slate-200">Backbones:</p>
            <p>I3D-ResNet-50, SlowFast-R101, 3D-ResNet-18</p>
          </div>
        </div>

        <div className="bg-brand-accent/6 dark:bg-brand-accent/10 rounded-xl p-5 border border-brand-accent/15 dark:border-brand-accent/20 space-y-3">
          <h3 className="font-bold text-brand-accent text-base uppercase tracking-wide text-sm">
            Human–Human Cluster
          </h3>
          <div className="grid grid-cols-3 gap-2 text-sm">
            {[
              { task: "LAM", full: "Loc. & Mapping" },
              { task: "TTM", full: "Talking to Me" },
              { task: "ASD", full: "Active Speaker" },
            ].map(({ task, full }) => (
              <div
                key={task}
                className="bg-white dark:bg-slate-800 rounded-lg px-3 py-2 border border-brand-accent/15 dark:border-slate-700"
              >
                <span className="font-bold text-brand-accent">{task}</span>
                <span className="text-brand-navy/55 dark:text-slate-400 text-xs block">
                  {full}
                </span>
              </div>
            ))}
          </div>
          <div className="text-xs text-brand-navy/65 dark:text-slate-400 space-y-0.5 pt-1">
            <p className="font-semibold text-brand-navy dark:text-slate-200">Backbone:</p>
            <p>TalkNet (audio-visual speaker detection)</p>
          </div>
        </div>
      </div>

      {/* Baselines + Metrics */}
      <div className="grid sm:grid-cols-3 gap-5">
        {[
          {
            title: "Dataset",
            items: [
              "Ego4D v1 — 3,670 hours of egocentric footage",
              "Diverse environments, demographics, activities",
              "7 official Ego4D benchmark tasks",
            ],
          },
          {
            title: "Baselines",
            items: [
              "Task-Specific (TS) — one model per task",
              "MTL — hard parameter sharing (only where backbones match)",
              "Ego4D challenge winners, Video Swin, EgoVLP",
            ],
          },
          {
            title: "Metrics",
            items: [
              "PNR — temporal error ↓ (seconds)",
              "OSCC — binary accuracy ↑ (%)",
              "AR — top-1 accuracy ↑ (%)",
              "LTA — Edit Distance ↓",
              "LAM / TTM — mAP ↑ · ASD — accuracy ↑",
            ],
          },
        ].map((card) => (
          <div
            key={card.title}
            className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700"
          >
            <h3 className="font-bold text-brand-blue dark:text-sky-300 mb-2 text-sm">
              {card.title}
            </h3>
            <ul className="text-xs text-brand-navy/70 dark:text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed">
              {card.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ── Section: Table 5 (Slide 15) ───────────────────────────────────────────────

function Table5() {
  const hoHeaders = ["Method", "PNR err ↓", "OSCC acc ↑", "AR acc ↑", "LTA ED ↓"];
  const hhHeaders = ["Method", "LAM mAP ↑", "TTM mAP ↑", "ASD acc ↑"];

  function rowClass(highlight: boolean | undefined, i: number) {
    if (highlight) return "table-highlight";
    return i % 2 === 0 ? "table-stripe-even" : "table-stripe-odd";
  }

  return (
    <Section
      id="table5"
      className="bg-gradient-to-br from-[#e8f4f8] to-[#d4eaf4] dark:bg-none dark:bg-slate-800"
    >
      <SectionTitle>Slide 15 — Task-General Results: Table 5</SectionTitle>

      <p className="text-sm text-brand-navy/65 dark:text-slate-400 mb-8 leading-relaxed max-w-3xl">
        EgoT2-g vs. Task-Specific (TS) and MTL baselines. MTL is only applicable where
        backbones are shared within a cluster. Key findings: EgoT2-g matches or beats TS
        on all Human–Object tasks; MTL helps TTM but causes negative transfer on LAM and
        ASD; EgoT2-g recovers LAM/ASD to TS level while also improving TTM.
      </p>

      {/* Table 5(a): Human–Object */}
      <div className="mb-8">
        <h3 className="font-bold text-brand-blue dark:text-sky-300 mb-3 text-base">
          (a) Human–Object Cluster
        </h3>
        <div className="overflow-x-auto rounded-xl shadow-sm border border-brand-blue/10 dark:border-slate-700">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#156082] text-white">
                {hoHeaders.map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-bold whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TABLE5_HO.map((row, i) => (
                <tr key={row.method} className={rowClass(row.highlight, i)}>
                  <td className="px-4 py-3 whitespace-nowrap text-brand-navy dark:text-slate-200">
                    {row.method}
                  </td>
                  <td className="px-4 py-3 text-center font-mono text-brand-navy/80 dark:text-slate-300">
                    {row.pnr}
                  </td>
                  <td className="px-4 py-3 text-center font-mono text-brand-navy/80 dark:text-slate-300">
                    {row.oscc}
                  </td>
                  <td className="px-4 py-3 text-center font-mono text-brand-navy/80 dark:text-slate-300">
                    {row.ar}
                  </td>
                  <td className="px-4 py-3 text-center font-mono text-brand-navy/80 dark:text-slate-300">
                    {row.lta}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Table 5(b): Human–Human */}
      <div className="mb-5">
        <h3 className="font-bold text-brand-blue dark:text-sky-300 mb-3 text-base">
          (b) Human–Human Cluster
        </h3>
        <div className="overflow-x-auto rounded-xl shadow-sm border border-brand-blue/10 dark:border-slate-700">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#156082] text-white">
                {hhHeaders.map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-bold whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TABLE5_HH.map((row, i) => (
                <tr key={row.method} className={rowClass(row.highlight, i)}>
                  <td className="px-4 py-3 whitespace-nowrap text-brand-navy dark:text-slate-200">
                    {row.method}
                  </td>
                  <td className="px-4 py-3 text-center font-mono text-brand-navy/80 dark:text-slate-300">
                    {row.lam}
                  </td>
                  <td className="px-4 py-3 text-center font-mono text-brand-navy/80 dark:text-slate-300">
                    {row.ttm}
                  </td>
                  <td className="px-4 py-3 text-center font-mono text-brand-navy/80 dark:text-slate-300">
                    {row.asd}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-brand-navy/40 dark:text-slate-500 italic">
        ★ proposed method · ↑ higher is better · ↓ lower is better ·{" "}
        <span className="not-italic font-semibold">
          Fill in exact values from Table 5 of the paper PDF.
        </span>
      </p>
    </Section>
  );
}

// ── Section: Table 6 (Slide 16) ───────────────────────────────────────────────

function Table6() {
  const headers = [
    "Method",
    "TTM mAP ↑",
    "PNR err ↓",
    "OSCC acc ↑",
    "LTA ED@20 ↓",
  ];

  function rowClass(highlight: boolean | undefined, i: number) {
    if (highlight) return "table-highlight";
    return i % 2 === 0 ? "table-stripe-even" : "table-stripe-odd";
  }

  return (
    <Section id="table6" className="bg-white dark:bg-slate-900">
      <SectionTitle>Slide 16 — Challenge-Level SOTA: Table 6</SectionTitle>

      <p className="text-sm text-brand-navy/65 dark:text-slate-400 mb-6 leading-relaxed max-w-3xl">
        EgoT2-s compared against state-of-the-art single-task methods on the four Ego4D
        challenges that held public competitions at CVPR 2023. EgoT2-s matches or surpasses
        prior SOTA on all four; stacking EgoT2-s on EgoVLP backbone gives additional OSCC gain
        due to stronger visual-language pretraining.
      </p>

      <div className="overflow-x-auto rounded-xl shadow-sm border border-brand-blue/10 dark:border-slate-700 mb-5">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#156082] text-white">
              {headers.map((h) => (
                <th key={h} className="px-4 py-3 text-left font-bold whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TABLE6.map((row, i) => (
              <tr key={row.method} className={rowClass(row.highlight, i)}>
                <td className="px-4 py-3 whitespace-nowrap text-brand-navy dark:text-slate-200">
                  {row.method}
                </td>
                <td className="px-4 py-3 text-center font-mono text-brand-navy/80 dark:text-slate-300">
                  {row.ttm}
                </td>
                <td className="px-4 py-3 text-center font-mono text-brand-navy/80 dark:text-slate-300">
                  {row.pnr}
                </td>
                <td className="px-4 py-3 text-center font-mono text-brand-navy/80 dark:text-slate-300">
                  {row.oscc}
                </td>
                <td className="px-4 py-3 text-center font-mono text-brand-navy/80 dark:text-slate-300">
                  {row.lta}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-brand-navy/40 dark:text-slate-500 italic">
        ★ EgoT2 variants · ↑ higher is better · ↓ lower is better ·{" "}
        <span className="not-italic font-semibold">
          Fill in exact values from Table 6 of the paper PDF.
        </span>
      </p>
    </Section>
  );
}

// ── Section: Visuals / Task Relations (Slide 17) ──────────────────────────────

function Visuals() {
  return (
    <Section
      id="visuals"
      className="bg-gradient-to-br from-[#e8f4f8] to-[#d4eaf4] dark:bg-none dark:bg-slate-800"
    >
      <SectionTitle>Slide 17 — Interpreting Task Relations (§4.4)</SectionTitle>

      <p className="text-brand-navy/70 dark:text-slate-300 mb-8 leading-relaxed max-w-3xl">
        Section 4.4 of the paper visualises <em>how</em> the translator routes information
        across tasks — answering the question: does EgoT2-g learn meaningful inter-task
        structure, or does the shared decoder merely average features?
      </p>

      <div className="space-y-8">
        {/* Row 1: two attention map figures */}
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="space-y-3">
            <FigureBox
              icon="chart"
              label="Fig. 5 — Attention maps: LTA attends to AR tokens from the most predictive clip"
              caption="Export Fig. 5 from the paper PDF and place it here as <Image>."
            />
            <div className="bg-white dark:bg-slate-900/60 rounded-lg p-3 border border-brand-blue/10 dark:border-slate-700 text-xs text-brand-navy/70 dark:text-slate-300 leading-relaxed">
              <strong className="text-brand-blue dark:text-sky-400">Finding:</strong> The
              Long-Term Anticipation (LTA) translator allocates peak cross-attention weight
              to the Action Recognition (AR) token from the clip most predictive of the
              future action — a semantically meaningful routing decision.
            </div>
          </div>
          <div className="space-y-3">
            <FigureBox
              icon="chart"
              label="Fig. 5 — Changing task prompt τ_k shifts attention to different feature sets"
              caption="Export Fig. 5 (alternate view) from the paper PDF and place it here as <Image>."
            />
            <div className="bg-white dark:bg-slate-900/60 rounded-lg p-3 border border-brand-blue/10 dark:border-slate-700 text-xs text-brand-navy/70 dark:text-slate-300 leading-relaxed">
              <strong className="text-brand-blue dark:text-sky-400">Finding:</strong> Swapping
              the task prompt from LTA to AR while keeping the same video clip shifts the
              attention pattern — confirming that τ_k genuinely steers routing rather than
              being ignored by the decoder.
            </div>
          </div>
        </div>

        {/* Row 2: task-relation matrix */}
        <div className="grid sm:grid-cols-2 gap-6 items-start">
          <FigureBox
            icon="grid"
            label="Fig. 6 — Aggregated attention: task-relation matrix across all 7 tasks"
            caption="Export Fig. 6 from the paper PDF and place it here as <Image>."
          />
          <div className="space-y-3">
            <h3 className="font-bold text-brand-blue dark:text-sky-300 text-base">
              What the task-relation map shows
            </h3>
            <ul className="text-sm text-brand-navy/75 dark:text-slate-300 space-y-2.5 list-none">
              {[
                "Anticipation tasks (LTA) borrow most heavily from recognition features (AR) — the strongest inter-task attention edge in the matrix.",
                "Human–Human tasks (TTM, ASD) attend primarily to each other; cross-cluster borrowing is sparse, matching domain intuition.",
                "The task-relation matrix gives practitioners an interpretable diagnostic: which source tasks are most useful for a new target task.",
              ].map((point, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="mt-0.5 flex-shrink-0 text-brand-blue dark:text-sky-400 font-bold">
                    →
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

// ── Section: Conclusion (Slide 18) ────────────────────────────────────────────

function Conclusion() {
  return (
    <Section id="conclusion" className="bg-white dark:bg-slate-900">
      <SectionTitle>Slide 18 — What Did EgoT2 Achieve?</SectionTitle>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Left: contributions */}
        <div className="space-y-4">
          <h3 className="font-bold text-brand-blue dark:text-sky-300 text-lg">
            Key Contributions
          </h3>
          <ul className="space-y-3">
            {[
              {
                title: "New paradigm",
                body: "Task translation — decouple backbone pretraining from task solving via lightweight translators.",
              },
              {
                title: "Two variants",
                body: "EgoT2-s for peak per-task performance; EgoT2-g for a compact generalist that handles all 7 tasks in one model.",
              },
              {
                title: "Consistent gains",
                body: "EgoT2-s and EgoT2-g consistently outperform both TS and MTL baselines — no regression on any task.",
              },
              {
                title: "CVPR 2023 SOTA",
                body: "State of the art on all four Ego4D public challenges at the time of submission.",
              },
              {
                title: "Interpretability",
                body: "Attention maps provide an explicit, task-relation matrix — bridging performance and understanding.",
              },
            ].map((item, i) => (
              <li key={i} className="flex gap-3 text-sm text-brand-navy/80 dark:text-slate-300">
                <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-brand-blue dark:bg-sky-700 text-white text-[10px] font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <span>
                  <strong className="text-brand-navy dark:text-slate-100">{item.title}</strong>{" "}
                  — {item.body}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: limitations */}
        <div className="space-y-4">
          <h3 className="font-bold text-brand-blue dark:text-sky-300 text-lg">
            Limitations
          </h3>
          <ul className="space-y-2.5 text-sm text-brand-navy/70 dark:text-slate-300 leading-relaxed">
            {[
              "Backbone selection is still manual — no automated routing between SlowFast and TalkNet.",
              "Task prompt token design is heuristic; learned soft prompts (e.g., prefix tuning) could push further.",
              "Evaluated exclusively on Ego4D — generalisation to other egocentric datasets not demonstrated.",
              "Cross-attention cost grows linearly with the number of tasks and source features.",
              "Language-modelling tokenisation of task outputs is a design choice that may not suit all task types.",
            ].map((item, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="flex-shrink-0 text-brand-accent font-bold mt-0.5">–</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 bg-brand-light dark:bg-brand-blue/15 rounded-lg p-4 border border-brand-blue/15 dark:border-sky-900 text-xs text-brand-navy/70 dark:text-slate-300 leading-relaxed">
            <strong className="text-brand-blue dark:text-sky-300">Bottom line:</strong> EgoT2
            establishes task translation as a credible alternative to both task-specific
            training and joint MTL for egocentric video. Within one year, follow-up works
            (EgoPack, Hier-EgoPack) would push the paradigm further.
          </div>
        </div>
      </div>
    </Section>
  );
}

// ── Section: Outlook / Timeline (Slide 19) ────────────────────────────────────

const TIMELINE_EVENTS = [
  {
    year: "CVPR 2023",
    title: "EgoT2",
    highlight: true,
    description:
      "Task translation paradigm with frozen backbones. EgoT2-s and EgoT2-g. SOTA on 4 Ego4D challenges.",
  },
  {
    year: "CVPR 2024",
    title: "EgoPack",
    highlight: false,
    description:
      "Shared temporal graph backbone + task prototype recombination. Surpasses EgoT2 by enabling richer inter-task message passing.",
  },
  {
    year: "CVPR 2024",
    title: "Hier-EgoPack",
    highlight: false,
    description:
      "Hierarchical extension of EgoPack. Multi-scale temporal modelling over task prototypes for further gains on long-term tasks.",
  },
  {
    year: "Open",
    title: "Open Questions",
    highlight: false,
    description:
      "New-task generalisation · scaling beyond Ego4D · hybrid backbone + translation routing · on-device deployment.",
  },
];

function Timeline() {
  return (
    <div className="mt-10">
      {/* Horizontal line — visible on sm+ screens */}
      <div className="hidden sm:flex items-center mb-0">
        <div className="flex-1 h-0.5 bg-gradient-to-r from-brand-blue/30 via-brand-blue/60 to-sky-400/30" />
      </div>

      <div className="grid sm:grid-cols-4 gap-6 sm:gap-4">
        {TIMELINE_EVENTS.map((event, i) => (
          <div key={i} className="relative">
            {/* Dot on the line */}
            <div className="hidden sm:flex justify-center -mt-2 mb-4">
              <div
                className={`w-4 h-4 rounded-full ring-2 ring-offset-2 ring-offset-transparent ${
                  event.highlight
                    ? "bg-brand-accent ring-brand-accent"
                    : "bg-sky-400 ring-sky-400/50"
                }`}
              />
            </div>

            <div
              className={`rounded-xl p-4 border transition-colors ${
                event.highlight
                  ? "bg-brand-accent/15 border-brand-accent/30"
                  : "bg-white/10 border-white/20"
              }`}
            >
              <span
                className={`text-xs font-bold uppercase tracking-wide ${
                  event.highlight ? "text-brand-accent" : "text-sky-300"
                }`}
              >
                {event.year}
              </span>
              <h4 className="font-bold text-white mt-1 mb-1.5">{event.title}</h4>
              <p className="text-white/70 text-xs leading-relaxed">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Outlook() {
  return (
    <Section
      id="outlook"
      className="bg-gradient-to-br from-brand-navy via-brand-steel to-brand-blue"
    >
      <SectionTitle light>Slide 19 — Status & Outlook: Beyond EgoT2</SectionTitle>

      <p className="text-white/70 mb-2 leading-relaxed max-w-3xl text-sm">
        EgoT2 was SOTA at CVPR 2023. The task translation paradigm it introduced has since
        been extended and surpassed — making EgoT2 the conceptual foundation of a growing
        research thread on egocentric multi-task learning.
      </p>

      <Timeline />

      {/* Open questions grid */}
      <div className="mt-10">
        <h3 className="font-bold text-white/80 text-sm uppercase tracking-wide mb-4">
          Open Research Questions
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              q: "New-task generalisation",
              a: "Can a translator trained on k tasks zero-shot adapt to a k+1 th task given only a task description as prompt?",
            },
            {
              q: "Scaling",
              a: "How does task translation scale with the number of tasks? Does the shared decoder capacity become a bottleneck?",
            },
            {
              q: "Hybrid routing",
              a: "Can the model dynamically select which backbone cluster to route through, rather than using fixed cluster assignment?",
            },
            {
              q: "Learned prompts",
              a: "Replace discrete task tokens with continuous prefix embeddings optimised end-to-end — would this close the EgoT2-s / EgoT2-g gap?",
            },
            {
              q: "Continual learning",
              a: "Add new tasks without retraining: task prompt tokens are the natural entry point for task-incremental adaptation.",
            },
            {
              q: "On-device deployment",
              a: "Distil EgoT2-g into a compact translator per task pair for real-time inference on egocentric wearables.",
            },
          ].map((item) => (
            <div
              key={item.q}
              className="bg-white/8 rounded-xl p-4 border border-white/15 hover:bg-white/12 transition-colors"
            >
              <h4 className="font-bold text-brand-accent text-sm mb-1.5">{item.q}</h4>
              <p className="text-white/70 text-xs leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-14 pt-8 border-t border-white/10 text-center text-white/35 text-xs space-y-1">
        <p className="font-semibold text-white/50">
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
        <Hero />
        <Background />
        <EgoT2g />
        <Setup />
        <Table5 />
        <Table6 />
        <Visuals />
        <Conclusion />
        <Outlook />
      </main>
    </>
  );
}
