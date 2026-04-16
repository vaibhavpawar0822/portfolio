import { motion } from 'framer-motion';

const ProjectCard = ({ project, onOpen }) => {
  return (
    <button type="button" onClick={() => onOpen(project)} className="group w-full text-left">
      <div className="overflow-hidden rounded-[32px] border border-black/10 bg-white/85 shadow-glow backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-black/20 hover:shadow-xl">
        <div className="relative overflow-hidden border-b border-black/10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.95),_transparent_35%)]" />
          <div className="relative flex h-48 items-end justify-between bg-white p-6 sm:h-52">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.35em] text-stone">Project</p>
              <h3 className="max-w-xl text-xl font-semibold leading-tight text-ink">
                {project.title}
              </h3>
            </div>
            <div className="rounded-3xl bg-white/80 px-4 py-2 text-xs uppercase tracking-[0.3em] text-stone shadow-sm">
              {project.category}
            </div>
          </div>
        </div>
        <div className="p-6">
          <p className="text-sm leading-7 text-stone">{project.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.slice(0, 4).map((tag) => (
              <span key={tag} className="rounded-full border border-stone/20 bg-white/80 px-3 py-1 text-xs text-stone shadow-sm">
                {tag}
              </span>
            ))}
          </div>
          <motion.div className="mt-6 flex items-center justify-between text-ink transition duration-300 group-hover:text-black" whileHover={{ x: 4 }}>
            <span className="text-sm font-medium">View case study</span>
            <span className="text-2xl leading-none text-stone">→</span>
          </motion.div>
        </div>
      </div>
    </button>
  );
};

export default ProjectCard;
