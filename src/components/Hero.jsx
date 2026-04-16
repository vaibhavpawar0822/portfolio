import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative overflow-hidden rounded-[40px] border border-black/10 bg-white/90 px-6 py-20 shadow-glow backdrop-blur-xl sm:px-8 lg:px-12">
      <div className="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.95),_transparent_45%)]" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="relative mx-auto max-w-4xl"
      >
        <p className="text-sm uppercase tracking-[0.45em] text-stone">Senior WordPress Developer</p>
        <h1 className="mt-6 text-5xl font-semibold leading-tight tracking-[-0.03em] sm:text-6xl">
          I build high-performance WordPress experiences for growth-focused brands.
        </h1>
        <p className="mt-8 max-w-2xl text-base leading-8 text-stone sm:text-lg">
          Combining pixel-perfect WordPress builds with SEO-first performance, conversion-focused structure, and polished client delivery.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a href="#work" className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/85 px-8 py-4 text-sm font-semibold text-ink shadow-sm shadow-black/5 backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-black/20">
            View Work
          </a>
          <a href="#contact" className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/85 px-8 py-4 text-sm font-semibold text-ink shadow-sm shadow-black/5 backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-black/20">
            Contact Me
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
