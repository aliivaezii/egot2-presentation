import Navbar from "@/components/Navbar";

// ---------------------------------------------------------------------------
// Shared primitives
// ---------------------------------------------------------------------------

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

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-3xl sm:text-4xl font-black text-brand-blue mb-8 leading-tight">
      {children}
    </h2>
  );
}

function FigurePlaceholder({ label }: { label: string }) {
  return (
    <div className="border-2 border-dashed border-brand-blue/30 rounded-xl bg-brand-light/60 flex items-center justify-center min-h-48 text-brand-blue/50 text-sm font-semibold italic select-none">
      {/* TODO: replace with actual figure/image */}
      [ {label} ]
    </div>
  );
}

// ---------------------------------------------------------------------------
// Data types and dummy data
// ---------------------------------------------------------------------------

interface Table5Row {
  method: string;
  pnr: string;
  oscc: string;
  ar: string;
  lta: string;
  lam: string;
  ttm: string;
  asd: string;
  highlight?: boolean;
}

interface Table6Row {
  method: string;
  ttm: string;
  pnr: string;
  oscc: string;
  lta: string;
  highlight?: boolean;
}

// TODO: Replace all placeholder values with actual numbers from Table 5 of the EgoT2 paper.
const TABLE5_DATA: Table5Row[] = [
  {
    method: "Task-Specific (TS)",
    pnr: "—",
    oscc: "—",
    ar: "—",
    lta: "—",
    lam: "—",
    ttm: "—",
    asd: "—",
  },
  {
    method: "MTL (Hard Sharing)",
    pnr: "xx.x",
    oscc: "xx.x",
    ar: "xx.x",
    lta: "xx.x",
    lam: "xx.x",
    ttm: "xx.x",
    asd: "xx.x",
  },
  {
    method: "EgoT2-g (subset)",
    pnr: "xx.x",
    oscc: "xx.x",
    ar: "xx.x",
    lta: "xx.x",
    lam: "xx.x",
    ttm: "xx.x",
    asd: "xx.x",
  },
  {
    method: "EgoT2-g (all tasks) ★",
    pnr: "xx.x",
    oscc: "xx.x",
    ar: "xx.x",
    lta: "xx.x",
    lam: "xx.x",
    ttm: "xx.x",
    asd: "xx.x",
    highlight: true,
  },
];

// TODO: Replace all placeholder values with actual numbers from Table 6 of the EgoT2 paper.
const TABLE6_DATA: Table6Row[] = [
  { method: "Random",                  ttm: "xx.x", pnr: "xx.x", oscc: "xx.x", lta: "xx.x" },
  { method: "Ego4D Baseline",          ttm: "xx.x", pnr: "xx.x", oscc: "xx.x", lta: "xx.x" },
  { method: "Video Swin",              ttm: "xx.x", pnr: "xx.x", oscc: "xx.x", lta: "xx.x" },
  { method: "EgoVLP",                  ttm: "xx.x", pnr: "xx.x", oscc: "xx.x", lta: "xx.x" },
  { method: "EgoT2-s + SlowFast ★",   ttm: "xx.x", pnr: "xx.x", oscc: "xx.x", lta: "xx.x", highlight: true },
  { method: "EgoT2-s + EgoVLP ★",     ttm: "xx.x", pnr: "xx.x", oscc: "xx.x", lta: "xx.x", highlight: true },
];

// ---------------------------------------------------------------------------
// Section components
// ---------------------------------------------------------------------------

function Hero() {
  return (
    <Section
      id="hero"
      className="min-h-screen flex items-center bg-gradient-to-br from-blue-50 via-sky-100 to-blue-200"
    >
      <div className="w-full text-center space-y-6">
        <div className="inline-block bg-brand-accent/10 text-brand-accent text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-brand-accent/20">
          CVPR 2023
        </div>
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-brand-navy leading-tight">
          EgoT2
        </h1>
        <p className="text-xl sm:text-2xl font-light text-brand-blue max-w-2xl mx-auto">
          Egocentric Video Task Translation
        </p>
        <p className="text-base text-brand-navy/60 max-w-xl mx-auto">
          A unified translator architecture that converts backbone features across seven
          egocentric video understanding tasks — without backbone retraining.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-4">
          {["PNR", "OSCC", "AR", "LTA", "LAM", "TTM", "ASD"].map((task) => (
            <span
              key={task}
              className="bg-brand-blue text-white text-sm font-bold px-3 py-1 rounded-md"
            >
              {task}
            </span>
          ))}
        </div>
        <p className="text-sm text-brand-navy/40 pt-6">
          Presented by: Mehdi Bigdeli · Amirreza Khatibi · Nima Shadab · Ali Vaezi
        </p>
        <a
          href="#background"
          className="inline-block mt-4 text-brand-blue/60 text-sm hover:text-brand-blue transition-colors animate-bounce"
        >
          ↓ scroll to explore
        </a>
      </div>
    </Section>
  );
}

