import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';

const SKILL_CATEGORIES = [
  {
    name: 'Generative AI & AI Agents',
    icon: Icon.spark,
    featured: true,
    items: ['LangChain', 'LangGraph', 'RAG', 'Tool Calling', 'Prompt Engineering', 'ChromaDB', 'FAISS', 'Embeddings'],
  },
  {
    name: 'Deep Learning',
    icon: Icon.brain,
    items: ['PyTorch', 'TensorFlow', 'Keras', 'Scikit-learn'],
  },
  {
    name: 'Computer Vision',
    icon: Icon.eye,
    items: ['YOLO', 'SSD', 'U-Net', 'Mask R-CNN', 'ViT', 'Siamese Networks', 'Pose Estimation', 'VAE'],
  },
  {
    name: 'Natural Language',
    icon: Icon.cap,
    items: ['Transformers', 'BERT', 'T5', 'BART', 'Sentiment Analysis', 'Text Classification', 'Web Scraping'],
  },
  {
    name: 'Data Science',
    icon: Icon.flask,
    items: ['Pandas', 'NumPy', 'Seaborn', 'Matplotlib', 'EDA', 'Data Wrangling', 'Time Series Forecasting', 'Regression', 'Classification'],
  },
  {
    name: 'Tools & Deployment',
    icon: Icon.cloud,
    items: ['Git', 'Docker', 'FastAPI', 'AWS Lambda', 'Streamlit', 'MySQL', 'Power BI', 'Ngrok'],
  },
  {
    name: 'Languages',
    icon: Icon.cpu,
    items: ['Python', 'C / C++', 'Java', 'JavaScript', 'SQL'],
  },
];

const MARQUEE_TERMS = ['Multi-Agent', 'RAG', 'Computer Vision', 'NLP', 'LangGraph', 'Healthcare AI', 'Transformers'];

export default function Skills() {
  return (
    <section id="skills" className="section relative py-20 md:py-24">
      <div className="relative overflow-hidden mb-16 py-3" aria-hidden>
        <div className="flex marquee-track gap-12 whitespace-nowrap text-blush-300/60 display text-6xl md:text-8xl italic">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex gap-12">
              {MARQUEE_TERMS.map((term) => (
                <span key={term} className="flex gap-12">
                  <span>{term}</span>
                  <span>·</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeader
          eyebrow="Skills · Toolkit"
          title="The kit I"
          italic="reach for"
          blurb="A working toolkit assembled across production roles, internships and graduation research — heavy on LangGraph, RAG, PyTorch and Transformers."
        />

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((c, i) => {
            const I = c.icon;
            return (
              <Reveal key={c.name} delay={i * 80} className={c.featured ? 'md:col-span-2 lg:col-span-3' : ''}>
                <div className="glass rounded-3xl p-6 h-full relative overflow-hidden">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
                      style={{ background: 'linear-gradient(135deg,#E380A0,#9F3F61)' }}
                    >
                      <I width={18} height={18} />
                    </div>
                    <h3 className="display text-2xl text-blush-800">{c.name}</h3>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {c.items.map((it) => (
                      <span
                        key={it}
                        className="pill px-3 py-1.5 rounded-full text-[12.5px] font-medium text-blush-700 bg-white/70 hairline relative overflow-hidden"
                      >
                        <span className="relative z-10">{it}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
