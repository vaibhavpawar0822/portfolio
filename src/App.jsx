import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import projects from './data/projects.js';

const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const companyName = 'Webworx India';

function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [visibleCount, setVisibleCount] = useState(6);

  const visibleProjects = projects.slice(0, visibleCount);
  const hasMore = visibleCount < projects.length;

  const handleOpen = (project) => setSelectedProject(project);
  const handleClose = () => setSelectedProject(null);
  const handleLoadMore = () => setVisibleCount((count) => Math.min(count + 6, projects.length));

  return (
    <div className="min-h-screen bg-[#ffffff] text-ink transition-colors duration-500">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.9),_transparent_40%)]" />
        <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 lg:px-8">
          <div className="text-sm font-semibold uppercase tracking-[0.45em] text-stone">VP</div>
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="text-sm uppercase tracking-[0.18em] text-stone transition hover:text-ink">
                {link.label}
              </a>
            ))}
          </nav>
        </header>

        <main className="mx-auto max-w-6xl px-6 pb-24 lg:px-8">
          <Hero />
          <section id="work" className="pt-24">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.4em] text-stone">Selected Work</p>
                <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">High-end WordPress experiences built for performance, growth, and clarity.</h2>
              </div>
              <div className="text-sm text-stone">Projects designed for enterprise, agencies, and local growth brands.</div>
            </div>
            <Projects projects={visibleProjects} onOpen={handleOpen} />
            {hasMore && (
              <div className="mt-12 flex justify-center">
                <button
                  type="button"
                  onClick={handleLoadMore}
                  className="rounded-full border border-black/10 bg-white/80 px-8 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-ink shadow-sm shadow-black/5 backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-black/20 hover:bg-white"
                >
                  Load more
                </button>
              </div>
            )}
          </section>

          <About />
          <Experience />
          <Contact />
        </main>
      </motion.div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/10 px-4 py-8 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="w-full max-w-4xl overflow-hidden rounded-[32px] border border-black/10 bg-white p-8 shadow-glow"
              initial={{ scale: 0.94, y: 28, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.96, y: 20, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-stone">Project case study</p>
                    <h3 className="mt-2 text-3xl font-semibold leading-tight">{selectedProject.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-full border border-stone/30 px-4 py-2 text-sm text-stone transition hover:border-ink hover:text-ink"
                  >
                    Close
                  </button>
                </div>
                <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
                  <div className="rounded-[28px] border border-black/10 bg-white p-6">
                    <p className="text-sm leading-relaxed text-stone">{selectedProject.details}</p>
                    <div className="mt-6 space-y-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.35em] text-stone">Category</p>
                        <p className="mt-2 text-base font-medium">{selectedProject.category}</p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.35em] text-stone">Company</p>
                        <p className="mt-2 text-base font-medium">{companyName}</p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.35em] text-stone">Role</p>
                        <p className="mt-2 text-base font-medium">{selectedProject.role}</p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.35em] text-stone">Tags</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {selectedProject.tags.map((tag) => (
                            <span key={tag} className="rounded-full border border-stone/20 px-3 py-1 text-xs text-stone">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4 rounded-[28px] border border-black/10 bg-white p-6 shadow-glow">
                    <div className="rounded-3xl bg-white p-6">
                      <p className="text-xs uppercase tracking-[0.35em] text-stone">Live site</p>
                      <a
                        href={selectedProject.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-5 py-3 text-sm font-semibold text-ink shadow-sm shadow-black/5 backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-black/20 hover:bg-white"
                      >
                        Visit Site
                      </a>
                    </div>
                    <div className="rounded-3xl bg-white p-6">
                      <p className="text-xs uppercase tracking-[0.35em] text-stone">Outcome</p>
                      <p className="mt-3 text-sm leading-relaxed text-stone">Delivered a premium WordPress build with strong visual rhythm, improved load performance, and SEO-ready structure.</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}

export default App;