function Background() {
  return (
    <Section id="background" className="bg-white">
      <SectionTitle>Background & Motivation</SectionTitle>
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <div className="space-y-4 text-brand-navy/80 leading-relaxed">
          <p>
            Egocentric video understanding requires solving multiple heterogeneous tasks
            simultaneously — from detecting key moments (PNR) to recognising social cues (ASD).
            Each task has historically required a separate, task-specific backbone.
          </p>
          <p>
            <strong>The core problem:</strong> task-specific models cannot share representations,
            while naive multi-task learning (MTL) suffers from{" "}
            <strong>negative transfer</strong> — conflicting gradients degrade performance
            on individual tasks.
          </p>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>7 tasks across Ego4D benchmark</li>
            <li>Human–Object cluster: PNR, OSCC, AR, LTA</li>
            <li>Human–Human cluster: LAM, TTM, ASD</li>
            <li>Multiple incompatible backbone architectures</li>
          </ul>
        </div>
        <FigurePlaceholder label="Fig. 1 — EgoT2 overview diagram (from paper §1)" />
      </div>
    </Section>
  );
}

function EgoT2g() {
  return (
    <Section id="egot2g" className="bg-brand-light/50">
      <SectionTitle>EgoT2-g: Task-General Translator</SectionTitle>
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <div className="space-y-5">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-brand-blue/10 space-y-3">
            <h3 className="font-bold text-brand-blue text-lg">Architecture</h3>
            <ul className="text-sm text-brand-navy/80 space-y-2 list-disc list-inside leading-relaxed">
              <li>
                <strong>Single shared decoder</strong> replaces N task-specific translators
              </li>
              <li>
                <strong>Task prompt token</strong> injected at the decoder input — steers
                decoding toward the target task without changing backbone weights
              </li>
              <li>
                <strong>Frozen backbones</strong> — no gradient flows into SlowFast / EgoVLP
              </li>
              <li>
                Cross-attention over encoder features from <em>all</em> tasks simultaneously
              </li>
            </ul>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-brand-blue/10 space-y-3">
            <h3 className="font-bold text-brand-blue text-lg">Why It Works</h3>
            <ul className="text-sm text-brand-navy/80 space-y-2 list-disc list-inside leading-relaxed">
              <li>Prompt token separates task identity from shared representation</li>
              <li>
                Avoids negative transfer: gradients from one task cannot corrupt another
                task&apos;s backbone
              </li>
              <li>
                Scales to <em>N</em> tasks with a single model — parameter efficiency
              </li>
            </ul>
          </div>
        </div>
        <div className="space-y-4">
          <FigurePlaceholder label="Fig. 4 — EgoT2-g architecture diagram (§4.3)" />
          <p className="text-xs text-brand-navy/50 italic text-center">
            {/* TODO: replace placeholder with actual Fig. 4 from the paper */}
            Task prompt token (τ_k) injected into shared decoder
          </p>
        </div>
      </div>
    </Section>
  );
}

