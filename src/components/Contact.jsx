import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="mt-24 rounded-[40px] border border-black/10 bg-white/90 p-8 shadow-glow backdrop-blur-xl sm:p-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-stone">Contact</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Let’s build your next WordPress experience together.</h2>
          </div>
          <a
            href="mailto:work.vaibhavpawar@gmail.com"
            className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white/95 px-8 py-4 text-sm font-semibold text-ink shadow-sm shadow-black/5 backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-black/20"
          >
            Email me
          </a>
        </div>
        <div className="mt-10 grid gap-6 rounded-[28px] border border-black/10 bg-white p-8 sm:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-stone">Ready to talk?</p>
            <p className="mt-4 text-base leading-7 text-stone">
              I work with ambitious clients on WordPress builds that prioritize speed, reliability, and strong SEO foundations.
            </p>
          </div>
          <div className="space-y-4 rounded-[24px] bg-white p-6 shadow-sm shadow-black/5">
            <p className="text-sm uppercase tracking-[0.35em] text-stone">Quick details</p>
            <div className="space-y-3 text-sm leading-7 text-stone">
              <p><span className="font-semibold text-ink">Email:</span> <a className="text-ink underline" href="mailto:work.vaibhavpawar@gmail.com">work.vaibhavpawar@gmail.com</a></p>
              <p><span className="font-semibold text-ink">Phone:</span> <a className="text-ink underline" href="tel:+917559232325">+91 75592 32325</a></p>
              <p><span className="font-semibold text-ink">LinkedIn:</span> <a className="text-ink underline" href="https://www.linkedin.com/in/vaibhav-pawar-893741195/" target="_blank" rel="noreferrer">Visit profile</a></p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
