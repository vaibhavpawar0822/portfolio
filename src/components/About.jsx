import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="mt-24 rounded-[40px] border border-black/10 bg-white/90 p-8 shadow-glow backdrop-blur-xl sm:p-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.35em] text-stone">About</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Focused on delivering premium WordPress websites that perform and convert.</h2>
            <p className="mt-6 text-base leading-8 text-stone sm:text-lg">
              I am Vaibhav Pawar, a Senior WordPress Developer & Web Project Manager based in Pune. I turn chosen design systems into SEO-friendly, fast, and visually refined WordPress sites while managing the full project lifecycle from scope to delivery.
            </p>
          </div>
          <div className="rounded-[28px] border border-black/10 bg-white p-6">
            <p className="text-sm uppercase tracking-[0.35em] text-stone">Core skills</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {['WordPress', 'Elementor', 'Bricks', 'Divi', 'Webflow', 'Framer', 'Duda', 'SEO'].map((skill) => (
                <div key={skill} className="rounded-3xl bg-white/85 px-4 py-3 text-sm font-medium text-ink shadow-sm shadow-black/5">
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
