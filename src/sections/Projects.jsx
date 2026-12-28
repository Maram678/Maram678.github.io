import Icon from '../components/Icon.jsx';
import Petal from '../components/Petal.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';

const PROJECTS = [
  {
    title: 'Genie Edit',
    cat: 'Agentic Systems · Production',
    blurb: 'Production multi-agent orchestration built with LangGraph that turns natural-language requests into structured editing actions — 5+ agentic workflows with tool calling, state management, and conditional routing.',
    tags: ['LangGraph', 'Tool Calling', 'State Management', 'Python'],
    icon: Icon.brain,
    metric: { k: '15→1', v: 'clicks per task' },
    visual: 'agents',
  },
  {
    title: 'AI Customer Support Agent',
    cat: 'Agentic Systems · RAG',
    blurb: 'Tool-using support agent built with LangGraph, RAG, ChromaDB, and LLMs — handling customer information retrieval, order tracking, ticket creation, and knowledge-base search.',
    tags: ['LangGraph', 'RAG', 'ChromaDB', 'LLMs'],
    icon: Icon.spark,
    metric: { k: 'RAG', v: 'tool-using agent' },
    visual: 'agents',
  },
  {
    title: 'ViT for Plant Disease Classification',
    cat: 'Computer Vision',
    blurb: 'Vision Transformer implemented from scratch in PyTorch — patch embedding, positional encoding, and encoder — for multi-class classification on PlantVillage.',
    tags: ['ViT', 'PyTorch', 'From Scratch', 'PlantVillage'],
    icon: Icon.eye,
    metric: { k: '54K+', v: 'images' },
    visual: 'petal',
  },
  {
    title: 'Construction Site Safety Detection',
    cat: 'Computer Vision · Detection',
    blurb: 'Fine-tuned YOLOv8-L to detect 25 classes on construction sites, including PPE, workers, vehicles, and equipment.',
    tags: ['YOLOv8-L', 'Object Detection', 'PPE'],
    icon: Icon.cpu,
    metric: { k: '25', v: 'classes detected' },
    visual: 'grid',
  },
  {
    title: 'Face Recognition with Siamese Network',
    cat: 'Computer Vision · Verification',
    blurb: 'Siamese CNN trained with Contrastive Loss for face verification on the LFW dataset.',
    tags: ['Siamese CNN', 'Contrastive Loss', 'LFW'],
    icon: Icon.eye,
    metric: { k: 'LFW', v: 'face verification' },
    visual: 'twin',
  },
  {
    title: 'Instance Segmentation with Mask R-CNN',
    cat: 'Computer Vision · Segmentation',
    blurb: 'Custom Mask R-CNN pipeline for pedestrian detection and mask generation.',
    tags: ['Mask R-CNN', 'Instance Segmentation', 'Pedestrians'],
    icon: Icon.flask,
    metric: { k: 'Mask R-CNN', v: 'custom pipeline' },
    visual: 'mask',
  },
  {
    title: 'Car Segmentation with U-Net',
    cat: 'Computer Vision · Segmentation',
    blurb: 'U-Net semantic segmentation model built in PyTorch on the Carvana dataset.',
    tags: ['U-Net', 'Semantic Segmentation', 'PyTorch', 'Carvana'],
    icon: Icon.cpu,
    metric: { k: 'U-Net', v: 'Carvana dataset' },
    visual: 'unet',
  },
  {
    title: 'Air Quality Prediction',
    cat: 'Data Science',
    blurb: 'Deep neural-network regression model predicting air pollution from weather and emissions data.',
    tags: ['DNN', 'Regression', 'Data Science'],
    icon: Icon.cloud,
    metric: { k: 'DNN', v: 'regression' },
    visual: 'wave',
    visualLabel: 'WEATHER · EMISSIONS',
  },
  {
    title: 'Coevolving ANN-Based Gomoku AI',
    cat: 'Machine Learning · Game AI',
    blurb: 'Multi-level Gomoku agent combining artificial neural networks with genetic algorithms.',
    tags: ['Neural Networks', 'Genetic Algorithms', 'Game AI'],
    icon: Icon.brain,
    metric: { k: 'ANN + GA', v: 'coevolution' },
    visual: 'board',
  },
];

