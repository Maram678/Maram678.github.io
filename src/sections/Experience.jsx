import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';

const GROUPS = [
  {
    label: 'Technical Experience',
    items: [
      {
        role: 'AI Engineer',
        org: 'Beyond Apps Group',
        place: 'Cairo, Egypt · Full-Time',
        period: 'Sep 2025 — Mar 2026',
        icon: Icon.brain,
        bullets: [
          'Designed & deployed Genie Edit — a production multi-agent orchestration system built with LangGraph that turns natural-language requests into structured editing actions, cutting the average task from ~15 clicks to one prompt.',
          'Architected 5+ agentic workflows with tool calling, state management, and conditional routing for reliable, controllable behavior.',
          'Developed AI-powered production features for the MyZesty platform using Python, FastAPI, and LLM APIs.',
          'Containerized AI services with Docker and deployed them via serverless AWS Lambda pipelines, working with backend & product teams on integration.',
        ],
        tags: ['LangGraph', 'Multi-Agent', 'FastAPI', 'Docker', 'AWS Lambda'],
      },
      {
        role: 'Freelance AI Engineer',
        org: 'Upwork · Khamsat',
        place: 'Self-employed',
        period: 'Feb 2025 — Present',
        icon: Icon.flask,
        bullets: [
          'Developed an object detection model for a dental clinic to detect caries from clinical images and assist diagnosis.',
          'Built a diabetic foot ulcer classification model integrated into the “Rafiqi” patient-support chatbot.',
          'Owned the end-to-end model lifecycle: data preprocessing, training, evaluation, and delivery to clients.',
        ],
        tags: ['Healthcare AI', 'Object Detection', 'Classification'],
      },
      {
        role: 'AI Engineer Intern',
        org: 'National Telecommunication Institute (NTI)',
        place: 'Cairo, Egypt',
        period: 'Jul 2025 — Sep 2025',
        icon: Icon.eye,
        bullets: [
          'Built CV pipelines for object detection (YOLOv8, SSD), segmentation (U-Net, Mask R-CNN), and Vision Transformers.',
          'Deployed with FastAPI and Docker following MLOps best practices.',
        ],
        tags: ['YOLOv8', 'Mask R-CNN', 'ViT', 'FastAPI', 'Docker'],
      },
      {
        role: 'Computer Vision Intern',
        org: 'National Telecommunication Institute (NTI)',
        place: 'Creativa · Cairo University',
        period: 'Jan 2025 — Feb 2025',
        icon: Icon.cpu,
        bullets: [
          'Dental Condition Classification — fine-tuned ResNet18 in PyTorch to classify caries and ulcers, achieving 94% accuracy.',
        ],
        tags: ['ResNet18', 'PyTorch', 'Medical Imaging'],
      },
    ],
  },
  {
    label: 'Teaching & Training',
    items: [
      {
        role: 'Data Science Instructor',
        org: 'Digital Egypt Pioneers Initiative (DEPI) · NTI',
        place: 'Cairo, Egypt',
        period: 'Sep 2026 — Present',
        icon: Icon.cap,
        bullets: [
          'Teaching the DEPI Data Science track: Python, data analysis, visualization, and machine learning.',
          'Guiding trainees through hands-on projects, from data cleaning and EDA to model building and evaluation.',
        ],
        tags: ['Data Science', 'Python', 'EDA', 'Machine Learning'],
      },
      {
        role: 'AI Instructor',
        org: 'National Telecommunication Institute (NTI)',
        place: 'Cairo, Egypt',
        period: 'Mar 2026 — Present',
        icon: Icon.cap,
        bullets: [
          'Teaching AI/ML fundamentals to early-career engineers and mentoring capstone projects from framing to deployment.',
          'Delivered end-to-end AI tracks at the British University in Egypt (BUE) and Université Française d’Égypte (UFE), taking students with no coding background to deploying ML models.',
          'Delivered AI training for 800+ attendees with Engineers for a Sustainable Egypt (ESE), including legal professionals.',
        ],
        tags: ['Teaching', 'Mentorship', 'BUE · UFE', 'ESE'],
      },
      {
        role: 'AI Instructor',
        org: 'LTC',
        place: 'Cairo, Egypt',
        period: 'Aug 2026 — Sep 2026',
        icon: Icon.spark,
        bullets: [
          'Taught non-technical students to use AI assistants (ChatGPT, Claude, Gemini) for study, work, and daily life.',
        ],
        tags: ['AI Assistants', 'AI Literacy'],
      },
      {
        role: 'AI Instructor (Volunteer)',
        org: 'IEEE & MSP',
        place: 'Helwan University',
        period: 'Oct 2022 — Jun 2024',
        icon: Icon.cap,
        bullets: [
          'Led ML, deep learning, and Python workshops, and mentored students on AI projects and competitions.',
        ],
        tags: ['Workshops', 'Mentorship', 'Community'],
      },
    ],
  },
];