function Setup() {
  return (
    <Section id="setup" className="bg-white">
      <SectionTitle>Experimental Setup</SectionTitle>
      <div className="grid sm:grid-cols-3 gap-6">
        {[
          {
            title: "Dataset",
            body: "Ego4D v1 — 3,670 hours of egocentric footage, 7 benchmark tasks, diverse environments and demographics.",
          },
          {
            title: "Backbones",
            body: "SlowFast-R101 (Human–Object tasks), EgoVLP ViT-L (Human–Human tasks). Both frozen during translator training.",
          },
          {
            title: "Training",
            body: "AdamW optimizer, task-balanced sampling, multi-task loss with per-task output heads on top of the shared decoder.",
          },
        ].map((card) => (
          <div
            key={card.title}
            className="bg-brand-light/60 rounded-xl p-5 border border-brand-blue/10"
          >
            <h3 className="font-bold text-brand-blue mb-2">{card.title}</h3>
            <p className="text-sm text-brand-navy/75 leading-relaxed">{card.body}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 grid sm:grid-cols-2 gap-6">
        <div className="bg-brand-light/60 rounded-xl p-5 border border-brand-blue/10">
          <h3 className="font-bold text-brand-blue mb-2">Metrics</h3>
          <ul className="text-sm text-brand-navy/75 space-y-1 list-disc list-inside">
            <li>PNR — temporal error (seconds)</li>
            <li>OSCC — binary accuracy (%)</li>
            <li>AR — top-1 / top-5 accuracy</li>
            <li>LTA — Edit Distance</li>
            <li>LAM / TTM / ASD — mAP or accuracy</li>
          </ul>
        </div>
        <div className="bg-brand-light/60 rounded-xl p-5 border border-brand-blue/10">
          <h3 className="font-bold text-brand-blue mb-2">Baselines</h3>
          <ul className="text-sm text-brand-navy/75 space-y-1 list-disc list-inside">
            <li>Task-Specific (TS) — one model per task</li>
            <li>MTL — hard parameter sharing</li>
            <li>Ego4D challenge winners</li>
            <li>Video Swin Transformer</li>
            <li>EgoVLP (prior SOTA)</li>
          </ul>
        </div>
      </div>
    </Section>
  );
}

function Table5() {
  const cols = ["Method", "PNR↓", "OSCC↑", "AR↑", "LTA↓", "LAM↑", "TTM↑", "ASD↑"];
  const dataKeys: (keyof Omit<Table5Row, "method" | "highlight">)[] = [
    "pnr", "oscc", "ar", "lta", "lam", "ttm", "asd",
  ];

  return (
    <Section id="table5" className="bg-brand-light/50">
      <SectionTitle>Table 5 — Multi-Task Results on Ego4D</SectionTitle>
      <p className="text-sm text-brand-navy/60 mb-6">
        EgoT2-g vs. baselines across all 7 Ego4D tasks. ★ denotes the proposed method.{" "}
        {/* TODO: fill in real numbers from Table 5 of the paper */}
      </p>
      <div className="overflow-x-auto rounded-xl shadow-sm border border-brand-blue/10">
        <table className="w-full text-sm">
          <thead className="bg-brand-blue text-white">
            <tr>
              {cols.map((col) => (
                <th key={col} className="px-4 py-3 text-left font-bold whitespace-nowrap">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TABLE5_DATA.map((row, i) => (
              <tr
                key={row.method}
                className={
                  row.highlight
                    ? "bg-brand-accent/10 font-bold"
                    : i % 2 === 0
                    ? "bg-white"
                    : "bg-brand-light/40"
                }
              >
                <td className="px-4 py-3 whitespace-nowrap">{row.method}</td>
                {dataKeys.map((key) => (
                  <td key={key} className="px-4 py-3 text-center font-mono">
                    {row[key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-brand-navy/40 mt-3 italic">
        ↑ higher is better · ↓ lower is better
      </p>
    </Section>
  );
}

function Table6() {
  const cols = ["Method", "TTM↑", "PNR↓", "OSCC↑", "LTA↓"];
  const dataKeys: (keyof Omit<Table6Row, "method" | "highlight">)[] = [
    "ttm", "pnr", "oscc", "lta",
  ];

  return (
    <Section id="table6" className="bg-white">
      <SectionTitle>Table 6 — SOTA Comparison</SectionTitle>
      <p className="text-sm text-brand-navy/60 mb-6">
        EgoT2-s compared against state-of-the-art single-task methods on selected Ego4D tasks.
        ★ denotes EgoT2 variants.{" "}
        {/* TODO: fill in real numbers from Table 6 of the paper */}
      </p>
      <div className="overflow-x-auto rounded-xl shadow-sm border border-brand-blue/10">
        <table className="w-full text-sm">
          <thead className="bg-brand-navy text-white">
            <tr>
              {cols.map((col) => (
                <th key={col} className="px-4 py-3 text-left font-bold whitespace-nowrap">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TABLE6_DATA.map((row, i) => (
              <tr
                key={row.method}
                className={
                  row.highlight
                    ? "bg-brand-accent/10 font-bold"
                    : i % 2 === 0
                    ? "bg-white"
                    : "bg-brand-light/40"
                }
              >
                <td className="px-4 py-3 whitespace-nowrap">{row.method}</td>
                {dataKeys.map((key) => (
                  <td key={key} className="px-4 py-3 text-center font-mono">
                    {row[key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-brand-navy/40 mt-3 italic">
        ↑ higher is better · ↓ lower is better
      </p>
    </Section>
  );
}

function Visuals() {
  return (
    <Section id="visuals" className="bg-brand-light/50">
      <SectionTitle>Qualitative Results & Visualizations</SectionTitle>
      <p className="text-brand-navy/70 mb-8 leading-relaxed">
        Attention maps and cross-task retrieval examples from Section 4.4 illustrate how the
        task-general translator attends to semantically relevant regions — demonstrating
        genuine feature transfer across task clusters.
      </p>
      <div className="grid sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <FigurePlaceholder label="Fig. 5a — Cross-task attention maps (Human–Object)" />
          <p className="text-xs text-brand-navy/50 text-center italic">
            {/* TODO: replace with actual Fig. 5a from paper §4.4 */}
            PNR / AR tasks attend to hand-object contact regions
          </p>
        </div>
        <div className="space-y-2">
          <FigurePlaceholder label="Fig. 5b — Cross-task attention maps (Human–Human)" />
          <p className="text-xs text-brand-navy/50 text-center italic">
            {/* TODO: replace with actual Fig. 5b from paper §4.4 */}
            TTM / ASD tasks attend to face and gaze regions
          </p>
        </div>
      </div>
      <div className="mt-6 space-y-2">
        <FigurePlaceholder label="Fig. 6 — Cross-task feature retrieval results" />
        <p className="text-xs text-brand-navy/50 text-center italic">
          {/* TODO: replace with retrieval visualization from paper */}
          Features from task A retrieve semantically correct frames from task B
        </p>
      </div>
    </Section>
  );
}

function Conclusion() {
  return (
    <Section id="conclusion" className="bg-white">
      <SectionTitle>Conclusion</SectionTitle>
      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-4">
          <h3 className="font-bold text-brand-blue text-lg">Key Contributions</h3>
          <ul className="space-y-3">
            {[
              "Task translation paradigm — a new way to unify egocentric video tasks without a universal backbone",
              "EgoT2-s: task-specific translator that outperforms SOTA on all 7 Ego4D benchmarks",
              "EgoT2-g: single shared decoder with task prompt tokens — matches EgoT2-s while scaling to N tasks",
              "Visualizations confirm semantic cross-task feature transfer, not random correlation",
            ].map((point, i) => (
              <li key={i} className="flex gap-3 text-sm text-brand-navy/80">
                <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-brand-blue text-white text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="font-bold text-brand-blue text-lg">Limitations</h3>
          <ul className="space-y-2 text-sm text-brand-navy/70 list-disc list-inside leading-relaxed">
            <li>Backbone selection still manual — no automated backbone routing</li>
            <li>Task prompt token design is heuristic — learned prompts could improve further</li>
            <li>Evaluated only on Ego4D — generalization to other datasets not shown</li>
            <li>Computational cost of cross-attention grows with number of tasks</li>
          </ul>
        </div>
      </div>
    </Section>
  );
}

function Outlook() {
  return (
    <Section
      id="outlook"
      className="bg-gradient-to-br from-brand-navy via-brand-steel to-brand-blue text-white"
    >
      <SectionTitle>
        <span className="text-white">Future Directions & Open Questions</span>
      </SectionTitle>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {[
          {
            title: "Learned Task Prompts",
            body: "Replace fixed prompt tokens with soft, learnable prompts optimised end-to-end via meta-learning.",
          },
          {
            title: "Beyond Ego4D",
            body: "Apply task translation to third-person video, robotic manipulation, or medical video where multiple heterogeneous tasks share visual structure.",
          },
          {
            title: "Dynamic Backbone Routing",
            body: "Auto-select which backbone features to route per task based on input content, enabling truly plug-and-play architecture.",
          },
          {
            title: "Zero-Shot Task Transfer",
            body: "Can a translator trained on 6 tasks generalise to a 7th unseen task using only a task description as prompt?",
          },
          {
            title: "Continual Learning",
            body: "Add new tasks to EgoT2-g without retraining — task prompt tokens are the natural entry point for continual adaptation.",
          },
          {
            title: "Efficiency",
            body: "Distil the shared decoder into a lightweight MLP translator per task-pair for real-time egocentric wearable deployment.",
          },
        ].map((card) => (
          <div
            key={card.title}
            className="bg-white/10 rounded-xl p-5 border border-white/20 backdrop-blur-sm hover:bg-white/15 transition-colors"
          >
            <h3 className="font-bold text-brand-accent mb-2 text-sm">{card.title}</h3>
            <p className="text-sm text-white/80 leading-relaxed">{card.body}</p>
          </div>
        ))}
      </div>
      <div className="mt-12 text-center text-white/40 text-xs space-y-1">
        <p>EgoT2 — Egocentric Video Task Translation · CVPR 2023</p>
        <p>Presented by Mehdi Bigdeli · Amirreza Khatibi · Nima Shadab · Ali Vaezi</p>
        <p>MLDL Course · Politecnico di Torino · 2025–2026</p>
      </div>
    </Section>
  );
}

// ---------------------------------------------------------------------------
// Page root
// ---------------------------------------------------------------------------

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