const SVG_CLASS = 'absolute inset-0 w-full h-full';
const ROSE = '#9F3F61';

export function ProjectVisual({ kind, uid, label }) {
  if (kind === 'agents') {
    const grad = `nodec-${uid}`;
    return (
      <svg viewBox="0 0 240 140" className={SVG_CLASS}>
        <defs>
          <radialGradient id={grad} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E380A0" />
          </radialGradient>
        </defs>
        <g stroke="rgba(159,63,97,0.35)" strokeWidth="1" strokeDasharray="2 3" fill="none">
          <path d="M40 70 Q 80 30 120 70 T 200 70" />
          <path d="M40 70 Q 80 110 120 70" />
          <path d="M120 70 L 200 30 M 120 70 L 200 110" />
        </g>
        {[[40, 70, 12], [120, 70, 16], [200, 30, 10], [200, 70, 12], [200, 110, 10]].map(([cx, cy, r], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r + 6} fill="rgba(241,168,189,0.3)" />
            <circle cx={cx} cy={cy} r={r} fill={`url(#${grad})`} stroke={ROSE} strokeWidth="0.8" />
          </g>
        ))}
      </svg>
    );
  }
  if (kind === 'wave') {
    const grad = `wg-${uid}`;
    return (
      <svg viewBox="0 0 240 140" className={SVG_CLASS}>
        <defs>
          <linearGradient id={grad} x1="0" x2="1">
            <stop offset="0%" stopColor={ROSE} />
            <stop offset="100%" stopColor="#D4A574" />
          </linearGradient>
        </defs>
        {Array.from({ length: 5 }).map((_, i) => (
          <path
            key={i}
            d={`M 0 ${70 + i * 4} Q 30 ${30 + i * 6} 60 ${70 + i * 4} T 120 ${70 + i * 4} T 180 ${70 + i * 4} T 240 ${70 + i * 4}`}
            stroke={`url(#${grad})`}
            strokeWidth={1.2 - i * 0.15}
            fill="none"
            opacity={0.7 - i * 0.12}
          />
        ))}
        {label && (
          <text x="14" y="128" fill={ROSE} fontFamily="DM Mono" fontSize="9" letterSpacing="2">
            {label}
          </text>
        )}
      </svg>
    );
  }
  if (kind === 'grid') {
    return (
      <svg viewBox="0 0 240 140" className={SVG_CLASS}>
        <g stroke="rgba(159,63,97,0.25)" strokeWidth="0.6" fill="none">
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 30} y1="0" x2={i * 30} y2="140" />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 28} x2="240" y2={i * 28} />
          ))}
        </g>
        <rect x="70" y="40" width="60" height="40" fill="none" stroke={ROSE} strokeWidth="1.4" rx="4" />
        <rect x="140" y="60" width="34" height="30" fill="none" stroke={ROSE} strokeWidth="1.4" rx="4" />
        <rect x="40" y="84" width="28" height="22" fill="none" stroke={ROSE} strokeWidth="1.4" rx="4" />
        <circle cx="100" cy="60" r="2" fill={ROSE} />
        <circle cx="157" cy="75" r="2" fill={ROSE} />
        <circle cx="54" cy="95" r="2" fill={ROSE} />
      </svg>
    );
  }
  if (kind === 'twin') {
    // Two inputs → twin encoders → one distance node.
    return (
      <svg viewBox="0 0 240 140" className={SVG_CLASS}>
        <g stroke="rgba(159,63,97,0.4)" strokeWidth="1" strokeDasharray="2 3" fill="none">
          <path d="M74 60 L 112 60 M 74 106 L 112 106" />
          <path d="M136 60 Q 168 60 186 78 M 136 106 Q 168 106 186 88" />
        </g>
        {[43, 89].map((y) => (
          <g key={y}>
            <rect x="40" y={y} width="34" height="34" rx="8" fill="rgba(255,255,255,0.7)" stroke={ROSE} strokeWidth="1.2" />
            <circle cx="57" cy={y + 13} r="5" fill="none" stroke={ROSE} strokeWidth="1.1" />
            <path d={`M 47 ${y + 29} Q 57 ${y + 17} 67 ${y + 29}`} fill="none" stroke={ROSE} strokeWidth="1.1" />
          </g>
        ))}
        {[60, 106].map((y) => (
          <g key={y}>
            <circle cx="124" cy={y} r="17" fill="rgba(241,168,189,0.3)" />
            <circle cx="124" cy={y} r="11" fill="#FFFFFF" stroke={ROSE} strokeWidth="0.8" />
            <circle cx="124" cy={y} r="4" fill="#E380A0" />
          </g>
        ))}
        <circle cx="196" cy="83" r="19" fill="rgba(212,165,116,0.3)" />
        <circle cx="196" cy="83" r="12" fill="#FFFFFF" stroke={ROSE} strokeWidth="1" />
        <path d="M190 83 L 202 83 M 190 79 L 190 87 M 202 79 L 202 87" stroke={ROSE} strokeWidth="1.2" fill="none" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === 'mask') {
    // Three boxed figures with filled instance masks.
    const figures = [
      { x: 72, fill: 'rgba(227,128,160,0.6)' },
      { x: 122, fill: 'rgba(212,165,116,0.65)' },
      { x: 172, fill: 'rgba(159,63,97,0.45)' },
    ];
    return (
      <svg viewBox="0 0 240 140" className={SVG_CLASS}>
        <g stroke="rgba(159,63,97,0.2)" strokeWidth="0.6" fill="none">
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 30} y1="0" x2={i * 30} y2="140" />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 28} x2="240" y2={i * 28} />
          ))}
        </g>
        {figures.map((f) => (
          <g key={f.x}>
            <circle cx={f.x} cy="58" r="7" fill={f.fill} />
            <rect x={f.x - 9} y="68" width="18" height="46" rx="8" fill={f.fill} />
            <rect x={f.x - 17} y="45" width="34" height="75" rx="4" fill="none" stroke={ROSE} strokeWidth="1.2" strokeDasharray="4 3" />
          </g>
        ))}
      </svg>
    );
  }
  if (kind === 'unet') {
    // Encoder–decoder blocks forming a U, with skip connections.
    const blocks = [
      [44, 44, 58], [70, 58, 46], [96, 72, 34], [122, 86, 22], [148, 72, 34], [174, 58, 46], [200, 44, 58],
    ];
    return (
      <svg viewBox="0 0 240 140" className={SVG_CLASS}>
        <g stroke="rgba(159,63,97,0.4)" strokeWidth="1" strokeDasharray="2 3" fill="none">
          <path d="M58 52 L 200 52" />
          <path d="M84 66 L 174 66" />
          <path d="M110 80 L 148 80" />
        </g>
        {blocks.map(([x, y, h], i) => (
          <rect
            key={x}
            x={x - 7}
            y={y}
            width="14"
            height={h}
            rx="4"
            fill={i < 3 ? 'rgba(227,128,160,0.75)' : i === 3 ? ROSE : 'rgba(212,165,116,0.8)'}
            stroke={ROSE}
            strokeWidth="0.8"
          />
        ))}
      </svg>
    );
  }
  if (kind === 'board') {
    // Gomoku board with five in a row.
    const gx = (i) => 71 + i * 14;
    const gy = (j) => 40 + j * 14;
    const dark = [[1, 5], [2, 4], [3, 3], [4, 2], [5, 1]];
    const light = [[2, 5], [3, 4], [4, 4], [3, 2], [5, 3], [6, 1]];
    return (
      <svg viewBox="0 0 240 140" className={SVG_CLASS}>
        <g stroke="rgba(159,63,97,0.35)" strokeWidth="0.7" fill="none">
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={`v${i}`} x1={gx(i)} y1={gy(0)} x2={gx(i)} y2={gy(6)} />
          ))}
          {Array.from({ length: 7 }).map((_, j) => (
            <line key={`h${j}`} x1={gx(0)} y1={gy(j)} x2={gx(7)} y2={gy(j)} />
          ))}
        </g>
        <path d={`M ${gx(1)} ${gy(5)} L ${gx(5)} ${gy(1)}`} stroke="rgba(212,165,116,0.9)" strokeWidth="9" strokeLinecap="round" opacity="0.45" />
        {light.map(([i, j]) => (
          <circle key={`l${i}-${j}`} cx={gx(i)} cy={gy(j)} r="5" fill="#FFFFFF" stroke={ROSE} strokeWidth="0.8" />
        ))}
        {dark.map(([i, j]) => (
          <circle key={`d${i}-${j}`} cx={gx(i)} cy={gy(j)} r="5" fill={ROSE} />
        ))}
      </svg>
    );
  }
  return (
    <div className="absolute inset-0">
      {[
        { t: 20, l: 25, s: 48, c: '#E380A0' },
        { t: 40, l: 55, s: 34, c: '#F1A8BD' },
        { t: 60, l: 18, s: 28, c: '#D4A574' },
        { t: 30, l: 75, s: 24, c: '#FDEBEF' },
      ].map((p, i) => (
        <div
          key={i}
          className="absolute"
          style={{ top: `${p.t}%`, left: `${p.l}%`, animation: `sway ${4 + i}s ease-in-out infinite alternate` }}
        >
          <Petal size={p.s} color={p.c} />
        </div>
      ))}
    </div>
  );
}