function ExperienceCard({ item, align }) {
  const I = item.icon;
  return (
    <div className={`glass rounded-3xl p-7 relative overflow-hidden group ${align === 'right' ? 'md:ml-auto' : ''}`}>
      <div
        className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-30 transition-opacity group-hover:opacity-50"
        style={{ background: 'radial-gradient(circle, rgba(241,168,189,0.6), transparent 70%)' }}
      />
      <div className="relative">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between xl:gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
              style={{ background: 'linear-gradient(135deg,#E380A0,#9F3F61)' }}
            >
              <I width={18} height={18} />
            </div>
            <div className="min-w-0">
              <div className="display text-2xl text-blush-800 leading-tight">{item.role}</div>
              <div className="text-sm text-blush-600 font-medium mt-0.5">{item.org}</div>
            </div>
          </div>
          <div className="xl:text-right xl:shrink-0">
            <div className="text-[11px] tracking-widest uppercase text-blush-700/80">{item.period}</div>
            <div className="text-[12px] text-blush-700/80 mt-0.5">{item.place}</div>
          </div>
        </div>

        <ul className="mt-5 space-y-2 text-[15px] text-blush-800/80 leading-relaxed">
          {item.bullets.map((b, i) => (
            <li key={i} className="flex gap-3">
              <span
                className="mt-2 shrink-0 w-1.5 h-1.5 rounded-full"
                style={{ background: 'linear-gradient(135deg,#D4A574,#E380A0)' }}
              />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {item.tags.map((t) => (
            <span key={t} className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/70 text-blush-700 hairline">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function TimelineRow({ item, index }) {
  const left = index % 2 === 0;
  return (
    <Reveal delay={index * 80} className="relative">
      <div className="hidden md:block">
        <div className="grid grid-cols-2 gap-12 items-center">
          <div className={`${left ? '' : 'invisible'}`}>{left && <ExperienceCard item={item} align="right" />}</div>
          <div className={`${!left ? '' : 'invisible'}`}>{!left && <ExperienceCard item={item} align="left" />}</div>
        </div>
        <div className="absolute left-1/2 top-8 -translate-x-1/2">
          <div className="timeline-dot" />
        </div>
      </div>
      <div className="md:hidden pl-12">
        <div className="absolute left-[12px] top-3 timeline-dot" />
        <ExperienceCard item={item} align="left" />
      </div>
    </Reveal>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section relative py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeader
          eyebrow="Experience"
          title="A timeline of"
          italic="quiet shipping"
          blurb="From freelance clinics to production agent systems — healthcare AI, computer vision, and the orchestration of language models that actually do things, with a classroom running alongside it all."
        />

        <div className="mt-16 space-y-20 md:space-y-24">
          {GROUPS.map((group) => (
            <div key={group.label}>
              <Reveal>
                <div className="flex md:justify-center mb-10 md:mb-12">
                  <h3 className="eyebrow glass-soft rounded-full px-5 py-2.5">{group.label}</h3>
                </div>
              </Reveal>
              <div className="relative">
                <div className="timeline-line" />
                <div className="space-y-12 md:space-y-16">
                  {group.items.map((e, i) => (
                    <TimelineRow key={e.role + e.org} item={e} index={i} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
