import { motion } from 'framer-motion';

const timeline = [
  {
    period: 'Oct 2021 – Present',
    title: 'Senior WordPress Developer',
    company: 'Webworx India',
    description: 'Delivering premium WordPress websites for local and international clients, focusing on SEO, performance, and polished UX.',
  },
];

const Experience = () => {
  return (
    <section id="experience" className="mt-24 rounded-[40px] border border-black/10 bg-white/90 p-8 shadow-glow backdrop-blur-xl sm:p-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-sm uppercase tracking-[0.35em] text-stone">Experience</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Crafting fast, SEO smart WordPress builds for growing brands.</h2>
        <div className="mt-10 space-y-6">
          {timeline.map((item) => (
            <div key={item.period} className="rounded-[28px] border border-black/10 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-stone">{item.period}</p>
                  <h3 className="mt-3 text-xl font-semibold text-ink">{item.title}</h3>
                </div>
                <p className="text-sm text-stone">{item.company}</p>
              </div>
              <p className="mt-4 text-sm leading-7 text-stone">{item.description}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