function ProjectCard({ p, uid }) {
  const I = p.icon;
  return (
    <article className="project-card glass rounded-3xl p-6 h-full flex flex-col relative overflow-hidden">
      <div className="project-glow absolute inset-0 pointer-events-none" />
      <div
        className="relative h-40 rounded-2xl overflow-hidden mb-5"
        style={{ background: 'linear-gradient(135deg, #FDEBEF 0%, #F8CAD6 60%, #F2E2CE 100%)' }}
      >
        <ProjectVisual kind={p.visual} uid={uid} label={p.visualLabel} />
        <div className="absolute top-3 left-3 glass-soft rounded-full px-3 py-1 text-[10px] tracking-widest uppercase text-blush-700">
          {p.cat}
        </div>
        <div
          className="absolute top-3 right-3 w-9 h-9 rounded-xl flex items-center justify-center text-white"
          style={{ background: 'linear-gradient(135deg,#E380A0,#9F3F61)' }}
        >
          <I width={16} height={16} />
        </div>
      </div>

      <h3 className="display text-2xl text-blush-800 leading-tight">{p.title}</h3>
      <p className="mt-2 text-[14px] text-blush-800/70 leading-relaxed flex-1">{p.blurb}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {p.tags.map((t) => (
          <span key={t} className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/70 text-blush-700 hairline">
            {t}
          </span>
        ))}
      </div>

      <div className="mt-5 pt-5 border-t border-blush-200/40 flex items-baseline gap-3">
        <div className="display text-[26px] text-gradient-rose leading-none">{p.metric.k}</div>
        <div className="text-[10px] tracking-widest uppercase text-blush-700/80">{p.metric.v}</div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section relative py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <SectionHeader
            eyebrow="Selected Work"
            title="Projects, picked"
            italic="with care"
            blurb="A small garden of things I've built — from production multi-agent systems and RAG agents to from-scratch vision transformers, detection, and segmentation."
          />
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 60}>
              <ProjectCard p={p} uid={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
